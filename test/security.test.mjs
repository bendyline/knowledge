import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import references from '../policy/license-references.json' with { type: 'json' };
import { validateCatalog } from '../src/catalogs.mjs';
import { fakeGithub, json, reference, securityCatalog, KEV_LICENSE } from './security-helpers.mjs';
import { CatalogSchema } from '../src/schema.mjs';
import { syncCatalog } from '../src/sync.mjs';
import { inlineMarkdown, literalBlock } from '../src/sources/markdown-text.mjs';
import { RecordView } from '../src/sources/record-markdown.mjs';
import { parseKevFeed, renderKevEntry, renderKevOverview } from '../src/sources/kev.mjs';
import { renderCveRecord } from '../src/sources/cve-record.mjs';
import { renderAdvisory } from '../src/sources/github-advisories.mjs';
import { renderClusterValue } from '../src/sources/misp-galaxy.mjs';
import { parseProduct, renderProduct } from '../src/sources/endoflife.mjs';
import { KEV_TERMS } from '../src/security-policy.mjs';

const CC0 = references.licenses.find((r) => r.id === 'CC0-1.0').text;
const LICENSE = KEV_LICENSE;
const entry = (extra = {}) => ({
  cveID: 'CVE-2021-44228', vendorProject: 'Apache', product: 'Log4j2', vulnerabilityName: 'Apache Log4j2 Remote Code Execution Vulnerability',
  dateAdded: '2021-12-10', shortDescription: 'Apache Log4j2 contains a vulnerability where JNDI features allow remote code execution.',
  requiredAction: 'Apply updates per vendor instructions.', dueDate: '2021-12-24', knownRansomwareCampaignUse: 'Known', forensicTriage: 'No',
  notes: 'https://nvd.nist.gov/vuln/detail/CVE-2021-44228', cwes: ['CWE-20', 'CWE-502'], ...extra,
});
const feed = (vulnerabilities, extra = {}) => ({ title: 'CISA Catalog of Known Exploited Vulnerabilities', catalogVersion: '2026.12.11', dateReleased: '2026-12-11T20:18:40.5654Z', count: vulnerabilities.length, vulnerabilities, ...extra });

test('literal text stays literal in Markdown without obscuring identifiers', () => {
  for (const text of ['Costs $5 or $x$ in :abbr[x] note:thing {{name}} {x}', '*bold* _under_ `tick` <b>tag</b> a|b ~strike~ [link](x) &amp; AT&T', '# Not a heading', '- not a list', '1. not a list', '1) not a list', '---', 'See https://example.com/a_b?x=1. Then <https://example.com/x>', 'back\\slash'])
    assert.equal(typeof inlineMarkdown(text), 'string', text);
  assert.equal(inlineMarkdown('CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL'), 'CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL');
  assert.equal(inlineMarkdown('version 2026.12.11, Windows 10.0'), 'version 2026.12.11, Windows 10.0');
  assert.equal(inlineMarkdown('1. First'), '1\\. First');
  assert.equal(inlineMarkdown('https://example.com/a_b'), '<https://example.com/a_b>');
  assert.equal(inlineMarkdown('See (https://example.com/x). Then <https://example.com/y>'), 'See (<https://example.com/x>). Then \\<<https://example.com/y>\\>');
  assert.throws(() => inlineMarkdown('two\nlines'), /multi-line/);
});

