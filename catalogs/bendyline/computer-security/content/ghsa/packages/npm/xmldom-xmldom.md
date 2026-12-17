---
id: "ghsa-package-npm-xmldom-xmldom"
title: "@xmldom/xmldom"
aliases:
  - "npm/@xmldom/xmldom"
  - "@xmldom/xmldom (npm)"
  - "pkg:npm/@xmldom/xmldom"
ghsaPackage:
  ecosystem: "npm"
  name: "@xmldom/xmldom"
  advisories: 41
  high: 30
  moderate: 5
  critical: 6
  latest: "2026-09-08"
---

# @xmldom/xmldom

Security advisories reviewed by GitHub for the npm package @xmldom/xmldom: 41 advisories (6 critical, 30 high, 5 moderate), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40xmldom%2Fxmldom>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c7q8-3ch8-vqpv](https://github.com/advisories/GHSA-c7q8-3ch8-vqpv) (CVE-2026-83616) | HIGH | xmldom: Processing Instruction Target Injection Bypasses requireWellFormed | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-c7q8-3ch8-vqpv](https://github.com/advisories/GHSA-c7q8-3ch8-vqpv) (CVE-2026-83616) | HIGH | xmldom: Processing Instruction Target Injection Bypasses requireWellFormed | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-jxjr-3g7g-3944](https://github.com/advisories/GHSA-jxjr-3g7g-3944) (CVE-2026-83617) | HIGH | xmldom: requireWellFormed element/attribute name validation is bypassable via an embedded line terminator | introduced 0.9.11, fixed 0.9.12; versions 0.9.11 | 0.9.12 | 2026-09-08 |
| [GHSA-27p8-2357-5qqv](https://github.com/advisories/GHSA-27p8-2357-5qqv) (CVE-2026-83608) | HIGH | xmldom: DocType \`name\` Injection Bypasses requireWellFormed | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-27p8-2357-5qqv](https://github.com/advisories/GHSA-27p8-2357-5qqv) (CVE-2026-83608) | HIGH | xmldom: DocType \`name\` Injection Bypasses requireWellFormed | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-3px3-54cx-rmw9](https://github.com/advisories/GHSA-3px3-54cx-rmw9) (CVE-2026-83609) | HIGH | xmldom: Creation-time XML Name/QName validation is bypassable via an embedded line terminator, allowing injection on the default serialization path | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-vr34-hp96-76pp](https://github.com/advisories/GHSA-vr34-hp96-76pp) (CVE-2026-83618) | HIGH | xmldom: requireWellFormed DocType publicId/systemId validation is bypassable via an embedded line terminator | introduced 0.9.10, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-6h8r-xr42-gp59](https://github.com/advisories/GHSA-6h8r-xr42-gp59) (CVE-2026-83611) | MODERATE | xmldom: Parser silently accepts a not-well-formed end tag whose name is followed by a line break and trailing content | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-6h8r-xr42-gp59](https://github.com/advisories/GHSA-6h8r-xr42-gp59) (CVE-2026-83611) | MODERATE | xmldom: Parser silently accepts a not-well-formed end tag whose name is followed by a line break and trailing content | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-8344-3jmq-59r6](https://github.com/advisories/GHSA-8344-3jmq-59r6) (CVE-2026-83613) | HIGH | xmldom: Quadratic-time attribute deduplication | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-8344-3jmq-59r6](https://github.com/advisories/GHSA-8344-3jmq-59r6) (CVE-2026-83613) | HIGH | xmldom: Quadratic-time attribute deduplication | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-x4fp-j954-r2f4](https://github.com/advisories/GHSA-x4fp-j954-r2f4) (CVE-2026-83619) | HIGH | xmldom: End-tag Whitespace-Trim Regex ReDoS — quadratic backtracking in the 0.8.x end-tag parser | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-965w-775f-mr7g](https://github.com/advisories/GHSA-965w-775f-mr7g) (CVE-2026-83615) | HIGH | xmldom: Quadratic-memory consumption | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-965w-775f-mr7g](https://github.com/advisories/GHSA-965w-775f-mr7g) (CVE-2026-83615) | HIGH | xmldom: Quadratic-memory consumption | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-93r5-fhx6-vmg9](https://github.com/advisories/GHSA-93r5-fhx6-vmg9) (CVE-2026-83614) | HIGH | xmldom: Quadratic-time parsing via the malformed-input recovery path — \`parseElementStartPart\` re-scan and \`normalize()\` adjacent-text merge | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-08 |
| [GHSA-93r5-fhx6-vmg9](https://github.com/advisories/GHSA-93r5-fhx6-vmg9) (CVE-2026-83614) | HIGH | xmldom: Quadratic-time parsing via the malformed-input recovery path — \`parseElementStartPart\` re-scan and \`normalize()\` adjacent-text merge | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-6mj3-qw4j-hgrw](https://github.com/advisories/GHSA-6mj3-qw4j-hgrw) (CVE-2026-83612) | HIGH | xmldom: HTML raw-text closing-tag case mismatch causes output amplification | introduced 0.9.0-beta.1, fixed 0.9.12 | 0.9.12 | 2026-09-08 |
| [GHSA-g53g-w8rj-fmg7](https://github.com/advisories/GHSA-g53g-w8rj-fmg7) (CVE-2026-83606) | HIGH | xmldom PI grammar regex ReDoS: quadratic backtracking on unterminated processing instructions | introduced 0.9.0-beta.9, fixed 0.9.11 | 0.9.11 | 2026-09-08 |
| [GHSA-w2rr-34g9-rvrj](https://github.com/advisories/GHSA-w2rr-34g9-rvrj) (CVE-2026-83607) | HIGH | xmldom: Element name injection via createElement() bypasses requireWellFormed | introduced 0.9.0, fixed 0.9.11 | 0.9.11 | 2026-09-08 |
| [GHSA-w2rr-34g9-rvrj](https://github.com/advisories/GHSA-w2rr-34g9-rvrj) (CVE-2026-83607) | HIGH | xmldom: Element name injection via createElement() bypasses requireWellFormed | introduced 0.7.0, fixed 0.8.14 | 0.8.14 | 2026-09-08 |
| [GHSA-4w3w-2rp5-g8jm](https://github.com/advisories/GHSA-4w3w-2rp5-g8jm) (CVE-2026-83605) | HIGH | xmldom: Attribute name injection via setAttribute() bypasses requireWellFormed | introduced 0.9.0, fixed 0.9.11 | 0.9.11 | 2026-09-08 |
| [GHSA-4w3w-2rp5-g8jm](https://github.com/advisories/GHSA-4w3w-2rp5-g8jm) (CVE-2026-83605) | HIGH | xmldom: Attribute name injection via setAttribute() bypasses requireWellFormed | introduced 0.7.0, fixed 0.8.14 | 0.8.14 | 2026-09-08 |
| [GHSA-6gmq-8vp8-gcm6](https://github.com/advisories/GHSA-6gmq-8vp8-gcm6) (CVE-2026-83610) | MODERATE | xmldom: XML fragment injection via invalid EntityReference.nodeName during requireWellFormed serialization | introduced 0.7.0, fixed 0.8.15 | 0.8.15 | 2026-09-02 |
| [GHSA-6gmq-8vp8-gcm6](https://github.com/advisories/GHSA-6gmq-8vp8-gcm6) (CVE-2026-83610) | MODERATE | xmldom: XML fragment injection via invalid EntityReference.nodeName during requireWellFormed serialization | introduced 0.9.0, fixed 0.9.12 | 0.9.12 | 2026-09-02 |
| [GHSA-2v35-w6hq-6mfw](https://github.com/advisories/GHSA-2v35-w6hq-6mfw) (CVE-2026-41673) | HIGH | xmldom: Uncontrolled recursion in XML serialization leads to DoS | introduced 0, fixed 0.8.13 | 0.8.13 | 2026-04-22 |
| [GHSA-2v35-w6hq-6mfw](https://github.com/advisories/GHSA-2v35-w6hq-6mfw) (CVE-2026-41673) | HIGH | xmldom: Uncontrolled recursion in XML serialization leads to DoS | introduced 0.9.0, fixed 0.9.10 | 0.9.10 | 2026-04-22 |
| [GHSA-f6ww-3ggp-fr8h](https://github.com/advisories/GHSA-f6ww-3ggp-fr8h) (CVE-2026-41674) | HIGH | xmldom has XML injection through unvalidated DocumentType serialization | introduced 0, fixed 0.8.13 | 0.8.13 | 2026-04-22 |
| [GHSA-f6ww-3ggp-fr8h](https://github.com/advisories/GHSA-f6ww-3ggp-fr8h) (CVE-2026-41674) | HIGH | xmldom has XML injection through unvalidated DocumentType serialization | introduced 0.9.0, fixed 0.9.10 | 0.9.10 | 2026-04-22 |
| [GHSA-x6wf-f3px-wcqx](https://github.com/advisories/GHSA-x6wf-f3px-wcqx) (CVE-2026-41675) | HIGH | xmldom has XML node injection through unvalidated processing instruction serialization | introduced 0, fixed 0.8.13 | 0.8.13 | 2026-04-22 |
| [GHSA-x6wf-f3px-wcqx](https://github.com/advisories/GHSA-x6wf-f3px-wcqx) (CVE-2026-41675) | HIGH | xmldom has XML node injection through unvalidated processing instruction serialization | introduced 0.9.0, fixed 0.9.10 | 0.9.10 | 2026-04-22 |
| [GHSA-j759-j44w-7fr8](https://github.com/advisories/GHSA-j759-j44w-7fr8) (CVE-2026-41672) | HIGH | xmldom has XML node injection through unvalidated comment serialization | introduced 0, fixed 0.8.13 | 0.8.13 | 2026-04-22 |
| [GHSA-j759-j44w-7fr8](https://github.com/advisories/GHSA-j759-j44w-7fr8) (CVE-2026-41672) | HIGH | xmldom has XML node injection through unvalidated comment serialization | introduced 0.9.0, fixed 0.9.10 | 0.9.10 | 2026-04-22 |
| [GHSA-wh4c-j3r5-mjhp](https://github.com/advisories/GHSA-wh4c-j3r5-mjhp) (CVE-2026-34601) | HIGH | xmldom: XML injection via unsafe CDATA serialization allows attacker-controlled markup insertion | introduced 0, fixed 0.8.12 | 0.8.12 | 2026-04-01 |
| [GHSA-wh4c-j3r5-mjhp](https://github.com/advisories/GHSA-wh4c-j3r5-mjhp) (CVE-2026-34601) | HIGH | xmldom: XML injection via unsafe CDATA serialization allows attacker-controlled markup insertion | introduced 0.9.0, fixed 0.9.9 | 0.9.9 | 2026-04-01 |
| [GHSA-crh6-fp67-6883](https://github.com/advisories/GHSA-crh6-fp67-6883) (CVE-2022-39353) | CRITICAL | xmldom allows multiple root nodes in a DOM | introduced 0, fixed 0.7.7 | 0.7.7 | 2022-11-01 |
| [GHSA-crh6-fp67-6883](https://github.com/advisories/GHSA-crh6-fp67-6883) (CVE-2022-39353) | CRITICAL | xmldom allows multiple root nodes in a DOM | introduced 0.8.0, fixed 0.8.4 | 0.8.4 | 2022-11-01 |
| [GHSA-crh6-fp67-6883](https://github.com/advisories/GHSA-crh6-fp67-6883) (CVE-2022-39353) | CRITICAL | xmldom allows multiple root nodes in a DOM | introduced 0.9.0-beta.1, fixed 0.9.0-beta.4 | 0.9.0-beta.4 | 2022-11-01 |
| [GHSA-9pgh-qqpf-7wqj](https://github.com/advisories/GHSA-9pgh-qqpf-7wqj) (CVE-2022-37616) (withdrawn) | CRITICAL | Withdrawn: Improperly Controlled Modification of Object Prototype Attributes ('Prototype Pollution') in @xmldom/xmldom and xmldom | introduced 0.8.0, fixed 0.8.3 | 0.8.3 | 2022-10-11 |
| [GHSA-9pgh-qqpf-7wqj](https://github.com/advisories/GHSA-9pgh-qqpf-7wqj) (CVE-2022-37616) (withdrawn) | CRITICAL | Withdrawn: Improperly Controlled Modification of Object Prototype Attributes ('Prototype Pollution') in @xmldom/xmldom and xmldom | introduced 0.9.0-beta.1, fixed 0.9.0-beta.2; versions 0.9.0-beta.1 | 0.9.0-beta.2 | 2022-10-11 |
| [GHSA-9pgh-qqpf-7wqj](https://github.com/advisories/GHSA-9pgh-qqpf-7wqj) (CVE-2022-37616) (withdrawn) | CRITICAL | Withdrawn: Improperly Controlled Modification of Object Prototype Attributes ('Prototype Pollution') in @xmldom/xmldom and xmldom | introduced 0, fixed 0.7.6 | 0.7.6 | 2022-10-11 |
| [GHSA-5fg8-2547-mr8q](https://github.com/advisories/GHSA-5fg8-2547-mr8q) (CVE-2021-32796) | MODERATE | Misinterpretation of malicious XML input | introduced 0, fixed 0.7.0 | 0.7.0 | 2021-08-03 |
