import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCatalog } from '../src/build.mjs';
import { gildeDefinitions } from '../src/gilde.mjs';
import { publishPlan } from '../src/publish.mjs';
import { gezelFloor } from '../src/reader-floor.mjs';
import { fixture, fakeEmbedder } from './helpers.mjs';

test('the Gezel floor follows the archive format and keeps a higher manifest floor', () => {
  assert.equal(gezelFloor('0.6'), undefined);
  assert.equal(gezelFloor('0.6', '1.26262'), '1.26262');
  assert.equal(gezelFloor('0.7'), '1.26279.87');
  assert.equal(gezelFloor('0.7', '1.26279'), '1.26279.87');
  assert.equal(gezelFloor('0.7', '1.26300.1'), '1.26300.1');
  assert.equal(gezelFloor('0.7', '1.26279.100'), '1.26279.100');
  assert.throws(() => gezelFloor('0.9'), /No Gezel reader floor is recorded for archive format 0\.9/);
  assert.throws(() => gezelFloor('0.7', 'latest'), /Invalid minGezelVersion/);
});

test('Gilde versions carry the format floor, and unknown formats are refused before upload', async () => {
  const c = await fixture();
  const built = await buildCatalog(c, { version: '2026.10.1', createdAt: '2026-10-03T00:00:00Z', embedderFactory: fakeEmbedder });
  const withFormat = (formatVersion) => ({ ...built, testOnly: false, manifest: { ...built.manifest, formatVersion } });
  const receipt = { sha256: built.sha256, huggingface: { repo: 'Bendyline/knowledge', revision: 'a'.repeat(40), path: 'catalogs/example/releases/2026.10.1/example.gezk' }, github: { url: 'https://github.com/bendyline/knowledge/releases/tag/example' } };
  const versionOf = (release) => [...gildeDefinitions(release, receipt).values()][1];
  assert.equal(versionOf(withFormat('0.7')).minGezelVersion, '1.26279.87');
  assert.equal('minGezelVersion' in versionOf(withFormat('0.6')), false);
  assert.throws(() => gildeDefinitions(withFormat('0.9'), receipt), /No Gezel reader floor/);
  assert.equal(publishPlan(withFormat('0.7')).version, '2026.10.1');
  assert.throws(() => publishPlan(withFormat('0.9')), /No Gezel reader floor/);
});
