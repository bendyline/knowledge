---
id: "ghsa-package-npm-happy-dom"
title: "happy-dom"
aliases:
  - "npm/happy-dom"
  - "happy-dom (npm)"
  - "pkg:npm/happy-dom"
ghsaPackage:
  ecosystem: "npm"
  name: "happy-dom"
  advisories: 8
  high: 4
  moderate: 1
  critical: 3
  latest: "2026-10-28"
---

# happy-dom

Security advisories reviewed by GitHub for the npm package happy-dom: 8 advisories (3 critical, 4 high, 1 moderate), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=happy-dom>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c8p4-j97h-3vg8](../../2026/10/GHSA-c8p4-j97h-3vg8.md) (CVE-2026-118660) | HIGH | Happy DOM: SSRF via iframe and link stylesheet when parsing untrusted HTML | introduced 0, fixed 21.0.0 | 21.0.0 | 2026-10-28 |
| [GHSA-5fpq-26gf-qwcr](https://github.com/advisories/GHSA-5fpq-26gf-qwcr) (CVE-2026-118661) | MODERATE | Happy DOM has cookie scope forgery: no DNS-label boundary on Domain= matching , attacker origin sets victim cookies | introduced 0, fixed 20.14.6 | 20.14.6 | 2026-10-28 |
| [GHSA-834v-8h66-3h79](../../2026/10/GHSA-834v-8h66-3h79.md) (CVE-2026-115895) | HIGH | Happy DOM: Incomplete fix for CVE-2026-33943: unsanitized import alias leads to host code execution | introduced 17.0.0, fixed 21.0.4 | 21.0.4 | 2026-10-23 |
| [GHSA-w4gp-fjgq-3q4g](https://github.com/advisories/GHSA-w4gp-fjgq-3q4g) (CVE-2026-34226) | HIGH | Happy DOM's fetch credentials include uses page-origin cookies instead of target-origin cookies | introduced 0, fixed 20.8.9 | 20.8.9 | 2026-03-29 |
| [GHSA-6q6h-j7hj-3r64](https://github.com/advisories/GHSA-6q6h-j7hj-3r64) (CVE-2026-33943) | HIGH | Happy DOM ECMAScriptModuleCompiler: unsanitized export names are interpolated as executable code | introduced 15.10.0, fixed 20.8.8 | 20.8.8 | 2026-03-26 |
| [GHSA-qpm2-6cq5-7pq5](https://github.com/advisories/GHSA-qpm2-6cq5-7pq5) (CVE-2025-62410) | CRITICAL | happy-dom's \`--disallow-code-generation-from-strings\` is not sufficient for isolating untrusted JavaScript | introduced 19.0.0, fixed 20.0.2 | 20.0.2 | 2025-10-15 |
| [GHSA-37j7-fg3j-429f](https://github.com/advisories/GHSA-37j7-fg3j-429f) (CVE-2025-61927) | CRITICAL | Happy DOM: VM Context Escape can lead to Remote Code Execution | introduced 0, fixed 20.0.0 | 20.0.0 | 2025-10-10 |
| [GHSA-96g7-g7g9-jxw8](https://github.com/advisories/GHSA-96g7-g7g9-jxw8) (CVE-2024-51757) | CRITICAL | happy-dom allows for server side code to be executed by a \<script\> tag | introduced 0, fixed 15.10.2 | 15.10.2 | 2024-11-06 |
