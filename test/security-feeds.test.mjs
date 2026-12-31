import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseMarkdown, walkMarkdownTree } from '@bendyline/squisq/markdown';
import { validateCatalog } from '../src/catalogs.mjs';
import { syncCatalog } from '../src/sync.mjs';
import { parseXml, textContent } from '../src/sources/xml.mjs';
import { blockMarkup, protectExtensionSyntax } from '../src/sources/markup-markdown.mjs';
import { renderPackagePage } from '../src/sources/github-advisories.mjs';
import { queryMetadata } from '../src/sources/codeql.mjs';
import { fakeGithub, json, KEV_LICENSE, reference, referenceFrom, securityCatalog, zip } from './security-helpers.mjs';

const nodeTypes = (markdown) => { const types = new Set(); walkMarkdownTree(parseMarkdown(markdown), (n) => types.add(n.type)); return types; };

test('the XML parser is strict and never resolves external entities', () => {
  const doc = parseXml('<?xml version="1.0"?><!DOCTYPE qhelp PUBLIC "-//x" "qhelp.dtd"><root a="1 &amp; 2"><b/><c>x &lt; y &#x41;<![CDATA[<raw>]]></c><!-- note --></root>', 'sample');
  assert.equal(doc.name, 'root');
  assert.equal(doc.attrs.a, '1 & 2');
  assert.equal(textContent(doc), 'x < y A<raw>');
  assert.throws(() => parseXml('<!DOCTYPE x [<!ENTITY e SYSTEM "file:///etc/passwd">]><x>&e;</x>', 'xxe'), /internal DTD subsets/);
  assert.throws(() => parseXml('<x>&ntilde;</x>', 'entity'), /undeclared entity/);
  assert.equal(textContent(parseXml('<x>Pe&ntilde;a</x>', 'html', { htmlEntities: true })), 'Peña');
  assert.throws(() => parseXml('<a><b></a></b>', 'nesting'), /mismatched/);
  assert.throws(() => parseXml('<a x="1" x="2"/>', 'attrs'), /duplicate attribute/);
});

test('markup renders structure while source text stays literal', () => {
  const doc = parseXml('<d><xhtml:p>Use <xhtml:code>$eq</xhtml:code> not $x$ or *stars* in note:thing.</xhtml:p><xhtml:ul><xhtml:li><xhtml:b>Bold</xhtml:b> item</xhtml:li></xhtml:ul><xhtml:p>See <xhtml:a href="https://example.com/a">docs</xhtml:a>.</xhtml:p></d>', 'markup');
  const markdown = blockMarkup(doc.children);
  assert.equal(markdown, 'Use `$eq` not \\$x\\$ or \\*stars\\* in note\\:thing.\n\n- **Bold** item\n\nSee [docs](https://example.com/a).');
  assert.ok(!nodeTypes(markdown).has('inlineMath') && !nodeTypes(markdown).has('textDirective'));
});

test('imported Markdown keeps prose literal where Squisq would read directives or math', () => {
  const protectedText = protectExtensionSyntax('Grant iam:PassRole carefully; costs $5 or $10.\n\n```\nkeep:this $raw$\n```\n', 'sample');
  assert.match(protectedText, /iam\\:PassRole/);
  assert.match(protectedText, /\\\$5 or \\\$10/);
  assert.match(protectedText, /keep:this \$raw\$/);
  for (const type of ['textDirective', 'inlineMath']) assert.ok(!nodeTypes(protectedText).has(type), type);
});

