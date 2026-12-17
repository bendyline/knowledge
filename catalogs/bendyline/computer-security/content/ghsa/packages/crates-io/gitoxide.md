---
id: "ghsa-package-crates-io-gitoxide"
title: "gitoxide"
aliases:
  - "crates.io/gitoxide"
  - "gitoxide (crates.io)"
  - "pkg:cargo/gitoxide"
ghsaPackage:
  ecosystem: "crates.io"
  name: "gitoxide"
  advisories: 7
  high: 3
  moderate: 3
  low: 1
  latest: "2026-05-05"
---

# gitoxide

Security advisories reviewed by GitHub for the crates.io package gitoxide: 7 advisories (3 high, 3 moderate, 1 low), most recently published 2026-05-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=gitoxide>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fr8x-3vfx-f45h](https://github.com/advisories/GHSA-fr8x-3vfx-f45h) | HIGH | gix and gitoxide: unvalidated submodule name traverses out of .git/modules and redirects state() / open() to another repository | introduced 0, fixed 0.52.1 | 0.52.1 | 2026-05-05 |
| [GHSA-pg4w-g64p-qwhj](https://github.com/advisories/GHSA-pg4w-g64p-qwhj) | HIGH | gix and gitoxide's symlinked .gitmodules are followed and parsed from outside of the repository | introduced 0, fixed 0.52.1 | 0.52.1 | 2026-05-05 |
| [GHSA-2frx-2596-x5r6](https://github.com/advisories/GHSA-2frx-2596-x5r6) (CVE-2025-31130) | MODERATE | gitoxide does not detect SHA-1 collision attacks | introduced 0, fixed 0.42.0 | 0.42.0 | 2025-04-04 |
| [GHSA-88g2-r9rw-g55h](https://github.com/advisories/GHSA-88g2-r9rw-g55h) (CVE-2024-43785) | LOW | gitoxide-core does not neutralize special characters for terminals | introduced 0, last_affected 0.41.0 |  | 2024-08-22 |
| [GHSA-49jc-r788-3fc9](https://github.com/advisories/GHSA-49jc-r788-3fc9) (CVE-2024-35197) | MODERATE | gix refs and paths with reserved Windows device names access the devices | introduced 0, fixed 0.36.0 | 0.36.0 | 2024-05-22 |
| [GHSA-7w47-3wg8-547c](https://github.com/advisories/GHSA-7w47-3wg8-547c) (CVE-2024-35186) | HIGH | gix traversal outside working tree enables arbitrary code execution | introduced 0, fixed 0.36.0 | 0.36.0 | 2024-05-22 |
| [GHSA-98p4-xjmm-8mfh](https://github.com/advisories/GHSA-98p4-xjmm-8mfh) (CVE-2024-32884) | MODERATE | gix-transport indirect code execution via malicious username | introduced 0, fixed 0.35 | 0.35 | 2024-04-15 |
