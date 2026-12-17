---
id: "ghsa-package-crates-io-bumpalo"
title: "bumpalo"
aliases:
  - "crates.io/bumpalo"
  - "bumpalo (crates.io)"
  - "pkg:cargo/bumpalo"
ghsaPackage:
  ecosystem: "crates.io"
  name: "bumpalo"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2023-01-20"
---

# bumpalo

Security advisories reviewed by GitHub for the crates.io package bumpalo: 2 advisories (1 high, 1 moderate), most recently published 2023-01-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=bumpalo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f85w-wvc7-crwc](https://github.com/advisories/GHSA-f85w-wvc7-crwc) | MODERATE | bumpalo has use-after-free due to a lifetime error in \`Vec:\:into_iter()\` | introduced 1.1.0, fixed 3.11.1 | 3.11.1 | 2023-01-20 |
| [GHSA-vqx7-pw4r-29rr](https://github.com/advisories/GHSA-vqx7-pw4r-29rr) (CVE-2020-35861) | HIGH | Out of bounds read in bumpalo | introduced 3.0.0, fixed 3.2.1 | 3.2.1 | 2021-08-25 |
