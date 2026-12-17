import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import yazl from 'yazl';
import references from '../policy/license-references.json' with { type: 'json' };
import { catalogs } from '../src/catalogs.mjs';
import { KEV_TERMS } from '../src/security-policy.mjs';

export const json = (value) => Buffer.from(JSON.stringify(value));
export const reference = (id, start = '') => references.licenses.find((r) => r.id === id && r.text.startsWith(start)).text;
export const referenceFrom = (source) => references.licenses.find((r) => r.source.includes(source)).text;
export const KEV_LICENSE = `${KEV_TERMS.statement}\n\n\n${reference('CC0-1.0')}`;

export function zip(files) {
  return new Promise((done, fail) => {
    const archive = new yazl.ZipFile(); const chunks = [];
    for (const [name, bytes] of Object.entries(files)) archive.addBuffer(Buffer.from(bytes), name);
    archive.end();
    archive.outputStream.on('data', (c) => chunks.push(c)).on('end', () => done(Buffer.concat(chunks))).on('error', fail);
  });
}

// Serves several repositories, each as nested Git trees at one commit. A
// repository may list directories whose recursive listing GitHub truncates.
// `urls` serves other downloads (repository archives, websites) by exact URL.
export function fakeGithub(repositories, commit = 'a'.repeat(40), { truncated = [], urls = {} } = {}) {
  if (!repositories['cisagov/kev-data'] && repositories.LICENSE) repositories = { 'cisagov/kev-data': repositories };
  const blob = (bytes) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
  const children = (files, dir) => {
    const out = new Map();
    for (const [path, bytes] of Object.entries(files)) {
      if (dir && !path.startsWith(`${dir}/`)) continue;
      const [name, ...rest] = (dir ? path.slice(dir.length + 1) : path).split('/');
      out.set(name, rest.length ? { path: name, type: 'tree', mode: '040000', sha: `tree:${dir ? `${dir}/` : ''}${name}` } : { path: name, type: 'blob', mode: '100644', size: bytes.length, sha: blob(bytes) });
    }
    return [...out.values()];
  };
  const api = async (path) => {
    const [, repo, rest] = /^\/repos\/([^/]+\/[^/]+)(.*)$/.exec(path) ?? [];
    const files = repositories[repo];
    if (!files) throw new Error(`Unexpected GitHub API call ${path}`);
    if (!rest) return { private: false };
    if (rest.startsWith('/commits/')) return { sha: commit, commit: { tree: { sha: 'tree:' } } };
    const tree = /^\/git\/trees\/tree:([^?]*)(\?recursive=1)?$/.exec(rest);
    if (!tree) throw new Error(`Unexpected GitHub API call ${path}`);
    const dir = decodeURIComponent(tree[1]);
    if (!tree[2]) return { truncated: false, tree: children(files, dir) };
    if (truncated.includes(`${repo}/${dir}`)) return { truncated: true, tree: [] };
    const all = []; const walk = (d) => { for (const e of children(files, d)) { const full = d ? `${d}/${e.path}` : e.path; all.push({ ...e, path: dir ? full.slice(dir.length + 1) : full }); if (e.type === 'tree') walk(full); } };
    walk(dir);
    return { truncated: false, tree: all };
  };
  const download = async (url) => {
    if (urls[url]) return { bytes: Buffer.from(urls[url]) };
    const raw = /^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([a-f0-9]{40})\/(.+)$/.exec(url);
    if (!raw) throw new Error(`Unexpected download ${url}`);
    assert.equal(raw[2], commit);
    return { bytes: repositories[raw[1]][raw[3].split('/').map(decodeURIComponent).join('/')] };
  };
  return { api, download };
}

// A copy of the real catalog definition limited to the named feed folders.
export async function securityCatalog(feeds = ['kev']) {
  await mkdir('.work/tests', { recursive: true });
  const root = await mkdtemp(resolve('.work/tests/security-'));
  const dir = resolve(root, 'catalogs/bendyline/computer-security');
  await mkdir(dir, { recursive: true });
  await cp('catalogs/bendyline/computer-security/NOTICE.md', resolve(dir, 'NOTICE.md'));
  const manifest = JSON.parse(await readFile('catalogs/bendyline/computer-security/manifest.json', 'utf8'));
  manifest.source.feeds = manifest.source.feeds.filter((f) => feeds.includes(f.path));
  manifest.licensing.licenses = manifest.licensing.licenses.filter((l) => feeds.includes(l.id));
  manifest.licensing.rules = manifest.licensing.rules.filter((r) => feeds.includes(r.license));
  await writeFile(resolve(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  return (await catalogs(root, 'bendyline/computer-security'))[0];
}
