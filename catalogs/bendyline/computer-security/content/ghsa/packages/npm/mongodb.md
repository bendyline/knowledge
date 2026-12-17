---
id: "ghsa-package-npm-mongodb"
title: "mongodb"
aliases:
  - "npm/mongodb"
  - "mongodb (npm)"
  - "pkg:npm/mongodb"
ghsaPackage:
  ecosystem: "npm"
  name: "mongodb"
  advisories: 8
  moderate: 4
  critical: 1
  high: 3
  latest: "2026-12-10"
---

# mongodb

Security advisories reviewed by GitHub for the npm package mongodb: 8 advisories (1 critical, 3 high, 4 moderate), most recently published 2026-12-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=mongodb>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c5cf-gf4q-92vj](https://github.com/advisories/GHSA-c5cf-gf4q-92vj) (CVE-2026-126835) | MODERATE | MongoDB Node.js Driver: OIDC ENVIRONMENT confusion bypasses ALLOWED_HOSTS and leaks human-callback bearer tokens | introduced 6.7.0, fixed 7.9.0 | 7.9.0 | 2026-12-10 |
| [GHSA-qmhq-mh7j-xr7c](../../2026/12/GHSA-qmhq-mh7j-xr7c.md) (CVE-2026-126837) | CRITICAL | MongoDB Node.js driver SRV validation can redirect database traffic outside the expected domain | introduced 3.3.3, fixed 7.8.0 | 7.8.0 | 2026-12-08 |
| [GHSA-77w5-j825-v4qm](../../2026/12/GHSA-77w5-j825-v4qm.md) (CVE-2026-119179) | HIGH | MongoDB Node.js driver timeout can expose other users’ database replies | introduced 6.11.0, fixed 6.22.0 | 6.22.0 | 2026-12-08 |
| [GHSA-77w5-j825-v4qm](../../2026/12/GHSA-77w5-j825-v4qm.md) (CVE-2026-119179) | HIGH | MongoDB Node.js driver timeout can expose other users’ database replies | introduced 7.0.0, fixed 7.8.0 | 7.8.0 | 2026-12-08 |
| [GHSA-vxvm-qww3-2fh7](https://github.com/advisories/GHSA-vxvm-qww3-2fh7) (CVE-2021-32050) | MODERATE | MongoDB Driver may publish events containing authentication-related data | introduced 3.6.0, fixed 3.6.10 | 3.6.10 | 2023-08-29 |
| [GHSA-vxvm-qww3-2fh7](https://github.com/advisories/GHSA-vxvm-qww3-2fh7) (CVE-2021-32050) | MODERATE | MongoDB Driver may publish events containing authentication-related data | introduced 4.0.0, fixed 4.17.0 | 4.17.0 | 2023-08-29 |
| [GHSA-vxvm-qww3-2fh7](https://github.com/advisories/GHSA-vxvm-qww3-2fh7) (CVE-2021-32050) | MODERATE | MongoDB Driver may publish events containing authentication-related data | introduced 5.0.0, fixed 5.8.0 | 5.8.0 | 2023-08-29 |
| [GHSA-mh5c-679w-hh4r](https://github.com/advisories/GHSA-mh5c-679w-hh4r) | HIGH | Denial of Service in mongodb | introduced 0, fixed 3.1.13 | 3.1.13 | 2020-09-03 |
