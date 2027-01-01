import test from 'node:test';
import assert from 'node:assert/strict';
import { isRateLimited, request } from '../src/http.mjs';
import { mapConcurrent } from '../src/source-cache.mjs';

test('transient connection failures retry without losing the response', async () => {
  let calls = 0;
  const result = await request('https://example.org/article', { fetchImpl: async () => {
    if (++calls === 1) throw new TypeError('fetch failed');
    return new Response('article');
  } });
  assert.equal(calls, 2);
  assert.equal(result.bytes.toString(), 'article');
});

test('429 retry-after permits retry and response size is still bounded', async () => {
  let calls = 0;
  const result = await request('https://example.org/article', { fetchImpl: async () => ++calls === 1 ? new Response('limited', { status: 429, headers: { 'Retry-After': '0' } }) : new Response('ok') });
  assert.equal(result.bytes.toString(), 'ok');
  await assert.rejects(request('https://example.org/article', { maxBytes: 2, fetchImpl: async () => new Response('large') }), /exceeds/);
});

test('an interrupted response body is retried without retaining partial bytes', async () => {
  let calls = 0;
  const result = await request('https://example.org/article', { fetchImpl: async () => {
    if (++calls > 1) return new Response('complete article');
    let reads = 0;
    return new Response(new ReadableStream({ pull(controller) {
      if (reads++ === 0) controller.enqueue(new TextEncoder().encode('partial'));
      else controller.error(new TypeError('terminated'));
    } }));
  } });
  assert.equal(calls, 2);
  assert.equal(result.bytes.toString(), 'complete article');
});

test('a failed download stops the worker queue and waits for in-flight work', async () => {
  const calls = []; let settled = false;
  await assert.rejects(mapConcurrent([0, 1, 2, 3, 4], 2, async (value) => {
    calls.push(value);
    if (value === 0) throw new Error('unavailable');
    await new Promise((done) => setTimeout(done, 10)); settled = true;
  }), /unavailable/);
  assert.deepEqual(calls, [0, 1]);
  assert.equal(settled, true);
});

test('a long retry-after gives up at once instead of holding up the sync', async () => {
  for (const header of ['3600', new Date(Date.now() + 3600000).toUTCString()]) {
    let calls = 0;
    await assert.rejects(request('https://example.org/article', { fetchImpl: async () => { calls++; return new Response('limited', { status: 429, headers: { 'Retry-After': header } }); } }),
      error => error.status === 429 && isRateLimited(error));
    assert.equal(calls, 1);
  }
});

test('rate limits are told apart from other refusals, also when wrapped', async () => {
  const failure = (status, headers = {}, body = '') => request('https://api.github.com/repos/example/docs', { attempts: 1, fetchImpl: async () => new Response(body, { status, headers }) }).then(() => assert.fail('expected a rejection'), error => error);
  const limited = await failure(429);
  assert.equal(isRateLimited(limited), true);
  assert.equal(isRateLimited(new Error('docs/a.md: failed', { cause: new Error('feed', { cause: limited }) })), true);
  assert.equal(isRateLimited(await failure(403, { 'X-RateLimit-Remaining': '0' })), true);
  assert.equal(isRateLimited(await failure(403, { 'Retry-After': '60' })), true);
  assert.equal(isRateLimited(await failure(403, {}, JSON.stringify({ message: 'You have exceeded a secondary rate limit.' }))), true);
  assert.equal(isRateLimited(await failure(403, { 'X-RateLimit-Remaining': '4000' }, JSON.stringify({ message: 'Resource not accessible by integration' }))), false);
  for (const status of [401, 404, 500, 503]) assert.equal(isRateLimited(await failure(status)), false);
});

test('a GitHub validation failure names its reasons', async () => {
  const failure = body => request('https://api.github.com/repos/example/docs/pulls', { attempts: 1, fetchImpl: async () => new Response(JSON.stringify(body), { status: 422 }) }).then(() => assert.fail('expected a rejection'), error => error.message);
  assert.equal(await failure({ message: 'Validation Failed', errors: [{ resource: 'PullRequest', code: 'custom', message: 'A pull request already exists for example:codex/knowledge-sync.' }] }),
    'HTTP 422: https://api.github.com/repos/example/docs/pulls (Validation Failed: A pull request already exists for example:codex/knowledge-sync.)');
  assert.equal(await failure({ message: 'Validation Failed', errors: [{ resource: 'Issue', code: 'missing_field', field: 'title' }, 'Head sha is invalid'] }),
    'HTTP 422: https://api.github.com/repos/example/docs/pulls (Validation Failed: Head sha is invalid)');
  assert.equal(await failure({ message: 'Not Found' }), 'HTTP 422: https://api.github.com/repos/example/docs/pulls (Not Found)');
});
