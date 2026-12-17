---
id: "ghsa-package-npm-xmldom"
title: "xmldom"
aliases:
  - "npm/xmldom"
  - "xmldom (npm)"
  - "pkg:npm/xmldom"
ghsaPackage:
  ecosystem: "npm"
  name: "xmldom"
  advisories: 18
  high: 12
  moderate: 4
  critical: 2
  latest: "2026-09-08"
---

# xmldom

Security advisories reviewed by GitHub for the npm package xmldom: 18 advisories (2 critical, 12 high, 4 moderate), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=xmldom>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c7q8-3ch8-vqpv](https://github.com/advisories/GHSA-c7q8-3ch8-vqpv) (CVE-2026-83616) | HIGH | xmldom: Processing Instruction Target Injection Bypasses requireWellFormed | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-27p8-2357-5qqv](https://github.com/advisories/GHSA-27p8-2357-5qqv) (CVE-2026-83608) | HIGH | xmldom: DocType \`name\` Injection Bypasses requireWellFormed | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-6h8r-xr42-gp59](https://github.com/advisories/GHSA-6h8r-xr42-gp59) (CVE-2026-83611) | MODERATE | xmldom: Parser silently accepts a not-well-formed end tag whose name is followed by a line break and trailing content | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-8344-3jmq-59r6](https://github.com/advisories/GHSA-8344-3jmq-59r6) (CVE-2026-83613) | HIGH | xmldom: Quadratic-time attribute deduplication | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-965w-775f-mr7g](https://github.com/advisories/GHSA-965w-775f-mr7g) (CVE-2026-83615) | HIGH | xmldom: Quadratic-memory consumption | introduced 0.1.5, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-93r5-fhx6-vmg9](https://github.com/advisories/GHSA-93r5-fhx6-vmg9) (CVE-2026-83614) | HIGH | xmldom: Quadratic-time parsing via the malformed-input recovery path — \`parseElementStartPart\` re-scan and \`normalize()\` adjacent-text merge | introduced 0.3.0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-w2rr-34g9-rvrj](https://github.com/advisories/GHSA-w2rr-34g9-rvrj) (CVE-2026-83607) | HIGH | xmldom: Element name injection via createElement() bypasses requireWellFormed | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-4w3w-2rp5-g8jm](https://github.com/advisories/GHSA-4w3w-2rp5-g8jm) (CVE-2026-83605) | HIGH | xmldom: Attribute name injection via setAttribute() bypasses requireWellFormed | introduced 0, last_affected 0.6.0 |  | 2026-09-08 |
| [GHSA-6gmq-8vp8-gcm6](https://github.com/advisories/GHSA-6gmq-8vp8-gcm6) (CVE-2026-83610) | MODERATE | xmldom: XML fragment injection via invalid EntityReference.nodeName during requireWellFormed serialization | introduced 0, last_affected 0.6.0 |  | 2026-09-02 |
| [GHSA-2v35-w6hq-6mfw](https://github.com/advisories/GHSA-2v35-w6hq-6mfw) (CVE-2026-41673) | HIGH | xmldom: Uncontrolled recursion in XML serialization leads to DoS | introduced 0, last_affected 0.6.0 |  | 2026-04-22 |
| [GHSA-f6ww-3ggp-fr8h](https://github.com/advisories/GHSA-f6ww-3ggp-fr8h) (CVE-2026-41674) | HIGH | xmldom has XML injection through unvalidated DocumentType serialization | introduced 0, last_affected 0.6.0 |  | 2026-04-22 |
| [GHSA-x6wf-f3px-wcqx](https://github.com/advisories/GHSA-x6wf-f3px-wcqx) (CVE-2026-41675) | HIGH | xmldom has XML node injection through unvalidated processing instruction serialization | introduced 0, last_affected 0.6.0 |  | 2026-04-22 |
| [GHSA-j759-j44w-7fr8](https://github.com/advisories/GHSA-j759-j44w-7fr8) (CVE-2026-41672) | HIGH | xmldom has XML node injection through unvalidated comment serialization | introduced 0, last_affected 0.6.0 |  | 2026-04-22 |
| [GHSA-wh4c-j3r5-mjhp](https://github.com/advisories/GHSA-wh4c-j3r5-mjhp) (CVE-2026-34601) | HIGH | xmldom: XML injection via unsafe CDATA serialization allows attacker-controlled markup insertion | introduced 0, last_affected 0.6.0 |  | 2026-04-01 |
| [GHSA-crh6-fp67-6883](https://github.com/advisories/GHSA-crh6-fp67-6883) (CVE-2022-39353) | CRITICAL | xmldom allows multiple root nodes in a DOM | introduced 0, last_affected 0.6.0 |  | 2022-11-01 |
| [GHSA-9pgh-qqpf-7wqj](https://github.com/advisories/GHSA-9pgh-qqpf-7wqj) (CVE-2022-37616) (withdrawn) | CRITICAL | Withdrawn: Improperly Controlled Modification of Object Prototype Attributes ('Prototype Pollution') in @xmldom/xmldom and xmldom | introduced 0, last_affected 0.6.0 |  | 2022-10-11 |
| [GHSA-5fg8-2547-mr8q](https://github.com/advisories/GHSA-5fg8-2547-mr8q) (CVE-2021-32796) | MODERATE | Misinterpretation of malicious XML input | introduced 0, last_affected 0.6.0 |  | 2021-08-03 |
| [GHSA-h6q6-9hqw-rwfv](https://github.com/advisories/GHSA-h6q6-9hqw-rwfv) (CVE-2021-21366) | MODERATE | Misinterpretation of malicious XML input | introduced 0, fixed 0.5.0 | 0.5.0 | 2021-03-12 |
