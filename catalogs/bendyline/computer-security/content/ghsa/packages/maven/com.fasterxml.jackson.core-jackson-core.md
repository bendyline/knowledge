---
id: "ghsa-package-maven-com.fasterxml.jackson.core-jackson-core"
title: "com.fasterxml.jackson.core:jackson-core"
aliases:
  - "Maven/com.fasterxml.jackson.core:jackson-core"
  - "com.fasterxml.jackson.core:jackson-core (Maven)"
  - "pkg:maven/com.fasterxml.jackson.core/jackson-core"
  - "jackson-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "com.fasterxml.jackson.core:jackson-core"
  advisories: 12
  high: 9
  moderate: 3
  latest: "2026-10-01"
---

# com.fasterxml.jackson.core\:jackson-core

Security advisories reviewed by GitHub for the Maven package com.fasterxml.jackson.core\:jackson-core: 12 advisories (9 high, 3 moderate), most recently published 2026-10-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=com.fasterxml.jackson.core%3Ajackson-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7hhh-6rmp-j9qf](https://github.com/advisories/GHSA-7hhh-6rmp-j9qf) (CVE-2026-89425) | HIGH | jackson-core: UTF8DataInputJsonParser.\_reportInvalidToken() missing maxErrorTokenLength limit -\> unbounded StringBuilder growth (DoS) | introduced 2.19.0, fixed 2.21.7 | 2.21.7 | 2026-10-01 |
| [GHSA-7hhh-6rmp-j9qf](https://github.com/advisories/GHSA-7hhh-6rmp-j9qf) (CVE-2026-89425) | HIGH | jackson-core: UTF8DataInputJsonParser.\_reportInvalidToken() missing maxErrorTokenLength limit -\> unbounded StringBuilder growth (DoS) | introduced 2.22.0, fixed 2.22.3 | 2.22.3 | 2026-10-01 |
| [GHSA-7hhh-6rmp-j9qf](https://github.com/advisories/GHSA-7hhh-6rmp-j9qf) (CVE-2026-89425) | HIGH | jackson-core: UTF8DataInputJsonParser.\_reportInvalidToken() missing maxErrorTokenLength limit -\> unbounded StringBuilder growth (DoS) | introduced 2.8.0, fixed 2.18.11 | 2.18.11 | 2026-10-01 |
| [GHSA-p6pp-m3f8-5c89](https://github.com/advisories/GHSA-p6pp-m3f8-5c89) (CVE-2026-89407) | HIGH | jackson-core: ReDoS: quadratic backtracking in NumberInput.PATTERN_FLOAT via looksLikeValidNumber() | introduced 2.17.0, fixed 2.18.11 | 2.18.11 | 2026-10-01 |
| [GHSA-p6pp-m3f8-5c89](https://github.com/advisories/GHSA-p6pp-m3f8-5c89) (CVE-2026-89407) | HIGH | jackson-core: ReDoS: quadratic backtracking in NumberInput.PATTERN_FLOAT via looksLikeValidNumber() | introduced 2.19.0, fixed 2.21.7 | 2.21.7 | 2026-10-01 |
| [GHSA-p6pp-m3f8-5c89](https://github.com/advisories/GHSA-p6pp-m3f8-5c89) (CVE-2026-89407) | HIGH | jackson-core: ReDoS: quadratic backtracking in NumberInput.PATTERN_FLOAT via looksLikeValidNumber() | introduced 2.22.0, fixed 2.22.3 | 2.22.3 | 2026-10-01 |
| [GHSA-r7wm-3cxj-wff9](https://github.com/advisories/GHSA-r7wm-3cxj-wff9) (CVE-2026-68494) | HIGH | jackson-core: Async parser maxNumberLength bypass via chunked digit accumulation (incomplete fix for GHSA-72hv-8253-57qq) | introduced 0, fixed 2.18.8 | 2.18.8 | 2026-07-21 |
| [GHSA-r7wm-3cxj-wff9](https://github.com/advisories/GHSA-r7wm-3cxj-wff9) (CVE-2026-68494) | HIGH | jackson-core: Async parser maxNumberLength bypass via chunked digit accumulation (incomplete fix for GHSA-72hv-8253-57qq) | introduced 2.19.0, fixed 2.21.4 | 2.21.4 | 2026-07-21 |
| [GHSA-72hv-8253-57qq](https://github.com/advisories/GHSA-72hv-8253-57qq) (CVE-2026-18401) | MODERATE | jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 2.19.0, fixed 2.21.1 | 2.21.1 | 2026-02-28 |
| [GHSA-72hv-8253-57qq](https://github.com/advisories/GHSA-72hv-8253-57qq) (CVE-2026-18401) | MODERATE | jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition | introduced 2.15.0, fixed 2.18.6 | 2.18.6 | 2026-02-28 |
| [GHSA-h46c-h94j-95f3](https://github.com/advisories/GHSA-h46c-h94j-95f3) (CVE-2025-52999) | HIGH | jackson-core can throw a StackoverflowError when processing deeply nested data | introduced 0, fixed 2.15.0 | 2.15.0 | 2025-06-27 |
| [GHSA-wf8f-6423-gfxg](https://github.com/advisories/GHSA-wf8f-6423-gfxg) (CVE-2025-49128) | MODERATE | Jackson-core Vulnerable to Memory Disclosure via Source Snippet in JsonLocation | introduced 2.0.0, fixed 2.13.0 | 2.13.0 | 2025-06-07 |
