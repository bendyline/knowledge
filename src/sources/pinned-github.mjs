import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, readdir, rename, rm, stat } from 'node:fs/promises';
import { dirname, posix, resolve } from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { request } from '../http.mjs';
import { exists, hashFile, portablePath, write } from '../files.mjs';
import { mapConcurrent } from '../source-cache.mjs';

export const gitBlobSha = (bytes) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const encoded = (path) => path.split('/').map(encodeURIComponent).join('/');

// Reads files of one public repository at a single pinned commit. Listings use
// the Git trees API; downloads use commit-pinned raw URLs and are checked
// against Git blob hashes. Unchanged blobs are reused from a content-addressed
// cache, so a nightly sync only downloads files that changed.
export async function pinnedRepository(catalog, repository, ref, { api, download = request, spend = () => {}, concurrency = 8 }) {
  const m = catalog.manifest;
  const metadata = await api(`/repos/${repository}`);
  if (metadata.private !== false) throw new Error('Only public GitHub repositories may be synchronized');
  const commit = await api(`/repos/${repository}/commits/${encodeURIComponent(ref)}`);
  const revision = commit.sha;
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('GitHub did not return a commit SHA');
  const listings = new Map();
  const tree = async (sha, recursive) => {
    const key = `${sha}:${recursive}`;
    if (!listings.has(key)) listings.set(key, api(`/repos/${repository}/git/trees/${sha}${recursive ? '?recursive=1' : ''}`));
    return listings.get(key);
  };
  const dirs = new Map([['', commit.commit.tree.sha]]);
  const withPaths = (dir, entries) => entries.map((e) => ({ ...e, path: dir ? `${dir}/${e.path}` : e.path }));
  async function list(dir) {
    const sha = await dirSha(dir);
    if (!sha) return undefined;
    const result = await tree(sha, false);
    if (result.truncated) throw new Error(`${repository}/${dir}: directory listing was truncated`);
    return withPaths(dir, result.tree);
  }
  async function dirSha(dir) {
    if (dirs.has(dir)) return dirs.get(dir);
    const parent = posix.dirname(dir) === '.' ? '' : posix.dirname(dir);
    const item = (await list(parent))?.find((e) => e.path === dir);
    const sha = item?.type === 'tree' ? item.sha : undefined;
    dirs.set(dir, sha);
    return sha;
  }
  return {
    repository, revision,
    list,
    /** Every entry below dir, or null when GitHub truncates the recursive listing. */
    async listAll(dir) {
      const sha = await dirSha(dir);
      if (!sha) return undefined;
      const result = await tree(sha, true);
      return result.truncated ? null : withPaths(dir, result.tree);
    },
    async entry(path) {
      portablePath(path);
      const dir = posix.dirname(path) === '.' ? '' : posix.dirname(path);
      return (await list(dir))?.find((e) => e.path === path);
    },
    async read(item) {
      if (typeof item === 'string') {
        const found = await this.entry(item);
        if (!found) throw new Error(`${repository}: missing ${item} at ${revision}`);
        item = found;
      }
      if (item.type !== 'blob' || !['100644', '100755'].includes(item.mode)) throw new Error(`${repository}/${item.path}: expected an ordinary file`);
      if (item.size > m.sync.maxFileBytes) throw new Error(`${repository}/${item.path}: file exceeds byte budget`);
      const url = `https://raw.githubusercontent.com/${repository}/${revision}/${encoded(item.path)}`;
      const cache = resolve(catalog.root, '.work/source-cache/git-blob', item.sha);
      let bytes = download === request && await exists(cache) ? await readFile(cache) : undefined;
      if (bytes && gitBlobSha(bytes) !== item.sha) bytes = undefined;
      if (!bytes) {
        bytes = (await download(url, { maxBytes: m.sync.maxFileBytes })).bytes;
        if (gitBlobSha(bytes) !== item.sha) throw new Error(`Source blob checksum mismatch: ${url}`);
        if (download === request) await write(cache, bytes);
      }
      spend(bytes.length);
      return { path: item.path, bytes, url: `https://github.com/${repository}/blob/${revision}/${encoded(item.path)}` };
    },
    /**
     * The repository's commit-pinned ZIP, for trees too large to list (GitHub
     * truncates listings past 100,000 entries). Entries cannot be checked
     * against blob hashes; the archive's SHA-256 is returned for evidence.
     */
    async archive(maxBytes) {
      const url = `https://codeload.github.com/${repository}/zip/${revision}`;
      const path = resolve(catalog.root, '.work/github-archives', `${repository.replace('/', '--')}-${revision}.zip`);
      if (!await exists(path)) {
        await mkdir(dirname(path), { recursive: true });
        const temporary = `${path}.${process.pid}.part`;
        try {
          if (download === request) {
            const response = await fetch(url, { signal: AbortSignal.timeout(1800000) });
            if (!response.ok) throw new Error(`GitHub archive download failed: HTTP ${response.status}`);
            let bytes = 0;
            await pipeline(Readable.fromWeb(response.body), new Transform({ transform(chunk, encoding, callback) {
              bytes += chunk.length;
              callback(bytes > maxBytes ? new Error(`${repository} archive exceeds ${maxBytes} bytes`) : null, chunk);
            } }), createWriteStream(temporary, { flags: 'wx' }));
          } else await write(temporary, (await download(url, { maxBytes })).bytes);
          await rename(temporary, path);
        } catch (error) { await rm(temporary, { force: true }); throw error; }
        // Keep only the current commit's archive for this repository.
        const prefix = `${repository.replace('/', '--')}-`;
        for (const name of await readdir(dirname(path))) if (name.startsWith(prefix) && name.endsWith('.zip') && resolve(dirname(path), name) !== path) await rm(resolve(dirname(path), name), { force: true });
      }
      const { size } = await stat(path);
      if (size > maxBytes) throw new Error(`${repository} archive exceeds ${maxBytes} bytes`);
      return { path, url, sha256: await hashFile(path), bytes: size };
    },
    async readMany(items, onProgress) {
      let done = 0;
      return mapConcurrent(items, concurrency, async (item) => {
        const file = await this.read(item);
        if (++done % 500 === 0) onProgress?.(done, items.length);
        return file;
      });
    },
  };
}