test('KEV entries render quoted metadata, literal fields, references, and stable IDs', () => {
  const markdown = renderKevEntry(entry({ shortDescription: 'Costs $5 when `x` <script> runs', notes: 'See advisory: ; https://example.com/advisory ; BOD 26-04: https://www.cisa.gov/bod ; https://nvd.nist.gov/vuln/detail/CVE-2021-44228' }));
  assert.match(markdown, /^---\nid: "kev-cve-2021-44228"\ntitle: "CVE-2021-44228: Apache Log4j2 Remote Code Execution Vulnerability"\naliases:\n  - "CVE-2021-44228"\norder: 79788789\n/);
  assert.match(markdown, /forensicTriage: "No"/);
  assert.match(markdown, /dateAdded: "2021-12-10"/);
  assert.match(markdown, /Costs \\\$5 when \\`x\\` \\<script\\> runs/);
  assert.match(markdown, /\| Weaknesses \| \[CWE-20\]\(https:\/\/cwe\.mitre\.org\/data\/definitions\/20\.html\), \[CWE-502\]/);
  assert.match(markdown, /- See advisory:\n- <https:\/\/example\.com\/advisory>\n- BOD 26-04: <https:\/\/www\.cisa\.gov\/bod>\n- <https:\/\/nvd/);
  assert.match(markdown, /- CVE record: <https:\/\/www\.cve\.org\/CVERecord\?id=CVE-2021-44228>\n$/);
  assert.doesNotMatch(renderKevEntry(entry({ cwes: [], notes: '', forensicTriage: undefined })), /Weaknesses|Notes and references|Forensic triage/);
});

test('KEV overview counts entries and links the latest additions', () => {
  const overview = renderKevOverview(feed([entry(), entry({ cveID: 'CVE-2026-0001', dateAdded: '2026-01-02', knownRansomwareCampaignUse: 'Unknown' })]), 'kev');
  assert.match(overview, /It lists 2 vulnerabilities, 1 of them with known use in ransomware campaigns/);
  assert.match(overview, /\| 2026 \| 1 \| 0 \|\n\| 2021 \| 1 \| 1 \|/);
  assert.match(overview, /- \[CVE-2026-0001\]\(2026\/CVE-2026-0001\.md\): .*\n- \[CVE-2021-44228\]\(2021\/CVE-2021-44228\.md\)/);
});

test('KEV feed format changes stop the import', () => {
  assert.equal(parseKevFeed(json(feed([entry()]))).vulnerabilities.length, 1);
  assert.throws(() => parseKevFeed(json(feed([{ ...entry(), exploitedBy: 'x' }]))), /format changed at vulnerabilities\.0.*exploitedBy/);
  assert.throws(() => parseKevFeed(json(feed([entry()], { count: 2 }))), /count 2 disagrees/);
  assert.throws(() => parseKevFeed(json(feed([entry(), entry()]))), /repeats a CVE/);
  assert.throws(() => parseKevFeed(json(feed([entry({ cveID: 'CVE-21-1' })]))), /format changed/);
  assert.throws(() => parseKevFeed(Buffer.from([0xff, 0xfe])), /not UTF-8 JSON/);
});

