import { readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { brotliCompress, brotliDecompress, constants } from 'node:zlib';
import { sha256, write } from './files.mjs';
import { request } from './http.mjs';

const compress = promisify(brotliCompress);
const decompress = promisify(brotliDecompress);
export const gitBlobSha = (bytes) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');

// Security advisories quote working exploits, and antivirus software takes some
// of those files for malware: it blocks or removes them while a sync reads
// them. The cache is therefore kept compressed, so that it holds no such text.
export async function writeCached(path, bytes) {
  await write(`${path}.br`, await compress(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 5, [constants.BROTLI_PARAM_SIZE_HINT]: bytes.length } }));
}

// A file that cannot be read, for whatever reason, is downloaded again.
export async function readCached(path, { maxBytes, matches = () => true }) {
  const accept = (bytes) => bytes && bytes.length <= maxBytes && matches(bytes) ? bytes : undefined;
  const stored = accept(await readFile(`${path}.br`).then((bytes) => decompress(bytes, { maxOutputLength: maxBytes })).catch(() => undefined));
  if (stored) return stored;
  // Until December 2026 the cache was plain, and the nightly workflow may still restore such files.
  const plain = accept(await readFile(path).catch(() => undefined));
  if (plain) {
    await writeCached(path, plain);
    await rm(path, { force: true });
  }
  return plain;
}

// Only immutable, commit-pinned URLs are passed here. Git's blob hash checks
// cached content against the source tree when a blob ID is available.
export async function cachedSource(root, url, { maxBytes, blobSha, download = request } = {}) {
  const path = resolve(root, '.work/source-cache', sha256(url));
  const matches = (data) => !blobSha || gitBlobSha(data) === blobSha;
  let bytes = await readCached(path, { maxBytes, matches });
  if (!bytes) {
    bytes = (await download(url, { maxBytes })).bytes;
    if (!matches(bytes)) throw new Error(`Source blob checksum mismatch: ${url}`);
    await writeCached(path, bytes);
  }
  return bytes;
}

export async function mapConcurrent(items, limit, fn) {
  let next = 0; let failure;
  const results = new Array(items.length);
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (!failure && next < items.length) {
      const index = next++;
      try { results[index] = await fn(items[index], index); } catch (error) { failure ??= error; }
    }
  }));
  if (failure) throw failure;
  return results;
}
