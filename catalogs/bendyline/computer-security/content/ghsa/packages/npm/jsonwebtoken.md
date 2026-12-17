---
id: "ghsa-package-npm-jsonwebtoken"
title: "jsonwebtoken"
aliases:
  - "npm/jsonwebtoken"
  - "jsonwebtoken (npm)"
  - "pkg:npm/jsonwebtoken"
ghsaPackage:
  ecosystem: "npm"
  name: "jsonwebtoken"
  advisories: 5
  moderate: 2
  high: 2
  critical: 1
  latest: "2022-12-22"
---

# jsonwebtoken

Security advisories reviewed by GitHub for the npm package jsonwebtoken: 5 advisories (1 critical, 2 high, 2 moderate), most recently published 2022-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=jsonwebtoken>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hjrf-2m68-5959](https://github.com/advisories/GHSA-hjrf-2m68-5959) (CVE-2022-23541) | MODERATE | jsonwebtoken's insecure implementation of key retrieval function could lead to Forgeable Public/Private Tokens from RSA to HMAC | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-12-22 |
| [GHSA-qwph-4952-7xr6](https://github.com/advisories/GHSA-qwph-4952-7xr6) (CVE-2022-23540) | MODERATE | jsonwebtoken vulnerable to signature validation bypass due to insecure default algorithm in jwt.verify() | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-12-22 |
| [GHSA-8cf7-32gw-wr33](https://github.com/advisories/GHSA-8cf7-32gw-wr33) (CVE-2022-23539) | HIGH | jsonwebtoken unrestricted key type could lead to legacy keys usage | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-12-22 |
| [GHSA-27h2-hvpr-p74q](https://github.com/advisories/GHSA-27h2-hvpr-p74q) (CVE-2022-23529) (withdrawn) | HIGH | jsonwebtoken has insecure input validation in jwt.verify function | introduced 0, fixed 9.0.0 | 9.0.0 | 2022-12-22 |
| [GHSA-c7hr-j4mj-j2w6](https://github.com/advisories/GHSA-c7hr-j4mj-j2w6) (CVE-2015-9235) | CRITICAL | Verification Bypass in jsonwebtoken | introduced 0, fixed 4.2.2 | 4.2.2 | 2018-10-09 |
