import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { githubCredentialEnv, proposeChanges, pushCatalogCommit, workingChanges } from '../src/github-pr.mjs';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const branch = 'codex/knowledge-sync';
const ref = `refs/heads/${branch}`;

test('a large Git update preserves the original index and refuses stale branch leases', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'knowledge-push-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const root = join(dir, 'checkout');
  const remote = join(dir, 'remote.git');
  git(dir, 'init', '-q', '-b', 'main', root);
  git(dir, 'init', '-q', '--bare', remote);
  await mkdir(join(root, 'docs'));
  await writeFile(join(root, 'docs', 'updated.md'), '# Original\n');
  await writeFile(join(root, 'docs', 'deleted.md'), '# To remove\n');
  git(root, 'add', '.');
  git(root, '-c', 'user.name=Tests', '-c', 'user.email=tests@example.test', 'commit', '-qm', 'baseline');
  const baseSha = git(root, 'rev-parse', 'HEAD');
  git(root, 'push', remote, 'HEAD:refs/heads/main');
  await writeFile(join(root, 'docs', 'updated.md'), '# Updated\n');
  await rm(join(root, 'docs', 'deleted.md'));
  for (let start = 0; start < 6900; start += 100) {
    await Promise.all(Array.from({ length: 100 }, (_, i) => writeFile(join(root, 'docs', `new ${start + i}.md`), `# New ${start + i}\n`)));
  }
  const changes = await workingChanges(root, path => path.startsWith('docs/'), { includeBytes: false });
  assert.equal(changes.length, 6902);
  const input = { root, remote, branch, baseSha, title: 'Catalog refresh', changes };
  assert.equal(await pushCatalogCommit(input), true);
  const first = git(remote, 'rev-parse', ref);
  assert.equal(git(remote, 'diff', '--name-only', baseSha, first).split('\n').length, 6902);
  assert.equal(git(remote, 'show', `${first}:docs/updated.md`), '# Updated');
  assert.throws(() => git(remote, 'cat-file', '-e', `${first}:docs/deleted.md`));
  assert.equal(git(root, 'diff', '--cached', '--name-only'), '');
  assert.equal(git(root, 'rev-parse', 'HEAD'), baseSha);
  assert.equal(git(remote, 'rev-parse', 'refs/heads/main'), baseSha);

  // A later writer creating the same branch must not be overwritten.
  await writeFile(join(root, 'docs', 'updated.md'), '# Updated again\n');
  await assert.rejects(pushCatalogCommit(input), /Automation branch moved/);
  assert.equal(git(remote, 'rev-parse', ref), first);
  assert.equal(await pushCatalogCommit({ ...input, previous: first }), true);
  const second = git(remote, 'rev-parse', ref);
  assert.notEqual(second, first);
  await writeFile(join(root, 'docs', 'updated.md'), '# Third version\n');
  await assert.rejects(pushCatalogCommit({ ...input, previous: first }), /Automation branch moved/);
  assert.equal(git(remote, 'rev-parse', ref), second);
});

test('proposal refuses a changed base or a human branch tip before writing', async () => {
  const args = { repository: 'example/knowledge', branch, title: 'Catalog refresh', changes: [{ path: 'docs/a.md' }], baseSha: 'base',
    writeBranch: () => assert.fail('unexpected branch write') };
  const api = (sha) => async (path) => {
    if (path.endsWith('/knowledge')) return { default_branch: 'main' };
    if (path.endsWith('/main')) return { object: { sha } };
    if (path.includes('/git/ref/heads/')) return { object: { sha: 'human' } };
    if (path.endsWith('/git/commits/human')) return { message: 'Human changes' };
    assert.fail('unexpected API request ' + path);
  };
  await assert.rejects(proposeChanges({ ...args, api: api('new-base') }), /Upstream branch changed/);
  await assert.rejects(proposeChanges({ ...args, api: api('base') }), /human commit/);
});

test('a PR opened by a create request that failed in transit is used, not reported as a failure', async () => {
  const pr = { number: 24, html_url: 'https://example.test/pr/24' };
  const api = ({ opened }) => {
    let created = false;
    return async (path, { method = 'GET' } = {}) => {
      if (path.endsWith('/knowledge')) return { default_branch: 'main' };
      if (path.endsWith('/main')) return { object: { sha: 'base' } };
      if (path.endsWith(`/git/ref/heads/${encodeURIComponent(branch)}`)) throw Object.assign(new Error('HTTP 404'), { status: 404 });
      if (path.includes('/pulls?state=open&head=example%3Acodex%2Fknowledge-sync')) return created ? [pr] : [];
      if (path.endsWith('/pulls') && method === 'POST') {
        // GitHub opened the PR, but the response was lost and the retry refused.
        created = opened;
        throw Object.assign(new Error('HTTP 422: https://api.github.com/repos/example/knowledge/pulls (Validation Failed: A pull request already exists)'), { status: 422 });
      }
      assert.fail(`unexpected API request ${method} ${path}`);
    };
  };
  const args = { repository: 'example/knowledge', branch, title: 'Catalog refresh', body: 'Refresh', changes: [{ path: 'docs/a.md' }], baseSha: 'base', writeBranch: async () => true };
  assert.deepEqual(await proposeChanges({ ...args, api: api({ opened: true }) }), { changed: true, url: pr.html_url });
  await assert.rejects(proposeChanges({ ...args, api: api({ opened: false }) }), /HTTP 422/);
});

test('a credentialed push does not trace its HTTP traffic', () => {
  // Nothing listens on this port; a traced Git still logs the attempt.
  const stderr = env => spawnSync('git', ['ls-remote', 'http://127.0.0.1:1/example.git'], { env: { ...env, NO_PROXY: '*', GIT_TERMINAL_PROMPT: '0' }, encoding: 'utf8' }).stderr;
  const verbose = { ...process.env, GIT_TRACE_CURL: '0', GIT_CURL_VERBOSE: '0' };
  assert.match(stderr(verbose), /== Info/);
  const quiet = stderr(githubCredentialEnv(verbose, 'secret'));
  assert.match(quiet, /fatal: unable to access/);
  assert.doesNotMatch(quiet, /== Info/);
});