test('security sync records pinned KEV evidence, validates, and ignores commits without feed changes', async () => {
  const catalog = await securityCatalog();
  const files = { LICENSE: Buffer.from(LICENSE), 'known_exploited_vulnerabilities.json': json(feed([entry(), entry({ cveID: 'CVE-2026-0001', dateAdded: '2026-01-02' })])) };
  const result = await syncCatalog(catalog, { ...fakeGithub(files), apply: true });
  assert.deepEqual(result.added, ['kev/2021/CVE-2021-44228.md', 'kev/2021/_topic.yaml', 'kev/2026/CVE-2026-0001.md', 'kev/2026/_topic.yaml', 'kev/_topic.yaml', 'kev/overview.md']);
  const checked = await validateCatalog(catalog);
  assert.equal(checked.documents, 3);
  const provenance = (await readFile(resolve(catalog.dir, 'provenance.jsonl'), 'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(provenance.find((p) => p.path === 'kev/2021/CVE-2021-44228.md').sourceUrl, `https://github.com/cisagov/kev-data/blob/${'a'.repeat(40)}/known_exploited_vulnerabilities.json`);
  const assessment = JSON.parse(await readFile(resolve(catalog.dir, 'LICENSES/assessment.json'), 'utf8'));
  assert.equal(assessment.evidence[0].spdx, 'CC0-1.0');
  assert.equal(assessment.evidence[0].declaration.statementSha256, KEV_TERMS.statementSha256);
  assert.equal(await readFile(resolve(catalog.dir, 'LICENSES/upstream/cisagov/kev-data/LICENSE'), 'utf8'), LICENSE);

  const again = await syncCatalog(catalog, { ...fakeGithub(files, 'b'.repeat(40)), apply: true });
  assert.equal(again.changed, false);

  const sources = resolve(catalog.dir, 'LICENSES/security-sources.json');
  const saved = await readFile(sources, 'utf8');
  await writeFile(sources, saved.replace('"entries": 2', '"entries": 3'));
  await assert.rejects(validateCatalog(catalog), /Security license evidence differs from the synchronized snapshot/);
  await writeFile(sources, saved);
  await validateCatalog(catalog);
});

test('unchanged files keep their provenance when another file changes in a new upstream commit', async () => {
  const catalog = await securityCatalog();
  const [a, b] = ['a'.repeat(40), 'b'.repeat(40)];
  const second = entry({ cveID: 'CVE-2026-0001', dateAdded: '2026-01-02' });
  const files = (entries) => ({ LICENSE: Buffer.from(LICENSE), 'known_exploited_vulnerabilities.json': json(feed(entries)) });
  await syncCatalog(catalog, { ...fakeGithub(files([entry(), second]), a), apply: true });
  const result = await syncCatalog(catalog, { ...fakeGithub(files([entry(), { ...second, shortDescription: 'Updated description.' }]), b), apply: true });
  assert.deepEqual(result.updated, ['kev/2026/CVE-2026-0001.md']);
  const revisions = Object.fromEntries((await readFile(resolve(catalog.dir, 'provenance.jsonl'), 'utf8')).trim().split('\n').map(JSON.parse).map((p) => [p.path, p.sourceRevision]));
  assert.equal(revisions['kev/2026/CVE-2026-0001.md'], b);
  assert.equal(revisions['kev/2021/CVE-2021-44228.md'], a);
  // The overview summarizes the whole feed file, so it names the new commit; folder metadata does not.
  assert.equal(revisions['kev/overview.md'], b);
  assert.equal(revisions['kev/_topic.yaml'], a);
  assert.equal(revisions['kev/2026/_topic.yaml'], a);
  const lock = JSON.parse(await readFile(resolve(catalog.dir, 'sources.lock.json'), 'utf8'));
  assert.equal(lock.revision, `kev=cisagov/kev-data@${b}`);
  await validateCatalog(catalog);
});

test('a changed CISA rights statement or license text stops synchronization', async () => {
  const catalog = await securityCatalog();
  const data = json(feed([entry()]));
  await assert.rejects(syncCatalog(catalog, fakeGithub({ LICENSE: Buffer.from(LICENSE.replace('any legal manner', 'noncommercial manners')), 'known_exploited_vulnerabilities.json': data })), /rights statement changed; reassess/);
  await assert.rejects(syncCatalog(catalog, fakeGithub({ LICENSE: Buffer.from(`${LICENSE}\nAdditional term: no redistribution.\n`), 'known_exploited_vulnerabilities.json': data })), /license text differs from the standard terms/);
});

const cveRecord = (id) => ({
  dataType: 'CVE_RECORD', dataVersion: '5.1',
  cveMetadata: { cveId: id, state: 'PUBLISHED', assignerShortName: 'apache', datePublished: '2021-12-10T00:00:00.000Z', dateUpdated: '2025-01-01T00:00:00.000Z' },
  containers: {
    cna: {
      title: 'Log4j2 JNDI features do not protect against attacker controlled LDAP',
      descriptions: [{ lang: 'en', value: 'Log4j2 JNDI lookups allow $ remote code.\nSecond line.', supportingMedia: [{ type: 'text/html', base64: false, value: '<p>Log4j2 JNDI lookups allow $ remote code.<br>Second <a href="https://logging.apache.org/x">line</a>.</p>' }] }],
      affected: [{ vendor: 'Apache', product: 'Log4j2', defaultStatus: 'unaffected', versions: [{ version: '2.0-beta9', status: 'affected', lessThan: '2.15.0', versionType: 'maven' }] }],
      metrics: [{ format: 'CVSS', cvssV3_1: { version: '3.1', baseScore: 10, baseSeverity: 'CRITICAL', vectorString: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H', attackVector: 'NETWORK' } }],
      problemTypes: [{ descriptions: [{ lang: 'en', type: 'CWE', cweId: 'CWE-502', description: 'CWE-502 Deserialization of Untrusted Data' }] }],
      references: [{ url: 'https://logging.apache.org/log4j/2.x/security.html', tags: ['vendor-advisory'] }],
      providerMetadata: { orgId: 'f0158376-9dc2-43b6-827c-5f631a4d8d09', shortName: 'apache' },
      x_custom: { note: 'kept in additional data' },
    },
    adp: [{ title: 'CISA ADP Vulnrichment', providerMetadata: { orgId: '134c704f-9b21-4f2e-91b3-4a467353bcc0', shortName: 'CISA-ADP' }, metrics: [
      { other: { type: 'ssvc', content: { id, role: 'CISA Coordinator', version: '2.0.3', timestamp: '2025-02-04T14:25:34Z', options: [{ Exploitation: 'active' }, { Automatable: 'yes' }, { 'Technical Impact': 'total' }] } } },
      { other: { type: 'kev', content: { dateAdded: '2021-12-10', reference: `https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=${id}` } } },
    ] }],
  },
});
const advisory = (id, published, severity) => ({
  schema_version: '1.4.0', id, modified: published, published, aliases: ['CVE-2021-44228'], summary: 'Remote code injection in Log4j',
  details: '# Impact\n\nLookups run code.\n\n## Patches\n\nUpgrade to 2.15.0. ![diagram](x.png)',
  severity: [{ type: 'CVSS_V3', score: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H' }],
  affected: [{ package: { ecosystem: 'Maven', name: 'org.apache.logging.log4j:log4j-core' }, ranges: [{ type: 'ECOSYSTEM', events: [{ introduced: '2.0-beta9' }, { fixed: '2.15.0' }] }], database_specific: { last_known_affected_version_range: '< 2.15.0' } }],
  references: [{ type: 'ADVISORY', url: 'https://nvd.nist.gov/vuln/detail/CVE-2021-44228' }],
  database_specific: { cwe_ids: ['CWE-502'], severity, github_reviewed: true },
});
const ghsaPath = (id, published) => `advisories/github-reviewed/${published.slice(0, 4)}/${published.slice(5, 7)}/${id}/${id}.json`;
const [U1, U2] = ['5b4ee3ea-eee3-4c8e-8323-85ae32658754', '899e3b42-5d8d-4b5a-b2c0-2e4a12d0f5a1'];
const cluster = { name: 'Threat Actor', type: 'threat-actor', uuid: '7cdff317-a673-4474-84ec-4f1754947823', description: 'Adversary groups.', authors: ['MISP'], source: 'MISP Project', version: 1, values: [
  { value: 'APT28', uuid: U1, description: 'Espionage group.\n\nActive since 2007.', meta: { synonyms: ['Fancy Bear'], country: 'RU', refs: ['https://example.org/apt28'], 'cfr-target-category': ['Government', 'Military'], 'origin:Storm-0000': 'Vendor' }, related: [{ 'dest-uuid': U2, type: 'similar', tags: ['estimative-language:likelihood-probability="likely"'] }] },
  { value: 'APT29', uuid: U2, meta: {} },
] };
const product = `---
title: Node.js
category: framework
changelogTemplate: https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V__RELEASE_CYCLE__.md#__LATEST__
eoasColumn: true
eoesColumn: "Commercial Support"
identifiers:
  - purl: pkg:generic/node
releases:
  - releaseCycle: "24"
    releaseDate: 2025-05-06
    lts: 2025-10-28
    eoas: 2026-10-20
    eol: 2028-04-30
    eoes: false
    latest: "24.24.0"
    latestReleaseDate: 2026-12-09
    supportedPlatforms:
      linux: true
  - releaseCycle: "0.10"
    releaseDate: 2013-03-11
    eol: true
    latest: "0.10.48"
    link: https://example.org/releases/__LATEST__
---

> Node.js is a JavaScript runtime.

{% include notes.html %}
`;

test('record rendering emits every value and fails when one is dropped', () => {
  const v = new RecordView({ a: 'one', b: { c: [1, 2], d: '' }, e: [], f: null, g: 'two\n\nthree' }, 'sample');
  v.text('/a');
  const rest = v.rest('', 2, { title: 'Additional data' });
  assert.match(rest, /- \*\*f\*\*: null/);
  assert.match(rest, /- \*\*e\*\*: \(none\)/);
  assert.match(rest, /### B\n\n- \*\*c\*\*:\n  - 1\n  - 2\n- \*\*d\*\*: \(empty string\)/);
  assert.match(rest, /- \*\*g\*\*:\n\n {2}two\n\n {2}three/);
  assert.deepEqual(v.verify(), { values: 7, equivalent: 0 });
  const partial = new RecordView({ a: 'one', b: 'two' }, 'sample');
  partial.text('/a');
  assert.throws(() => partial.verify(), /omitted 1 source values \(first: \/b\)/);
  assert.equal(literalBlock('One *two*\nthree\n\n\nfour'), 'One \\*two\\*\\\nthree\n\nfour');
});

test('CVE records keep SSVC, KEV, CVSS, CWE, affected versions, references, and unknown fields', () => {
  const { markdown, coverage } = renderCveRecord(cveRecord('CVE-2021-44228'), { relatedLinks: ['Also in this catalog: [KEV](../../kev/2021/CVE-2021-44228.md)'] });
  assert.match(markdown, /^---\nid: "vulnrichment-cve-2021-44228"/);
  assert.match(markdown, /# CVE-2021-44228: Log4j2 JNDI features/);
  assert.match(markdown, /Log4j2 JNDI lookups allow \\\$ remote code\.\\\nSecond line\.\n\nLinks in the formatted version: <https:\/\/logging\.apache\.org\/x>/);
  assert.match(markdown, /\| \*\*Exploitation\*\* \| active \|\n\| \*\*Automatable\*\* \| yes \|\n\| \*\*Technical Impact\*\* \| total \|/);
  assert.match(markdown, /CISA added this vulnerability to its Known Exploited Vulnerabilities catalog on 2021-12-10/);
  assert.match(markdown, /\| apache \| 3\.1 \| 10 \| CRITICAL \| `CVSS:3\.1\/AV:N/);
  assert.match(markdown, /- \[CWE-502\]\(https:\/\/cwe\.mitre\.org\/data\/definitions\/502\.html\): CWE-502 Deserialization/);
  assert.match(markdown, /\| 2\.0-beta9 \| affected \| 2\.15\.0 \|  \| maven \|  \|/);
  assert.match(markdown, /## Additional data[\s\S]*- x_custom:\n {4}- \*\*note\*\*: kept in additional data/);
  assert.match(markdown, /attackVector\*\*: NETWORK/);
  assert.ok(coverage.equivalent >= 4);
});

test('advisories keep details Markdown under the page heading and list every range', async () => {
  const { markdown } = await renderAdvisory({ ...advisory('GHSA-jfh8-c2jp-5v3q', '2026-11-20T00:00:00Z', 'CRITICAL'), withdrawn: '2026-11-21T00:00:00Z' });
  assert.match(markdown, /> This advisory was withdrawn on 2026-11-21T00:00:00Z/);
  assert.match(markdown, /\| Maven \| `org\.apache\.logging\.log4j:log4j-core` \| introduced 2\.0-beta9, fixed 2\.15\.0 \| \\< 2\.15\.0 \|/);
  assert.match(markdown, /## Details\n\n### Impact\n\nLookups run code\.\n\n#### Patches/);
  assert.doesNotMatch(markdown, /!\[|x\.png/);
  assert.doesNotMatch(markdown, /## Additional data/);
});

test('MISP cluster values link related entries and keep every meta field', () => {
  const targets = new Map(cluster.values.map((e) => [e.uuid, { path: `misp/threat-actor/${e.value.toLowerCase()}.md`, title: e.value }]));
  const { markdown } = renderClusterValue(cluster.values[0], { cluster: 'threat-actor', index: 0, path: 'misp/threat-actor/apt28.md', targets });
  assert.match(markdown, /aliases:\n {2}- "APT28"\n {2}- "Fancy Bear"/);
  assert.match(markdown, /Espionage group\.\n\nActive since 2007\./);
  assert.match(markdown, /\| Country \| RU \|/);
  assert.match(markdown, /\| origin\\:Storm-0000 \| Vendor \|/);
  assert.match(markdown, /## Target categories \(CFR\)\n\n- Government\n- Military/);
  assert.match(markdown, /- similar: \[APT29\]\(apt29\.md\)/);
  assert.match(markdown, /## References\n\n- <https:\/\/example\.org\/apt28>/);
});

test('endoflife.date products keep every release field, fill links, and drop Jekyll tags', async () => {
  const { markdown } = await renderProduct(parseProduct(Buffer.from(product), 'products/nodejs.md'), { slug: 'nodejs' });
  assert.match(markdown, /# Node\.js end-of-life and support dates\n\n> Node\.js is a JavaScript runtime\./);
  assert.doesNotMatch(markdown, /\{%/);
  assert.match(markdown, /\| Release cycle \| Released \| LTS \| Active support ends \| End of life \| Commercial Support \| Latest version \| Latest release date \| Changelog \|/);
  assert.match(markdown, /\| 24 \| 2025-05-06 \| 2025-10-28 \| 2026-10-20 \| 2028-04-30 \| No \| 24\.24\.0 \| 2026-12-09 \| <https:\/\/github\.com\/nodejs\/node\/blob\/main\/doc\/changelogs\/CHANGELOG_V24\.md#24\.24\.0> \|/);
  assert.match(markdown, /\| 0\.10 \| 2013-03-11 \|  \|  \| Yes \|  \| 0\.10\.48 \|  \| <https:\/\/example\.org\/releases\/0\.10\.48> \|/);
  assert.match(markdown, /### Release 24 details\n\n- \*\*supportedPlatforms\*\*:\n  - \*\*linux\*\*: true/);
  assert.match(markdown, /Changelog link template: `https:/);
  assert.match(markdown, /- \*\*purl\*\*: `pkg:generic\/node`/);
});

test('a five-feed sync joins KEV CVEs, windows advisories, and validates every folder', async () => {
  const catalog = await securityCatalog(['kev', 'vulnrichment', 'ghsa', 'misp', 'eol']);
  const kev = json(feed([entry(), entry({ cveID: 'CVE-2026-0001', dateAdded: '2026-01-02' })]));
  const ghsa = [['GHSA-jfh8-c2jp-5v3q', '2026-11-20T00:00:00Z', 'CRITICAL'], ['GHSA-7rjr-3q55-vv33', '2026-12-01T00:00:00Z', 'LOW'], ['GHSA-8489-44mv-ggj8', '2026-08-01T00:00:00Z', 'HIGH']];
  const repositories = {
    'cisagov/kev-data': { LICENSE: Buffer.from(LICENSE), 'known_exploited_vulnerabilities.json': kev },
    'cisagov/vulnrichment': { LICENSE: Buffer.from(reference('CC0-1.0')), '2021/44xxx/CVE-2021-44228.json': json(cveRecord('CVE-2021-44228')), '2021/44xxx/CVE-2021-44999.json': json(cveRecord('CVE-2021-44999')) },
    'github/advisory-database': { 'LICENSE.md': Buffer.from(reference('CC-BY-4.0', 'Attribution 4.0 International')), ...Object.fromEntries(ghsa.map(([id, published, severity]) => [ghsaPath(id, published), json(advisory(id, published, severity))])) },
    'MISP/misp-galaxy': { 'LICENSE.md': await readFile('test/fixtures/misp-galaxy-LICENSE.md'), 'clusters/threat-actor.json': json(cluster) },
    'endoflife-date/endoflife.date': { LICENSE: Buffer.from(reference('MIT')), 'products/nodejs.md': Buffer.from(product) },
  };
  const github = fakeGithub(repositories, 'a'.repeat(40), { truncated: ['cisagov/vulnrichment/2021'] });
  const result = await syncCatalog(catalog, { ...github, now: new Date('2026-12-12T00:00:00Z'), apply: true });
  for (const path of ['vulnrichment/2021/CVE-2021-44228.md', 'ghsa/2026/11/GHSA-jfh8-c2jp-5v3q.md', 'misp/threat-actor/apt28.md', 'misp/threat-actor/overview.md', 'eol/framework/nodejs.md']) assert.ok(result.added.includes(path), path);
  assert.ok(!result.added.some((p) => /CVE-2021-44999|CVE-2026-0001\.md$|GHSA-7rjr|GHSA-8489/.test(p.replace('kev/2026/CVE-2026-0001.md', ''))));
  const read = (path) => readFile(resolve(catalog.dir, 'content', path), 'utf8');
  assert.match(await read('vulnrichment/2021/CVE-2021-44228.md'), /Also in this catalog: \[CISA KEV entry for CVE-2021-44228\]\(\.\.\/\.\.\/kev\/2021\/CVE-2021-44228\.md\)/);
  assert.match(await read('ghsa/2026/11/GHSA-jfh8-c2jp-5v3q.md'), /CVE-2021-44228 is in the CISA Known Exploited Vulnerabilities catalog: \[KEV entry\]\(\.\.\/\.\.\/\.\.\/kev\/2021\/CVE-2021-44228\.md\)/);
  await validateCatalog(catalog);
  const assessment = JSON.parse(await readFile(resolve(catalog.dir, 'LICENSES/assessment.json'), 'utf8'));
  assert.deepEqual(assessment.evidence.map((e) => [e.feed, e.spdx]), [['kev', 'CC0-1.0'], ['vulnrichment', 'CC0-1.0'], ['ghsa', 'CC-BY-4.0'], ['misp', 'CC0-1.0'], ['eol', 'MIT']]);
  const sources = JSON.parse(await readFile(resolve(catalog.dir, 'LICENSES/security-sources.json'), 'utf8'));
  assert.deepEqual(sources.feeds.map((f) => f.records ?? f.advisories ?? f.products ?? f.entries ?? f.clusters?.['threat-actor'].values), [2, 1, 1, 2, 1]);
});

test('feed configuration rejects unassessed MISP clusters and misordered joins', () => {
  const manifest = JSON.parse(readFileSync('catalogs/bendyline/computer-security/manifest.json', 'utf8'));
  const withFeeds = (feeds) => CatalogSchema.safeParse({ ...manifest, source: { type: 'security', feeds } });
  const byType = (type) => manifest.source.feeds.find((f) => f.type === type);
  const [kevFeed, vulnrichment, misp] = [byType('cisa-kev'), byType('cisa-vulnrichment'), byType('misp-galaxy')];
  assert.equal(withFeeds(manifest.source.feeds).success, true);
  assert.match(JSON.stringify(withFeeds([kevFeed, { ...misp, clusters: ['mitre-attack-pattern'] }]).error.issues), /own terms/);
  assert.match(JSON.stringify(withFeeds([vulnrichment, kevFeed]).error.issues), /list a cisa-kev feed before it/);
});
