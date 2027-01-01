---
id: "ghsa-package-maven-tools.jackson.core-jackson-core"
title: "tools.jackson.core:jackson-core"
aliases:
  - "Maven/tools.jackson.core:jackson-core"
  - "tools.jackson.core:jackson-core (Maven)"
  - "pkg:maven/tools.jackson.core/jackson-core"
  - "jackson-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "tools.jackson.core:jackson-core"
  advisories: 12
  high: 8
  moderate: 4
  latest: "2026-10-01"
---

# tools.jackson.core\:jackson-core

Security advisories reviewed by GitHub for the Maven package tools.jackson.core\:jackson-core: 12 advisories (8 high, 4 moderate), most recently published 2026-10-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=tools.jackson.core%3Ajackson-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7hhh-6rmp-j9qf](https://github.com/advisories/GHSA-7hhh-6rmp-j9qf) (CVE-2026-89425) | HIGH | jackson-core: UTF8DataInputJsonParser.\_reportInvalidToken() missing maxErrorTokenLength limit -\> unbounded StringBuilder growth (DoS) | introduced 3.0.0, fixed 3.1.7 | 3.1.7 | 2026-10-01 |
| [GHSA-7hhh-6rmp-j9qf](https://github.com/advisories/GHSA-7hhh-6rmp-j9qf) (CVE-2026-89425) | HIGH | jackson-core: UTF8DataInputJsonParser.\_reportInvalidToken() missing maxErrorTokenLength limit -\> unbounded StringBuilder growth (DoS) | introduced 3.2.0, fixed 3.2.3 | 3.2.3 | 2026-10-01 |
| [GHSA-p6pp-m3f8-5c89](https://github.com/advisories/GHSA-p6pp-m3f8-5c89) (CVE-2026-89407) | HIGH | jackson-core: ReDoS: quadratic backtracking in NumberInput.PATTERN_FLOAT via looksLikeValidNumber() | introduced 3.0.0, fixed 3.1.7 | 3.1.7 | 2026-10-01 |
| [GHSA-p6pp-m3f8-5c89](https://github.com/advisories/GHSA-p6pp-m3f8-5c89) (CVE-2026-89407) | HIGH | jackson-core: ReDoS: quadratic backtracking in NumberInput.PATTERN_FLOAT via looksLikeValidNumber() | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2026-10-01 |
| [GHSA-642r-3gj9-2pj5](https://github.com/advisories/GHSA-642r-3gj9-2pj5) (withdrawn) | HIGH | Duplicate Advisory: jackson-core: Async parser maxNumberLength bypass via chunked digit accumulation (incomplete fix for GHSA-72hv-8253-57qq) | introduced 3.0.0 |  | 2026-08-04 |
| [GHSA-6qm2-mcq7-53qp](https://github.com/advisories/GHSA-6qm2-mcq7-53qp) (withdrawn) | MODERATE | Duplicate Advisory: jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 3.0.0, fixed 3.1.0 | 3.1.0 | 2026-08-04 |
| [GHSA-6qm2-mcq7-53qp](https://github.com/advisories/GHSA-6qm2-mcq7-53qp) (withdrawn) | MODERATE | Duplicate Advisory: jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 2.19.0, fixed 2.21.1 | 2.21.1 | 2026-08-04 |
| [GHSA-6qm2-mcq7-53qp](https://github.com/advisories/GHSA-6qm2-mcq7-53qp) (withdrawn) | MODERATE | Duplicate Advisory: jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 2.15.0, fixed 2.18.6 | 2.18.6 | 2026-08-04 |
| [GHSA-r7wm-3cxj-wff9](https://github.com/advisories/GHSA-r7wm-3cxj-wff9) (CVE-2026-68494) | HIGH | jackson-core: Async parser maxNumberLength bypass via chunked digit accumulation (incomplete fix for GHSA-72hv-8253-57qq) | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-07-21 |
| [GHSA-2m67-wjpj-xhg9](https://github.com/advisories/GHSA-2m67-wjpj-xhg9) | HIGH | Jackson Core: Document length constraint bypass in blocking, async, and DataInput parsers | introduced 3.0.0, fixed 3.1.1 | 3.1.1 | 2026-04-04 |
| [GHSA-6v53-7c9g-w56r](https://github.com/advisories/GHSA-6v53-7c9g-w56r) (CVE-2026-29062) | HIGH | jackson-core has Nesting Depth Constraint Bypass in \`UTF8DataInputJsonParser\` potentially allowing Resource Exhaustion | introduced 3.0.0, fixed 3.1.0 | 3.1.0 | 2026-03-04 |
| [GHSA-72hv-8253-57qq](https://github.com/advisories/GHSA-72hv-8253-57qq) (CVE-2026-18401) | MODERATE | jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 3.0.0, fixed 3.1.0 | 3.1.0 | 2026-02-28 |
