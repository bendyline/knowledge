// Source-specific rights terms for the computer security catalog.
//
// legalCodeStart marks where a recognized standard license begins in the
// upstream file; any text before it is a source statement pinned by SHA-256.
// Without legalCodeStart, the whole file is the pinned statement and the
// standard text comes from the policy references (for licenses declared by
// name, as CAP's terms page does). Changed terms stop synchronization.
const NO_STATEMENT = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

export const KEV_TERMS = {
  path: 'LICENSE',
  legalCodeStart: 'Creative Commons Legal Code',
  spdx: 'CC0-1.0',
  statementSha256: '96e6dd62e6afd99dba6ff4cfbe5f1ee65b1aa1f7d88c90957637f01997f3abd0',
  statement: 'The KEV database is distributed under the Creative Commons 0 1.0 License. You may use this data in any legal manner but note that information provided at any 3rd party links included in the KEV database are bound by the policies and licenses of those 3rd party websites. Use of the information does not authorize you to use the CISA Logo or DHS Seal, nor should such use be interpreted as an endorsement by CISA or DHS.',
  assessment: 'CISA prefaces the unmodified CC0 1.0 legal code with a statement that adds no restriction on the data itself. Third-party pages linked from the data keep their own terms and are linked, not copied. The logo, seal, and endorsement sentence matches CC0 section 4(a), which waives no trademark rights; the catalog uses neither mark and states that CISA and DHS do not endorse it.',
};
const standard = (path, spdx, legalCodeStart) => ({ path, spdx, legalCodeStart, statementSha256: NO_STATEMENT, statement: '', assessment: `The upstream file is the unmodified ${spdx} license text.` });

// Each feed type names its accepted upstream repositories and their rights
// terms. Adding a source means adding a feed type or repository here, a schema,
// a renderer, and tests.
export const SECURITY_FEEDS = {
  'cisa-kev': { renderer: 'cisa-kev@1', repositories: { 'cisagov/kev-data': KEV_TERMS } },
  'cisa-vulnrichment': { renderer: 'cisa-vulnrichment@1', repositories: { 'cisagov/vulnrichment': standard('LICENSE', 'CC0-1.0', 'Creative Commons Legal Code') } },
  'github-advisories': { renderer: 'github-advisories@2', repositories: { 'github/advisory-database': standard('LICENSE.md', 'CC-BY-4.0', 'Attribution 4.0 International') } },
  'misp-galaxy': {
    renderer: 'misp-galaxy@1',
    repositories: {
      'MISP/misp-galaxy': {
        path: 'LICENSE.md', spdx: 'CC0-1.0',
        statementSha256: '0be58f55c1ba6b79f86e82401aa00f7394ddd75f846342149013edcf9a3f69fa',
        assessment: 'MISP dual-licenses the galaxy JSON files under CC0 1.0 Universal (named and linked) or the BSD 2-Clause license (full text). The catalog uses the CC0 option. The complete upstream file is pinned by hash and kept; the standard CC0 text is supplied from the policy references.',
      },
    },
  },
  'endoflife-date': { renderer: 'endoflife-date@2', repositories: { 'endoflife-date/endoflife.date': standard('LICENSE', 'MIT', '') } },
  'codeql-query-help': { renderer: 'codeql-query-help@1', repositories: { 'github/codeql': standard('LICENSE', 'MIT', '') } },
  'github-markdown': {
    renderer: 'github-markdown@2',
    repositories: {
      // A Markdown rendering of CC BY-SA 4.0, recorded as a reviewed variant in the policy references.
      'OWASP/CheatSheetSeries': standard('LICENSE.md', 'CC-BY-SA-4.0', ''),
      // The working group's documentation license; its software is Apache-2.0.
      'ossf/wg-best-practices-os-developers': standard('LICENSES/CC-BY-4.0.txt', 'CC-BY-4.0', 'Attribution 4.0 International'),
      'OWASP/www-project-top-10-for-large-language-model-applications': {
        path: 'LICENSE.md', spdx: 'CC-BY-SA-4.0',
        statementSha256: 'f9d5222c36c096ec0222ba65bbdde11891d47e20a3721e7f152d70c184fc3ba0',
        assessment: 'The upstream LICENSE.md states that the work is licensed under CC BY-SA 4.0 and summarizes its terms with a link to the legal code; it adds no restrictions. The complete file is pinned by hash and kept; the standard CC BY-SA 4.0 text is supplied from the policy references.',
      },
    },
  },
  'ossf-malicious-packages': { renderer: 'ossf-malicious-packages@1', repositories: { 'ossf/malicious-packages': standard('LICENSE', 'Apache-2.0', '') } },
  // CWE data is downloaded from cwe.mitre.org; MITRE's official repository supplies the terms.
  'mitre-cwe': { renderer: 'mitre-cwe@1', repositories: { 'CWE-CAPEC/CWE-Content-Development-Repository': standard('LICENSE', 'LicenseRef-MITRE-CWE-Terms-of-Use', '') } },
};
export function feedPolicy(feed) {
  const known = SECURITY_FEEDS[feed.type];
  const terms = known?.repositories[feed.repository];
  if (!terms) throw new Error(`${feed.path}: unsupported security feed ${feed.type} from ${feed.repository}`);
  return { terms, renderer: known.renderer };
}
export const SECURITY_NORMALIZER = `security-feeds@3(${Object.entries(SECURITY_FEEDS).map(([type, f]) => `${type}=${f.renderer}`).join(',')})`;
