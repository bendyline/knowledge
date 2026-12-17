---
id: "ghsa-package-crates-io-futures-util"
title: "futures-util"
aliases:
  - "crates.io/futures-util"
  - "futures-util (crates.io)"
  - "pkg:cargo/futures-util"
ghsaPackage:
  ecosystem: "crates.io"
  name: "futures-util"
  advisories: 2
  moderate: 2
  latest: "2022-05-24"
---

# futures-util

Security advisories reviewed by GitHub for the crates.io package futures-util: 2 advisories (2 moderate), most recently published 2022-05-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=futures-util>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5r9g-j7jj-hw6c](https://github.com/advisories/GHSA-5r9g-j7jj-hw6c) (CVE-2020-35908) | MODERATE | Improper \`Sync\` implementation on \`FuturesUnordered\` in futures-utils can cause data corruption | introduced 0.3.0, fixed 0.3.2 | 0.3.2 | 2022-05-24 |
| [GHSA-rh4w-94hh-9943](https://github.com/advisories/GHSA-rh4w-94hh-9943) (CVE-2020-35905) | MODERATE | MutexGuard:\:map can cause a data race in safe code | introduced 0.3.2, fixed 0.3.7 | 0.3.7 | 2022-05-24 |
