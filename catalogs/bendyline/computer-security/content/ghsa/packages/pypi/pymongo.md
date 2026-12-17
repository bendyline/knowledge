---
id: "ghsa-package-pypi-pymongo"
title: "pymongo"
aliases:
  - "PyPI/pymongo"
  - "pymongo (PyPI)"
  - "pkg:pypi/pymongo"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pymongo"
  advisories: 10
  high: 3
  moderate: 7
  latest: "2026-10-27"
---

# pymongo

Security advisories reviewed by GitHub for the PyPI package pymongo: 10 advisories (3 high, 7 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pymongo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-98qm-wvgf-w4cf](../../2026/10/GHSA-98qm-wvgf-w4cf.md) (CVE-2026-106435) | HIGH | MongoDB Python Driver: Out-of-bounds read in BSON decoding via a malformed Regex element | introduced 3.9.0, fixed 4.18.3 | 4.18.3 | 2026-10-27 |
| [GHSA-86gh-39m5-hhg6](https://github.com/advisories/GHSA-86gh-39m5-hhg6) (withdrawn) | MODERATE | Duplicate Advisory: PYTHON-6110 Out-of-bounds read in BSON decoding via a malformed Regex element | introduced 3.9.0, last_affected 4.18.2 |  | 2026-10-08 |
| [GHSA-v4x9-3549-crwv](../../2026/10/GHSA-v4x9-3549-crwv.md) (CVE-2026-96749) | HIGH | PyMongo: PYTHON-5996 Heap out-of-bounds write via signed size overflow in BSON document encoding | introduced 0, fixed 4.18.2 | 4.18.2 | 2026-10-05 |
| [GHSA-vp6j-j7w5-5xjj](../../2026/10/GHSA-vp6j-j7w5-5xjj.md) (CVE-2026-96748) | HIGH | PyMongo: PYTHON-5986 Host injection in PyMongo connection string parsing via percent-encoded delimiters | introduced 3.5.0, fixed 4.18.2 | 4.18.2 | 2026-10-05 |
| [GHSA-qx36-8mw2-4r3x](https://github.com/advisories/GHSA-qx36-8mw2-4r3x) (CVE-2026-96747) | MODERATE | PyMongo: PYTHON-5990 Forced Unix domain socket connection via a .sock KMS endpoint in client-side field level encryption | introduced 3.9.0, fixed 4.18.2 | 4.18.2 | 2026-10-05 |
| [GHSA-8fvv-fgr5-f8ch](https://github.com/advisories/GHSA-8fvv-fgr5-f8ch) (CVE-2026-88029) | MODERATE | pymongo: PYTHON-5994 Use exact match for file ID in GridFS delete methods | introduced 0, fixed 4.18.1 | 4.18.1 | 2026-10-05 |
| [GHSA-8h2c-ghff-mpg9](https://github.com/advisories/GHSA-8h2c-ghff-mpg9) (withdrawn) | MODERATE | Duplicate Advisory: pymongo: PYTHON-5994 Use exact match for file ID in GridFS delete methods | introduced 0, last_affected 4.18.0 |  | 2026-09-10 |
| [GHSA-m87m-mmvp-v9qm](https://github.com/advisories/GHSA-m87m-mmvp-v9qm) (CVE-2024-5629) | MODERATE | PyMongo Out-of-bounds Read in the bson module | introduced 0, fixed 4.6.3 | 4.6.3 | 2024-06-05 |
| [GHSA-cr6f-gf5w-vhrc](https://github.com/advisories/GHSA-cr6f-gf5w-vhrc) (withdrawn) | MODERATE | PyMongo Out-of-bounds Read in the bson module | introduced 0, fixed 4.6.3 | 4.6.3 | 2024-04-06 |
| [GHSA-x33v-f3gp-gw2c](https://github.com/advisories/GHSA-x33v-f3gp-gw2c) (CVE-2013-2132) | MODERATE | Use of NullPointerException Catch to Detect NULL Pointer Dereference in Pymongo | introduced 0, fixed 2.5.2 | 2.5.2 | 2022-05-14 |
