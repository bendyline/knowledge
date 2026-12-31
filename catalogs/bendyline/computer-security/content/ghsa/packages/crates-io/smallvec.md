---
id: "ghsa-package-crates-io-smallvec"
title: "smallvec"
aliases:
  - "crates.io/smallvec"
  - "smallvec (crates.io)"
  - "pkg:cargo/smallvec"
ghsaPackage:
  ecosystem: "crates.io"
  name: "smallvec"
  advisories: 8
  high: 2
  critical: 5
  moderate: 1
  latest: "2026-12-29"
---

# smallvec

Security advisories reviewed by GitHub for the crates.io package smallvec: 8 advisories (5 critical, 2 high, 1 moderate), most recently published 2026-12-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=smallvec>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q7pr-3hx6-cgc4](../../2026/12/GHSA-q7pr-3hx6-cgc4.md) (CVE-2026-161201) | HIGH | SmallVec: Safe Cow:\:Owned conversion leaves SmallVec owning freed memory | introduced 2.0.0-beta.5, fixed 2.0.0-rc.1; versions 2.0.0-beta.5 | 2.0.0-rc.1 | 2026-12-29 |
| [GHSA-43w2-9j62-hq99](https://github.com/advisories/GHSA-43w2-9j62-hq99) (CVE-2021-25900) | CRITICAL | Buffer overflow in SmallVec:\:insert_many | introduced 0.6.3, fixed 0.6.14 | 0.6.14 | 2022-05-24 |
| [GHSA-43w2-9j62-hq99](https://github.com/advisories/GHSA-43w2-9j62-hq99) (CVE-2021-25900) | CRITICAL | Buffer overflow in SmallVec:\:insert_many | introduced 1.0.0, fixed 1.6.1 | 1.6.1 | 2022-05-24 |
| [GHSA-55m5-whcv-c49c](https://github.com/advisories/GHSA-55m5-whcv-c49c) (CVE-2018-25023) | HIGH | Use of Uninitialized Resource in smallvec | introduced 0, fixed 0.6.13 | 0.6.13 | 2022-01-06 |
| [GHSA-66p5-j55p-32r9](https://github.com/advisories/GHSA-66p5-j55p-32r9) | MODERATE | smallvec creates uninitialized value of any type | introduced 0, fixed 0.6.13 | 0.6.13 | 2021-08-25 |
| [GHSA-mm7v-vpv8-xfc3](https://github.com/advisories/GHSA-mm7v-vpv8-xfc3) (CVE-2019-15551) | CRITICAL | Double free in smallvec | introduced 0.6.5, fixed 0.6.10 | 0.6.10 | 2021-08-25 |
| [GHSA-69gw-hgj3-45m7](https://github.com/advisories/GHSA-69gw-hgj3-45m7) (CVE-2019-15554) | CRITICAL | Memory corruption in smallvec | introduced 0.6.3, fixed 0.6.10 | 0.6.10 | 2021-08-25 |
| [GHSA-rxr4-x558-x7hw](https://github.com/advisories/GHSA-rxr4-x558-x7hw) (CVE-2018-20991) | CRITICAL | Double free in smallvec | introduced 0.3.2, fixed 0.6.3 | 0.6.3 | 2021-08-25 |