test('package pages are titled by package name and list every advisory with links', () => {
  const kev = new Map([['CVE-2021-44228', 'kev/2021/CVE-2021-44228.md']]);
  const markdown = renderPackagePage({ ecosystem: 'Maven', name: 'org.apache.logging.log4j:log4j-core', rows: [
    { id: 'GHSA-jfh8-c2jp-5v3q', path: 'ghsa/2021/12/GHSA-jfh8-c2jp-5v3q.md', severity: 'CRITICAL', summary: 'Remote code injection in Log4j', published: '2021-12-10T00:00:00Z', cves: ['CVE-2021-44228'], ranges: 'introduced 2.0-beta9, fixed 2.15.0', fixed: '2.15.0', last: '' },
    { id: 'GHSA-7rjr-3q55-vv33', severity: 'MODERATE', summary: 'Incomplete fix | pipes', published: '2021-12-14T00:00:00Z', cves: [], ranges: 'introduced 2.0, fixed 2.16.0', fixed: '2.16.0', last: '', withdrawn: '2022-01-01T00:00:00Z' },
  ] }, { path: 'ghsa/packages/maven/org.apache.logging.log4j-log4j-core.md', eco: 'maven', slug: 'org.apache.logging.log4j-log4j-core', kev });
  assert.match(markdown, /title: "org\.apache\.logging\.log4j:log4j-core"/);
  assert.match(markdown, /- "pkg:maven\/org\.apache\.logging\.log4j\/log4j-core"\n {2}- "log4j-core"/);
  assert.match(markdown, /2 advisories \(1 critical, 1 moderate\)/);
  assert.match(markdown, /\| \[GHSA-7rjr-3q55-vv33\]\(https:\/\/github\.com\/advisories\/GHSA-7rjr-3q55-vv33\) \(withdrawn\) \| MODERATE \| Incomplete fix \\\| pipes \|/);
  assert.match(markdown, /\[GHSA-jfh8-c2jp-5v3q\]\(\.\.\/\.\.\/2021\/12\/GHSA-jfh8-c2jp-5v3q\.md\) \(CVE-2021-44228\) \(known exploited: \[CVE-2021-44228\]\(\.\.\/\.\.\/\.\.\/kev\/2021\/CVE-2021-44228\.md\)\)/);
  assert.match(markdown, /<https:\/\/osv\.dev\/list\?ecosystem=Maven&q=org\.apache\.logging\.log4j%3Alog4j-core>/);
});

test('CodeQL query metadata yields names, IDs, CWE tags, and severity', () => {
  const meta = queryMetadata('/**\n * @name Database query built from user-controlled sources\n * @description Building a database query from user-controlled sources is vulnerable.\n * @kind path-problem\n * @security-severity 8.8\n * @id js/sql-injection\n * @tags security\n *       external/cwe/cwe-089\n *       external/cwe/cwe-090\n */\nimport javascript');
  assert.equal(meta.id, 'js/sql-injection');
  assert.deepEqual(meta.cwes, ['CWE-89', 'CWE-90']);
  assert.equal(meta['security-severity'], '8.8');
});

const qhelp = `<!DOCTYPE qhelp PUBLIC "-//Semmle//qhelp//EN" "qhelp.dtd">
<qhelp>
<overview><p>Building a query from user input with &ldquo;quotes&rdquo; allows injection.</p></overview>
<include src="SqlInjection.inc.qhelp" />
<example><p>Vulnerable:</p><sample src="examples/bad.js" /></example>
<references><li>OWASP: <a href="https://owasp.org/www-community/attacks/SQL_Injection">SQL Injection</a>.</li></references>
</qhelp>`;
const cweXml = `<?xml version="1.0" encoding="UTF-8"?><Weakness_Catalog Name="CWE" Version="5.0" Date="2026-10-28" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<Weaknesses>
<Weakness ID="89" Name="SQL Injection" Abstraction="Base" Structure="Simple" Status="Stable">
<Description>The product builds SQL from user input.</Description>
<Related_Weaknesses><Related_Weakness Nature="ChildOf" CWE_ID="943" View_ID="1000" Ordinal="Primary"/></Related_Weaknesses>
<Alternate_Terms><Alternate_Term><Term>SQLi</Term><Description>Common abbreviation.</Description></Alternate_Term></Alternate_Terms>
<Demonstrative_Examples><Demonstrative_Example Demonstrative_Example_ID="DX-1"><Intro_Text>Query built by concatenation:</Intro_Text><Example_Code Nature="Bad" Language="Java"><xhtml:div>String q = "SELECT " + input;<xhtml:br/>run(q);</xhtml:div></Example_Code></Demonstrative_Example></Demonstrative_Examples>
<Observed_Examples><Observed_Example><Reference>CVE-2021-44228</Reference><Description>Example in KEV.</Description><Link>https://www.cve.org/CVERecord?id=CVE-2021-44228</Link></Observed_Example></Observed_Examples>
<References><Reference External_Reference_ID="REF-1" Section="Chapter 1"/></References>
<Future_Element Kind="new">Rendered generically.</Future_Element>
</Weakness>
<Weakness ID="943" Name="Improper Neutralization of Special Elements in Data Query Logic" Abstraction="Class" Structure="Simple" Status="Incomplete"><Description>Parent.</Description></Weakness>
</Weaknesses>
<Views><View ID="1000" Name="Research Concepts" Type="Graph" Status="Draft"><Objective>All weaknesses.</Objective><Members><Has_Member CWE_ID="943" View_ID="1000"/></Members></View></Views>
<External_References><External_Reference Reference_ID="REF-1"><Author>A. Author</Author><Title>Secure Queries</Title><URL>https://example.com/secure</URL></External_Reference></External_References>
</Weakness_Catalog>`;

