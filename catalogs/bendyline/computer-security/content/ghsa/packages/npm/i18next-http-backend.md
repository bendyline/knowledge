---
id: "ghsa-package-npm-i18next-http-backend"
title: "i18next-http-backend"
aliases:
  - "npm/i18next-http-backend"
  - "i18next-http-backend (npm)"
  - "pkg:npm/i18next-http-backend"
ghsaPackage:
  ecosystem: "npm"
  name: "i18next-http-backend"
  advisories: 5
  low: 4
  moderate: 1
  latest: "2026-10-28"
---

# i18next-http-backend

Security advisories reviewed by GitHub for the npm package i18next-http-backend: 5 advisories (1 moderate, 4 low), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=i18next-http-backend>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3cmx-xjww-583x](https://github.com/advisories/GHSA-3cmx-xjww-583x) (CVE-2026-118258) | LOW | i18next-http-backend: Query-parameter injection through & and = in lng when loadPath/addPath puts \{\{lng\}\} in the query string | introduced 0, fixed 4.0.4 | 4.0.4 | 2026-10-28 |
| [GHSA-9jhj-wvmw-cfx5](https://github.com/advisories/GHSA-9jhj-wvmw-cfx5) (CVE-2026-115730) | LOW | i18next-http-backend: Namespace value starting with / forms a protocol-relative URL when loadPath/addPath places \{\{ns\}\} right after a / (bypass of the // check added for GHSA-xvq9-wjp8-hwqf) | introduced 0, fixed 4.0.3 | 4.0.3 | 2026-10-28 |
| [GHSA-w47m-j727-m843](https://github.com/advisories/GHSA-w47m-j727-m843) (withdrawn) | LOW | Duplicate Advisory: Namespace value starting with / forms a protocol-relative URL when loadPath/addPath places \{\{ns\}\} right after a / (bypass of the // check added for GHSA-xvq9-wjp8-hwqf) | introduced 0, last_affected 4.0.2 |  | 2026-10-23 |
| [GHSA-xvq9-wjp8-hwqf](https://github.com/advisories/GHSA-xvq9-wjp8-hwqf) (CVE-2026-105800) | LOW | i18next-http-backend incomplete URL validation permits SSRF | introduced 0, fixed 4.0.2 | 4.0.2 | 2026-10-06 |
| [GHSA-q89c-q3h5-w34g](https://github.com/advisories/GHSA-q89c-q3h5-w34g) (CVE-2026-41691) | MODERATE | i18next-http-backend has Path Traversal & URL Injection via Unsanitised lng/ns | introduced 0, fixed 3.0.5 | 3.0.5 | 2026-04-22 |
