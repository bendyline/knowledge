---
id: "ghsa-package-crates-io-futures-task"
title: "futures-task"
aliases:
  - "crates.io/futures-task"
  - "futures-task (crates.io)"
  - "pkg:cargo/futures-task"
ghsaPackage:
  ecosystem: "crates.io"
  name: "futures-task"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2022-05-24"
---

# futures-task

Security advisories reviewed by GitHub for the crates.io package futures-task: 2 advisories (1 high, 1 moderate), most recently published 2022-05-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=futures-task>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p9m5-3hj7-cp5r](https://github.com/advisories/GHSA-p9m5-3hj7-cp5r) (CVE-2020-35907) | MODERATE | futures_task:\:noop_waker_ref can segfault due to dereferencing a NULL pointer | introduced 0, fixed 0.3.5 | 0.3.5 | 2022-05-24 |
| [GHSA-r93v-9p5q-vhpf](https://github.com/advisories/GHSA-r93v-9p5q-vhpf) (CVE-2020-35906) | HIGH | futures_task:\:waker may cause a use-after-free if used on a type that isn't 'static | introduced 0.2.1, fixed 0.3.6 | 0.3.6 | 2022-05-24 |