test('six new feed types sync together, cross-link, and keep their licenses', async () => {
  const commit = 'a'.repeat(40);
  const catalog = await securityCatalog(['kev', 'ghsa', 'malicious', 'codeql', 'cwe', 'owasp-cheat-sheets', 'owasp-llm-top-10', 'openssf-guides']);
  const kevFeed = json({ title: 'CISA Catalog of Known Exploited Vulnerabilities', catalogVersion: '2026.12.11', dateReleased: '2026-12-11T00:00:00Z', count: 1, vulnerabilities: [{ cveID: 'CVE-2021-44228', vendorProject: 'Apache', product: 'Log4j2', vulnerabilityName: 'Apache Log4j2 Remote Code Execution Vulnerability', dateAdded: '2021-12-10', shortDescription: 'JNDI lookups allow code execution.', requiredAction: 'Apply updates.', dueDate: '2021-12-24' }] });
  const advisory = (id, published, severity, name) => json({ schema_version: '1.4.0', id, modified: published, published, aliases: ['CVE-2021-44228'], summary: `Issue in ${name}`, details: 'Details with iam:PassRole.', affected: [{ package: { ecosystem: 'npm', name }, ranges: [{ type: 'ECOSYSTEM', events: [{ introduced: '0' }, { fixed: '1.0.1' }] }] }], database_specific: { severity, cwe_ids: ['CWE-89'] } });
  const malicious = (id, published) => json({ id, published, modified: published, schema_version: '1.7.4', summary: 'Malicious code in evil-pkg (npm)', details: 'Steals tokens.\u0000\n', affected: [{ package: { ecosystem: 'npm', name: 'evil-pkg' }, ranges: [{ type: 'SEMVER', events: [{ introduced: '0' }] }] }], database_specific: { iocs: { urls: ['https://bad.example/payload.sh'] } } });
  const archive = await zip({
    [`malicious-packages-${commit}/osv/malicious/npm/evil-pkg/MAL-2026-1.json`]: malicious('MAL-2026-1', '2026-12-10T00:00:00Z'),
    [`malicious-packages-${commit}/osv/malicious/npm/old-pkg/MAL-2025-9.json`]: malicious('MAL-2025-9', '2025-01-01T00:00:00Z'),
    [`malicious-packages-${commit}/README.md`]: 'ignored',
  });
  const repositories = {
    'cisagov/kev-data': { LICENSE: Buffer.from(KEV_LICENSE), 'known_exploited_vulnerabilities.json': kevFeed },
    'github/advisory-database': {
      'LICENSE.md': Buffer.from(reference('CC-BY-4.0', 'Attribution 4.0 International')),
      'advisories/github-reviewed/2026/11/GHSA-jfh8-c2jp-5v3q/GHSA-jfh8-c2jp-5v3q.json': advisory('GHSA-jfh8-c2jp-5v3q', '2026-11-20T00:00:00Z', 'CRITICAL', 'left-pad'),
      'advisories/github-reviewed/2019/02/GHSA-7rjr-3q55-vv33/GHSA-7rjr-3q55-vv33.json': advisory('GHSA-7rjr-3q55-vv33', '2019-02-01T00:00:00Z', 'LOW', 'left-pad'),
    },
    'ossf/malicious-packages': { LICENSE: Buffer.from(reference('Apache-2.0')) },
    'github/codeql': {
      LICENSE: Buffer.from(reference('MIT')),
      'javascript/ql/src/Security/CWE-089/SqlInjection.qhelp': Buffer.from(qhelp),
      'javascript/ql/src/Security/CWE-089/SqlInjection.inc.qhelp': Buffer.from('<qhelp><recommendation><p>Use query parameters.</p></recommendation></qhelp>'),
      'javascript/ql/src/Security/CWE-089/examples/bad.js': Buffer.from('db.query("SELECT " + req.query.id);\n'),
      'javascript/ql/src/Security/CWE-089/SqlInjection.ql': Buffer.from('/**\n * @name Database query built from user-controlled sources\n * @description Query from user input.\n * @kind path-problem\n * @id js/sql-injection\n * @tags security\n *       external/cwe/cwe-089\n */\n'),
      'javascript/ql/src/experimental/Security/X.qhelp': Buffer.from('<qhelp/>'),
      'actions/ql/src/Security/CWE-094/CodeInjection.md': Buffer.from('## Overview\n\nAvoid `${{ github.event.comment.body }}` in run steps; it costs $1 and $2 to fix later.\n'),
      'actions/ql/src/Security/CWE-094/CodeInjection.ql': Buffer.from('/**\n * @name Code injection\n * @id actions/code-injection/critical\n * @tags security\n *       external/cwe/cwe-094\n */\n'),
    },
    'CWE-CAPEC/CWE-Content-Development-Repository': { LICENSE: Buffer.from(referenceFrom('CWE-Content-Development-Repository')) },
    'OWASP/CheatSheetSeries': {
      'LICENSE.md': Buffer.from(referenceFrom('OWASP/CheatSheetSeries')),
      'cheatsheets/Nodejs_Security_Cheat_Sheet.md': Buffer.from('# Node.js Security Cheat Sheet\n\nSee [XSS](XSS_Prevention_Cheat_Sheet.md#encoding), [code](../scripts/a.js) and ![diagram](../assets/a.png).\n\nGrant iam:PassRole sparingly. {% include note.html %}\n'),
      'cheatsheets/XSS_Prevention_Cheat_Sheet.md': Buffer.from('# XSS Prevention Cheat Sheet\n\n## Encoding\n\nEncode output.\n'),
    },
    'OWASP/www-project-top-10-for-large-language-model-applications': {
      'LICENSE.md': await readFile('test/fixtures/owasp-llm-top-10-LICENSE.md'),
      '2_0_vulns/LLM01_PromptInjection.md': Buffer.from('## LLM01:2025 Prompt Injection\n\nUntrusted input changes model behavior.\n'),
      '2_0_vulns/_template.md': Buffer.from('# Template\n'),
    },
    'ossf/wg-best-practices-os-developers': {
      'LICENSES/CC-BY-4.0.txt': Buffer.from(reference('CC-BY-4.0', 'Attribution 4.0 International')),
      'docs/Concise-Guide-for-Evaluating-Open-Source-Software.md': Buffer.from('# Evaluating Open Source Software\n\nCheck maintenance and security practices.\n'),
      'docs/index.md': Buffer.from('# Site index\n'),
    },
  };
  const urls = {
    [`https://codeload.github.com/ossf/malicious-packages/zip/${commit}`]: archive,
    'https://cwe.mitre.org/robots.txt': 'User-agent: *\nDisallow: /data/content/\n',
    'https://cwe.mitre.org/data/xml/cwec_latest.xml.zip': await zip({ 'cwec_v5.0.xml': cweXml }),
  };
  const result = await syncCatalog(catalog, { ...fakeGithub(repositories, commit, { urls }), now: new Date('2026-12-12T00:00:00Z'), apply: true });
  for (const path of ['ghsa/packages/npm/left-pad.md', 'ghsa/2026/11/GHSA-jfh8-c2jp-5v3q.md', 'malicious/npm/MAL-2026-1.md', 'codeql/javascript/sql-injection.md', 'codeql/actions/code-injection-critical.md', 'cwe/weaknesses/CWE-89.md', 'cwe/views/CWE-1000.md', 'cwe/overview.md', 'owasp-cheat-sheets/Nodejs_Security_Cheat_Sheet.md', 'owasp-llm-top-10/LLM01_PromptInjection.md', 'openssf-guides/Concise-Guide-for-Evaluating-Open-Source-Software.md']) assert.ok(result.added.includes(path), path);
  for (const absent of ['malicious/npm/MAL-2025-9.md', 'ghsa/2019/02/GHSA-7rjr-3q55-vv33.md', 'owasp-llm-top-10/_template.md', 'openssf-guides/index.md']) assert.ok(!result.added.includes(absent), absent);
  assert.ok(!result.added.some((p) => p.includes('experimental')));
  const read = (path) => readFile(resolve(catalog.dir, 'content', path), 'utf8');

  const pkg = await read('ghsa/packages/npm/left-pad.md');
  assert.match(pkg, /title: "left-pad"/);
  assert.match(pkg, /2 advisories \(1 critical, 1 low\)/);
  assert.match(pkg, /\[GHSA-jfh8-c2jp-5v3q\]\(\.\.\/\.\.\/2026\/11\/GHSA-jfh8-c2jp-5v3q\.md\)/);
  assert.match(pkg, /\[GHSA-7rjr-3q55-vv33\]\(https:\/\/github\.com\/advisories\/GHSA-7rjr-3q55-vv33\)/);
  assert.match(await read('ghsa/2026/11/GHSA-jfh8-c2jp-5v3q.md'), /iam\\:PassRole/);

  const mal = await read('malicious/npm/MAL-2026-1.md');
  assert.match(mal, /Steals tokens\.\uFFFD/);
  assert.match(mal, /title: "Malicious package: evil-pkg \(npm\)"/);
  assert.match(mal, /- "evil-pkg"\n {2}- "npm\/evil-pkg"\n {2}- "pkg:npm\/evil-pkg"/);
  assert.match(mal, /- urls: `https:\/\/bad\.example\/payload\.sh`/);
  assert.doesNotMatch(mal, /<https:\/\/bad\.example/);

  const query = await read('codeql/javascript/sql-injection.md');
  assert.match(query, /aliases:\n {2}- "js\/sql-injection"\n {2}- "CWE-89"/);
  assert.match(query, /## Overview\n\nBuilding a query from user input with “quotes” allows injection\.\n\n## Recommendation\n\nUse query parameters\.\n\n## Example\n\nVulnerable:\n\n```javascript\ndb\.query\("SELECT " \+ req\.query\.id\);\n```/);
  assert.match(query, /- OWASP: \[SQL Injection\]\(https:\/\/owasp\.org\/www-community\/attacks\/SQL_Injection\)\./);
  assert.match(await read('codeql/actions/code-injection-critical.md'), /costs \\\$1 and \\\$2/);

  const cwe = await read('cwe/weaknesses/CWE-89.md');
  assert.match(cwe, /aliases:\n {2}- "CWE-89"\n {2}- "SQLi"/);
  assert.match(cwe, /- ChildOf \[CWE-943\]\(CWE-943\.md\) \(View ID 1000, Ordinal Primary\)/);
  assert.match(cwe, /\*Bad code \(Java\):\*\n\n```java\nString q = "SELECT " \+ input;\nrun\(q\);\n```/);
  assert.match(cwe, /- \[CVE-2021-44228\]\(\.\.\/\.\.\/kev\/2021\/CVE-2021-44228\.md\): Example in KEV\./);
  assert.match(cwe, /- A\. Author\. Secure Queries <https:\/\/example\.com\/secure> Section: Chapter 1\. \[REF-1\]/);
  assert.match(cwe, /## Future Element\n\nKind: new\n\nRendered generically\./);
  assert.match(cwe, /© 2006–2026, The MITRE Corporation\./);
  assert.match(await read('cwe/views/CWE-1000.md'), /- \[CWE-943\]\(\.\.\/weaknesses\/CWE-943\.md\)/);

  const sheet = await read('owasp-cheat-sheets/Nodejs_Security_Cheat_Sheet.md');
  assert.match(sheet, /\[XSS\]\(XSS_Prevention_Cheat_Sheet\.md#encoding\)/);
  assert.match(sheet, /\(https:\/\/github\.com\/OWASP\/CheatSheetSeries\/blob\/a{40}\/scripts\/a\.js\)/);
  assert.match(sheet, /iam\\:PassRole/);
  assert.doesNotMatch(sheet, /a\.png|\{%/);
  assert.match(await read('owasp-llm-top-10/LLM01_PromptInjection.md'), /^---\ntitle: "LLM01:2025 Prompt Injection"\n---\n\n## LLM01:2025 Prompt Injection/);
  assert.doesNotMatch(sheet, /^---\ntitle:/);

  await validateCatalog(catalog);
  const assessment = JSON.parse(await readFile(resolve(catalog.dir, 'LICENSES/assessment.json'), 'utf8'));
  assert.deepEqual(Object.fromEntries(assessment.evidence.map((e) => [e.feed, e.spdx])), { kev: 'CC0-1.0', ghsa: 'CC-BY-4.0', malicious: 'Apache-2.0', codeql: 'MIT', cwe: 'LicenseRef-MITRE-CWE-Terms-of-Use', 'owasp-cheat-sheets': 'CC-BY-SA-4.0', 'owasp-llm-top-10': 'CC-BY-SA-4.0', 'openssf-guides': 'CC-BY-4.0' });
  assert.match(await readFile(resolve(catalog.dir, 'LICENSES/CWE-Terms-of-Use.txt'), 'utf8'), /reproduce MITRE.s copyright designation and this license/);
});

test('a changed CWE terms file stops synchronization', async () => {
  const catalog = await securityCatalog(['cwe']);
  const repositories = { 'CWE-CAPEC/CWE-Content-Development-Repository': { LICENSE: Buffer.from(referenceFrom('CWE-Content-Development-Repository').replace('commercial purposes. Any copy', 'non-commercial purposes only. Any copy')) } };
  await assert.rejects(syncCatalog(catalog, fakeGithub(repositories)), /license text differs from the standard terms/);
});
