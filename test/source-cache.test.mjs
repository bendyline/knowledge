import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { cachedSource, gitBlobSha, readCached, writeCached } from '../src/source-cache.mjs';

const TEXT = Buffer.from('An advisory that quotes an exploit. '.repeat(20));
const folder = async (t) => {
  const path = await mkdtemp(resolve(tmpdir(), 'source-cache-'));
  t.after(() => rm(path, { recursive: true, force: true }));
  return path;
};

test('the cache holds no source text, and gives back the same bytes', async (t) => {
  const path = resolve(await folder(t), 'blob');
  await writeCached(path, TEXT);
  assert.equal((await readFile(`${path}.br`)).includes('exploit'), false);
  assert.deepEqual(await readCached(path, { maxBytes: TEXT.length }), TEXT);
});

test('a plain file from an older cache is used once and then kept compressed', async (t) => {
  const root = await folder(t);
  await writeFile(resolve(root, 'blob'), TEXT);
  assert.deepEqual(await readCached(resolve(root, 'blob'), { maxBytes: 5000 }), TEXT);
  assert.deepEqual(await readdir(root), ['blob.br']);
});

test('a cached file that is missing, unreadable, damaged, too large or wrong counts as missing', async (t) => {
  const root = await folder(t);
  const path = (name) => resolve(root, name);
  await mkdir(path('unreadable'));
  await writeFile(path('damaged.br'), 'not compressed');
  await writeCached(path('large'), TEXT);
  await writeCached(path('wrong'), TEXT);
  const read = (name, options) => readCached(path(name), { maxBytes: 5000, ...options });
  assert.equal(await read('missing'), undefined);
  assert.equal(await read('unreadable'), undefined);
  assert.equal(await read('damaged'), undefined);
  assert.equal(await read('large', { maxBytes: TEXT.length - 1 }), undefined);
  assert.equal(await read('wrong', { matches: (bytes) => gitBlobSha(bytes) === 'other' }), undefined);
});

test('a source that antivirus software removed is downloaded again', async (t) => {
  const root = await folder(t);
  let downloads = 0;
  const get = () => cachedSource(root, 'https://example.org/advisory.json', {
    maxBytes: 5000, blobSha: gitBlobSha(TEXT), download: async () => { downloads++; return { bytes: TEXT }; },
  });
  await get();
  await get();
  assert.equal(downloads, 1);
  await rm(resolve(root, '.work/source-cache'), { recursive: true });
  assert.deepEqual(await get(), TEXT);
  assert.equal(downloads, 2);
});
