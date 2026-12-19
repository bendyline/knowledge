import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fixture, githubManifest } from './helpers.mjs';
import { applySnapshot } from '../src/sync.mjs';
import { sha256, write } from '../src/files.mjs';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const revision = 'a'.repeat(40);
const branch = 'codex/knowledge-sync';

// Runs the nightly action over two catalogs: one whose repository is unavailable
// (pinned at retiredRef) and a healthy one that the run proposes in a PR.
async function nightly(t, retiredRef, { status = 404, headers = {} } = {}) {
  const c = await fixture();
  t.after(() => rm(c.root, { recursive: true, force: true }));
  const root = c.root;
  const healthyDir = resolve(root, 'catalogs/bendyline/working');
  await cp(c.dir, healthyDir, { recursive: true });
  const common = githubManifest(c.manifest);
  const healthy = { ...common, id: 'bendyline-working' };
  c.manifest = { ...common, source: { ...common.source, repository: 'example/retired', ref: retiredRef } };
  for (const [dir, m] of [[c.dir, c.manifest], [healthyDir, healthy]]) {
    await writeFile(resolve(dir, 'manifest.json'), JSON.stringify(m));
    await rm(resolve(dir, 'content'), { recursive: true, force: true });
    await mkdir(resolve(dir, 'content'));
    await rm(resolve(dir, 'provenance.jsonl'), { force: true });
  }
  const original = '# Last good snapshot\n';
  const path = 'docs/first.md';
  const contentHash = sha256(original);
  await applySnapshot(c, { revision, legal: [], files: [{
    path, bytes: Buffer.from(original), provenance: {
      path, sha256: contentHash, sourceSha256: contentHash,
      sourceUrl: 'https://example.com/first.md', sourceRevision: revision,
      license: 'mit', attribution: 'Example author', transformation: 'none',
    },
  }] }, { apply: true });
  const sourceLock = await readFile(resolve(c.dir, 'sources.lock.json'), 'utf8');
  const oldProvenance = await readFile(resolve(c.dir, 'provenance.jsonl'), 'utf8');
  await writeFile(resolve(root, '.gitignore'), '.work/\n');
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '.');
  git(root, '-c', 'user.name=Tests', '-c', 'user.email=tests@example.test', 'commit', '-qm', 'baseline');
  const baseSha = git(root, 'rev-parse', 'HEAD');
  const bare = resolve(root, '.work/remote.git');
  git(root, 'init', '-q', '--bare', bare);
  git(root, 'push', bare, 'HEAD:refs/heads/main');

  const preload = resolve(root, '.work/fetch.mjs');
  const calls = resolve(root, '.work/calls');
  await write(preload, `
    import { appendFileSync } from 'node:fs';
    globalThis.fetch = async (url, options = {}) => {
      const path = new URL(url).pathname;
      const method = options.method ?? 'GET';
      appendFileSync(${JSON.stringify(calls)}, method + ' ' + path + '\\n');
      if (path === '/repos/example/retired') return new Response(null, { status: ${status}, headers: ${JSON.stringify(headers)} });
      if (path === '/repos/example/docs') return Response.json({ private: false });
      if (path === '/repos/example/docs/commits/main') return Response.json({ sha: '${revision}', commit: { tree: { sha: 'root' } } });
      if (path === '/repos/example/docs/git/trees/root') return Response.json({ tree: [{ path: 'docs', type: 'tree', sha: 'docs' }] });
      if (path === '/repos/example/docs/git/trees/docs') return Response.json({ tree: [{ path: 'first.md', type: 'blob', mode: '100644', size: 35 }] });
      if (path === '/example/docs/${revision}/LICENSE') return new Response('MIT example');
      if (path === '/example/docs/${revision}/docs/first.md') return new Response('# Healthy source\\n\\nNew article.\\n');
      if (path === '/repos/example/knowledge') return Response.json({ default_branch: 'main' });
      if (path === '/repos/example/knowledge/git/ref/heads/main') return Response.json({ object: { sha: '${baseSha}' } });
      if (path === '/repos/example/knowledge/git/ref/heads/codex%2Fknowledge-sync') return new Response(null, { status: 404 });
      if (path === '/repos/example/knowledge/pulls' && method === 'GET') return Response.json([]);
      if (path === '/repos/example/knowledge/pulls' && method === 'POST') return Response.json({ html_url: 'https://example.test/pr/1' });
      throw new Error('Unexpected fetch ' + method + ' ' + url);
    };
  `);
  const env = { ...process.env, NODE_OPTIONS: `--import=${pathToFileURL(preload).href}`,
    GITHUB_REPOSITORY: 'example/knowledge', GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: `url.${pathToFileURL(bare).href}.insteadOf`,
    GIT_CONFIG_VALUE_0: 'https://github.com/example/knowledge.git' };
  delete env.GH_TOKEN;
  delete env.GITHUB_TOKEN;
  const action = fileURLToPath(new URL('../scripts/action.mjs', import.meta.url));
  const run = spawnSync(process.execPath, [action, 'sync'], { cwd: root, env, encoding: 'utf8' });
  const report = JSON.parse(await readFile(resolve(root, '.work/sync-report.json'), 'utf8'));
  const cli = fileURLToPath(new URL('../src/cli.mjs', import.meta.url));
  const syncOne = (catalog) => spawnSync(process.execPath, [cli, 'sync', '--catalog', catalog], { cwd: root, env, encoding: 'utf8' });
  return { c, run, report, bare, path, original, sourceLock, oldProvenance, calls, syncOne };
}

