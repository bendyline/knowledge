import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { githubApi } from './http.mjs';
import { exists, inside } from './files.mjs';

export async function workingChanges(root, allow, { includeBytes = true } = {}) {
  const options = { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 };
  const tracked = execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', 'HEAD'], options).split('\0');
  const added = execFileSync('git', ['ls-files', '--others', '--exclude-standard', '-z'], options).split('\0');
  const paths = [...new Set([...tracked, ...added].filter(Boolean))].sort();
  for (const path of paths) if (!allow(path)) throw new Error(`Automation would modify an unexpected path: ${path}`);
  if (!includeBytes) return paths.map(path => ({ path }));
  return Promise.all(paths.map(async (path) => ({ path, bytes: await exists(inside(root, path)) ? await readFile(inside(root, path)) : null })));
}

export async function proposeChanges({ repository, branch, title, body, changes, baseSha, token = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN, api = githubApi, writeBranch }) {
  if (!branch.startsWith('codex/knowledge-')) throw new Error('PR branches must use the codex/knowledge- automation prefix');
  if (!changes.length) return { changed: false };
  const call = (path, options) => api(path, { token, ...options });
  const post = (path, data, method = 'POST') => call(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const repo = await call(`/repos/${repository}`);
  const base = await call(`/repos/${repository}/git/ref/heads/${encodeURIComponent(repo.default_branch)}`);
  if (base.object.sha !== baseSha) throw new Error('Upstream branch changed while preparing the PR; rerun from its current revision');
  let existing;
  try { existing = await call(`/repos/${repository}/git/ref/heads/${encodeURIComponent(branch)}`); } catch (e) { if (e.status !== 404) throw e; }
  if (existing) {
    const head = await call(`/repos/${repository}/git/commits/${existing.object.sha}`);
    if (!head.message.includes('Managed by bendyline/knowledge.')) throw new Error('Automation branch has a human commit; refusing to overwrite it');
  }
  if (writeBranch) {
    const written = await writeBranch({ branch, baseSha, previous: existing?.object.sha, title, changes });
    if (!written) return { changed: false };
  } else {
    const parent = await call(`/repos/${repository}/git/commits/${baseSha}`);
    const tree = [];
    for (const change of changes) {
      const blob = change.bytes === null ? null : await post(`/repos/${repository}/git/blobs`, { content: change.bytes.toString('base64'), encoding: 'base64' });
      tree.push({ path: change.path, mode: '100644', type: 'blob', sha: blob?.sha ?? null });
    }
    const nextTree = await post(`/repos/${repository}/git/trees`, { base_tree: parent.tree.sha, tree });
    if (nextTree.sha === parent.tree.sha) return { changed: false };
    const commit = await post(`/repos/${repository}/git/commits`, { message: `${title}\n\nManaged by bendyline/knowledge.`, tree: nextTree.sha, parents: [baseSha] });
    if (existing) {
      await post(`/repos/${repository}/git/refs/heads/${branch}`, { sha: commit.sha, force: true }, 'PATCH');
    } else await post(`/repos/${repository}/git/refs`, { ref: `refs/heads/${branch}`, sha: commit.sha });
  }
  const openPr = async () => (await call(`/repos/${repository}/pulls?state=open&head=${encodeURIComponent(repository.split('/')[0] + ':' + branch)}`))[0];
  const open = await openPr();
  let pr;
  if (open) pr = await post(`/repos/${repository}/pulls/${open.number}`, { title, body }, 'PATCH');
  else {
    try { pr = await post(`/repos/${repository}/pulls`, { title, body, head: branch, base: repo.default_branch }); } catch (error) {
      // A create request can fail in transit after GitHub has opened the PR,
      // and the retry is then refused as a duplicate. Use the PR it opened.
      pr = await openPr();
      if (!pr) throw error;
    }
  }
  return { changed: true, url: pr.html_url };
}

// Pass the credential through the environment, for github.com only, and keep the
// derived authorization header out of diagnostic traces. Git enables tracing
// when GIT_CURL_VERBOSE has any value, even '0', so it must be unset.
export function githubCredentialEnv(env, token) {
  const { GIT_CURL_VERBOSE, ...rest } = env;
  return {
    ...rest,
    GIT_CONFIG_COUNT: '2',
    GIT_CONFIG_KEY_0: 'http.https://github.com/.extraheader',
    GIT_CONFIG_VALUE_0: `Authorization: Basic ${Buffer.from(`x-access-token:${token}`).toString('base64')}`,
    GIT_CONFIG_KEY_1: 'http.followRedirects',
    GIT_CONFIG_VALUE_1: 'false',
    GIT_TRACE_CURL: '0',
  };
}

// Prepare one commit from only the validated paths without changing the caller's
// branch or index. The caller supplies a credential only for github.com.
export async function pushCatalogCommit({ root, remote, token, branch, baseSha, previous, title, changes }) {
  const temp = await mkdtemp(join(tmpdir(), 'knowledge-index-'));
  try {
    let env = { ...process.env, GIT_INDEX_FILE: join(temp, 'index'), GIT_LITERAL_PATHSPECS: '1', GIT_TERMINAL_PROMPT: '0' };
    const git = (args, input) => execFileSync('git', args, { cwd: root, env, encoding: 'utf8', input }).trim();
    git(['read-tree', baseSha]);
    git(['add', '-A', '--pathspec-from-file=-', '--pathspec-file-nul'], changes.map(c => c.path).join('\0') + '\0');
    const tree = git(['write-tree']);
    if (tree === git(['rev-parse', `${baseSha}^{tree}`])) return false;
    const commit = git(['-c', 'user.name=github-actions[bot]', '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com',
      '-c', 'commit.gpgsign=false', 'commit-tree', tree, '-p', baseSha], `${title}\n\nManaged by bendyline/knowledge.\n`);
    const ref = `refs/heads/${branch}`;
    if (token) {
      if (!/^https:\/\/github\.com\/[a-z0-9_.-]+\/[a-z0-9_.-]+\.git$/i.test(remote)) throw new Error('Refusing to pass a GitHub credential to a non-GitHub URL');
      env = githubCredentialEnv(env, token);
    }
    try {
      git(['push', '--porcelain', `--force-with-lease=${ref}:${previous ?? ''}`, '--', remote, `${commit}:${ref}`]);
    } catch (error) {
      if (String(error.stdout ?? '').includes('(stale info)')) {
        throw new Error('Automation branch moved while preparing the PR; retry from its current tip', { cause: error });
      }
      throw error;
    }
    return true;
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
