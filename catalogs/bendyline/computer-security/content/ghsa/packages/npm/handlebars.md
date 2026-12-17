---
id: "ghsa-package-npm-handlebars"
title: "handlebars"
aliases:
  - "npm/handlebars"
  - "handlebars (npm)"
  - "pkg:npm/handlebars"
ghsaPackage:
  ecosystem: "npm"
  name: "handlebars"
  advisories: 31
  moderate: 7
  critical: 7
  low: 1
  high: 16
  latest: "2026-10-08"
---

# handlebars

Security advisories reviewed by GitHub for the npm package handlebars: 31 advisories (7 critical, 16 high, 7 moderate, 1 low), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=handlebars>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xw65-4hp5-5hc7](https://github.com/advisories/GHSA-xw65-4hp5-5hc7) (CVE-2026-106444) | MODERATE | Handlebars: JavaScript Injection via Unsafe Inline Embedding of Precompiled Templates | introduced 4.0.0, fixed 4.7.10 | 4.7.10 | 2026-10-08 |
| [GHSA-8r5x-fm3f-whwj](../../2026/10/GHSA-8r5x-fm3f-whwj.md) (CVE-2026-106446) | CRITICAL | Handlebars: JavaScript Injection via AST Type Confusion in compile (bypass of CVE-2026-33937) | introduced 4.0.0, fixed 4.7.10 | 4.7.10 | 2026-10-08 |
| [GHSA-p8wg-vrv2-v86f](../../2026/10/GHSA-p8wg-vrv2-v86f.md) (CVE-2026-106445) | CRITICAL | Handlebars: JavaScript Injection via Own Property Check Bypass | introduced 3.0.0, fixed 4.7.10 | 4.7.10 | 2026-10-08 |
| [GHSA-7rx3-28cr-v5wh](https://github.com/advisories/GHSA-7rx3-28cr-v5wh) | MODERATE | Handlebars.js has a Prototype Method Access Control Gap via Missing \_\_lookupSetter\_\_ Blocklist Entry | introduced 4.6.0, fixed 4.7.9 | 4.7.9 | 2026-03-29 |
| [GHSA-442j-39wm-28r2](https://github.com/advisories/GHSA-442j-39wm-28r2) | LOW | Handlebars.js has a Property Access Validation Bypass in container.lookup | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-29 |
| [GHSA-xjpj-3mr7-gcpf](https://github.com/advisories/GHSA-xjpj-3mr7-gcpf) (CVE-2026-33941) | HIGH | Handlebars.js has JavaScript Injection in CLI Precompiler via Unescaped Names and Options | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-27 |
| [GHSA-xhpv-hc6g-r9c6](https://github.com/advisories/GHSA-xhpv-hc6g-r9c6) (CVE-2026-33940) | HIGH | Handlebars.js has JavaScript Injection via AST Type Confusion when passing an object as dynamic partial | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-27 |
| [GHSA-9cx6-37pm-9jff](https://github.com/advisories/GHSA-9cx6-37pm-9jff) (CVE-2026-33939) | HIGH | Handlebars.js has Denial of Service via Malformed Decorator Syntax in Template Compilation | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-27 |
| [GHSA-3mfm-83xf-c92r](https://github.com/advisories/GHSA-3mfm-83xf-c92r) (CVE-2026-33938) | HIGH | Handlebars.js has JavaScript Injection via AST Type Confusion by tampering @partial-block | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-27 |
| [GHSA-2w6w-674q-4c4q](https://github.com/advisories/GHSA-2w6w-674q-4c4q) (CVE-2026-33937) | CRITICAL | Handlebars.js has JavaScript Injection via AST Type Confusion | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-27 |
| [GHSA-2qvq-rjwj-gvw9](https://github.com/advisories/GHSA-2qvq-rjwj-gvw9) (CVE-2026-33916) | MODERATE | Handlebars.js has Prototype Pollution Leading to XSS through Partial Template Injection | introduced 4.0.0, fixed 4.7.9 | 4.7.9 | 2026-03-26 |
| [GHSA-765h-qjxv-5f44](https://github.com/advisories/GHSA-765h-qjxv-5f44) (CVE-2021-23383) | CRITICAL | Prototype Pollution in handlebars | introduced 0, fixed 4.7.7 | 4.7.7 | 2022-02-10 |
| [GHSA-62gr-4qp9-h98f](https://github.com/advisories/GHSA-62gr-4qp9-h98f) (CVE-2019-20922) | HIGH | Regular Expression Denial of Service in Handlebars | introduced 4.0.0, fixed 4.4.5 | 4.4.5 | 2022-02-10 |
| [GHSA-3cqr-58rm-57f8](https://github.com/advisories/GHSA-3cqr-58rm-57f8) (CVE-2019-20920) | HIGH | Arbitrary Code Execution in Handlebars | introduced 0, fixed 3.0.8 | 3.0.8 | 2022-02-10 |
| [GHSA-3cqr-58rm-57f8](https://github.com/advisories/GHSA-3cqr-58rm-57f8) (CVE-2019-20920) | HIGH | Arbitrary Code Execution in Handlebars | introduced 4.0.0, fixed 4.5.3 | 4.5.3 | 2022-02-10 |
| [GHSA-f2jv-r9rf-7988](https://github.com/advisories/GHSA-f2jv-r9rf-7988) (CVE-2021-23369) | CRITICAL | Remote code execution in handlebars when compiling templates | introduced 0, fixed 4.7.7 | 4.7.7 | 2021-05-06 |
| [GHSA-q2c6-c6pm-g3gh](https://github.com/advisories/GHSA-q2c6-c6pm-g3gh) | HIGH | Arbitrary Code Execution in handlebars | introduced 0, fixed 3.0.8 | 3.0.8 | 2020-09-04 |
| [GHSA-q2c6-c6pm-g3gh](https://github.com/advisories/GHSA-q2c6-c6pm-g3gh) | HIGH | Arbitrary Code Execution in handlebars | introduced 4.0.0, fixed 4.5.3 | 4.5.3 | 2020-09-04 |
| [GHSA-g9r4-xpmj-mj65](https://github.com/advisories/GHSA-g9r4-xpmj-mj65) | HIGH | Prototype Pollution in handlebars | introduced 0, fixed 3.0.8 | 3.0.8 | 2020-09-04 |
| [GHSA-g9r4-xpmj-mj65](https://github.com/advisories/GHSA-g9r4-xpmj-mj65) | HIGH | Prototype Pollution in handlebars | introduced 4.0.0, fixed 4.5.3 | 4.5.3 | 2020-09-04 |
| [GHSA-2cf5-4w76-r9qv](https://github.com/advisories/GHSA-2cf5-4w76-r9qv) | HIGH | Arbitrary Code Execution in handlebars | introduced 0, fixed 3.0.8 | 3.0.8 | 2020-09-04 |
| [GHSA-2cf5-4w76-r9qv](https://github.com/advisories/GHSA-2cf5-4w76-r9qv) | HIGH | Arbitrary Code Execution in handlebars | introduced 4.0.0, fixed 4.5.2 | 4.5.2 | 2020-09-04 |
| [GHSA-f52g-6jhx-586p](https://github.com/advisories/GHSA-f52g-6jhx-586p) | MODERATE | Denial of Service in handlebars | introduced 4.0.0, fixed 4.4.5 | 4.4.5 | 2020-09-03 |
| [GHSA-w457-6q6x-cgp9](https://github.com/advisories/GHSA-w457-6q6x-cgp9) (CVE-2019-19919) | CRITICAL | Prototype Pollution in handlebars | introduced 4.0.0, fixed 4.3.0 | 4.3.0 | 2019-12-26 |
| [GHSA-w457-6q6x-cgp9](https://github.com/advisories/GHSA-w457-6q6x-cgp9) (CVE-2019-19919) | CRITICAL | Prototype Pollution in handlebars | introduced 0, fixed 3.0.8 | 3.0.8 | 2019-12-26 |
| [GHSA-6r5x-hmgg-7h53](https://github.com/advisories/GHSA-6r5x-hmgg-7h53) (withdrawn) | MODERATE | Remote code execution in Handlebars.js | introduced 0, fixed 4.1.0 | 4.1.0 | 2019-07-15 |
| [GHSA-q42p-pg8m-cqh6](https://github.com/advisories/GHSA-q42p-pg8m-cqh6) | HIGH | Prototype Pollution in handlebars | introduced 4.1.0, fixed 4.1.2 | 4.1.2 | 2019-06-05 |
| [GHSA-q42p-pg8m-cqh6](https://github.com/advisories/GHSA-q42p-pg8m-cqh6) | HIGH | Prototype Pollution in handlebars | introduced 4.0.0, fixed 4.0.14 | 4.0.14 | 2019-06-05 |
| [GHSA-q42p-pg8m-cqh6](https://github.com/advisories/GHSA-q42p-pg8m-cqh6) | HIGH | Prototype Pollution in handlebars | introduced 0, fixed 3.0.7 | 3.0.7 | 2019-06-05 |
| [GHSA-9prh-257w-9277](https://github.com/advisories/GHSA-9prh-257w-9277) (CVE-2015-8861) | MODERATE | Cross-Site Scripting in handlebars | introduced 0, fixed 4.0.0 | 4.0.0 | 2018-10-23 |
| [GHSA-fmr4-7g9q-7hc7](https://github.com/advisories/GHSA-fmr4-7g9q-7hc7) (withdrawn) | MODERATE | Moderate severity vulnerability that affects handlebars | introduced 0, fixed 4.0.0 | 4.0.0 | 2017-10-24 |
