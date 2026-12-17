---
id: "ghsa-package-npm-locutus"
title: "locutus"
aliases:
  - "npm/locutus"
  - "locutus (npm)"
  - "pkg:npm/locutus"
ghsaPackage:
  ecosystem: "npm"
  name: "locutus"
  advisories: 8
  moderate: 2
  critical: 4
  high: 2
  latest: "2026-03-27"
---

# locutus

Security advisories reviewed by GitHub for the npm package locutus: 8 advisories (4 critical, 2 high, 2 moderate), most recently published 2026-03-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=locutus>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vc8f-x9pp-wf5p](https://github.com/advisories/GHSA-vc8f-x9pp-wf5p) (CVE-2026-33994) | MODERATE | Locutus Prototype Pollution due to incomplete fix for CVE-2026-25521 | introduced 2.0.39, fixed 3.0.25 | 3.0.25 | 2026-03-27 |
| [GHSA-4mph-v827-f877](https://github.com/advisories/GHSA-4mph-v827-f877) (CVE-2026-33993) | MODERATE | Locutus has Prototype Pollution via \_\_proto\_\_ Key Injection in unserialize() | introduced 0, fixed 3.0.25 | 3.0.25 | 2026-03-27 |
| [GHSA-vh9h-29pq-r5m8](https://github.com/advisories/GHSA-vh9h-29pq-r5m8) (CVE-2026-32304) | CRITICAL | Locutus vulnerable to RCE via unsanitized input in create_function() | introduced 0, fixed 3.0.14 | 3.0.14 | 2026-03-13 |
| [GHSA-fp25-p6mj-qqg6](https://github.com/advisories/GHSA-fp25-p6mj-qqg6) (CVE-2026-29091) | HIGH | locutus call_user_func_array vulnerable to Remote Code Execution (RCE) due to Code Injection | introduced 0, fixed 3.0.0 | 3.0.0 | 2026-03-04 |
| [GHSA-rxrv-835q-v5mh](https://github.com/advisories/GHSA-rxrv-835q-v5mh) (CVE-2026-25521) | CRITICAL | locutus is vulnerable to Prototype Pollution | introduced 2.0.12, fixed 2.0.39 | 2.0.39 | 2026-02-02 |
| [GHSA-h86x-mv66-gr5q](https://github.com/advisories/GHSA-h86x-mv66-gr5q) (CVE-2020-13619) | CRITICAL | OS Command Injection in Locutus | introduced 0, last_affected 2.0.11 |  | 2021-07-26 |
| [GHSA-39q4-p535-c852](https://github.com/advisories/GHSA-39q4-p535-c852) (CVE-2021-23392) | HIGH | Uncontrolled Resource Consumption in locutus | introduced 0, fixed 2.0.15 | 2.0.15 | 2021-06-10 |
| [GHSA-f98m-q3hr-p5wq](https://github.com/advisories/GHSA-f98m-q3hr-p5wq) (CVE-2020-7719) | CRITICAL | Prototype Pollution in locutus | introduced 0, fixed 2.0.12 | 2.0.12 | 2021-05-06 |