test('nightly sync reports a 404, preserves its snapshot, and proposes the next catalog', async (t) => {
  const { c, run, report, bare, path, original, sourceLock, oldProvenance, calls } = await nightly(t, 'main');
  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.match(run.stderr, /One or more catalog refreshes failed/);
  assert.match(run.stdout, /https:\/\/example.test\/pr\/1/);
  assert.deepEqual(report.map(x => [x.catalog, x.applied]), [['bendyline/handbook', false], ['bendyline/working', true]]);
  assert.match(report[0].error, /HTTP 404/);
  assert.equal(await readFile(resolve(c.dir, 'content', path), 'utf8'), original);
  assert.equal(await readFile(resolve(c.dir, 'sources.lock.json'), 'utf8'), sourceLock);
  assert.equal(await readFile(resolve(c.dir, 'provenance.jsonl'), 'utf8'), oldProvenance);
  assert.match(git(bare, 'show', `${branch}:catalogs/bendyline/working/content/${path}`), /Healthy source/);
  assert.equal(git(bare, 'show', `${branch}:catalogs/bendyline/handbook/content/${path}`), original.trim());
  assert.doesNotMatch(await readFile(calls, 'utf8'), /git\/blobs/);
});

test('nightly sync keeps a catalog pinned to an already-synced commit when its repository is gone', async (t) => {
  const { c, run, report, path, original, sourceLock } = await nightly(t, revision);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stderr, /example\/retired is no longer available; keeping the accepted copy pinned at a{40}/);
  assert.deepEqual(report.map(x => [x.catalog, x.status ?? 'synced', x.applied]), [['bendyline/handbook', 'retained: upstream unavailable', false], ['bendyline/working', 'synced', true]]);
  assert.equal(await readFile(resolve(c.dir, 'content', path), 'utf8'), original);
  assert.equal(await readFile(resolve(c.dir, 'sources.lock.json'), 'utf8'), sourceLock);
});

for (const [name, response] of [
  ['429', { status: 429, headers: { 'Retry-After': '0' } }],
  ['GitHub API 403', { status: 403, headers: { 'X-RateLimit-Remaining': '0' } }],
]) test(`nightly sync passes when a source is rate limited (${name}), and keeps that catalog unchanged`, async (t) => {
  const { c, run, report, bare, path, original, sourceLock, oldProvenance, syncOne } = await nightly(t, 'main', response);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stderr, /bendyline\/handbook: rate limited by its source/);
  assert.match(run.stdout, /^::warning title=Catalogs not refreshed::.*: bendyline\/handbook$/m);
  assert.deepEqual(report.map(x => [x.catalog, x.status ?? 'synced', x.applied]), [['bendyline/handbook', 'retained: rate limited', false], ['bendyline/working', 'synced', true]]);
  assert.equal(await readFile(resolve(c.dir, 'content', path), 'utf8'), original);
  assert.equal(await readFile(resolve(c.dir, 'sources.lock.json'), 'utf8'), sourceLock);
  assert.equal(await readFile(resolve(c.dir, 'provenance.jsonl'), 'utf8'), oldProvenance);
  assert.match(git(bare, 'show', `${branch}:catalogs/bendyline/working/content/${path}`), /Healthy source/);
  // Someone who syncs this catalog on its own needs to see the failure.
  const alone = syncOne('bendyline/handbook');
  assert.equal(alone.status, 2, alone.stdout + alone.stderr);
  assert.equal(JSON.parse(alone.stdout)[0].status, 'failed');
});
