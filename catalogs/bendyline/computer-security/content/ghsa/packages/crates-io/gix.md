---
id: "ghsa-package-crates-io-gix"
title: "gix"
aliases:
  - "crates.io/gix"
  - "gix (crates.io)"
  - "pkg:cargo/gix"
ghsaPackage:
  ecosystem: "crates.io"
  name: "gix"
  advisories: 10
  high: 7
  moderate: 3
  latest: "2026-10-23"
---

# gix

Security advisories reviewed by GitHub for the crates.io package gix: 10 advisories (7 high, 3 moderate), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=gix>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q54r-jf2p-rfr2](../../2026/10/GHSA-q54r-jf2p-rfr2.md) | HIGH | gitoxide gix: untrusted .git/config disables filesystem .git-protection path checks via unfiltered protect_options() | introduced 0.88.0, fixed 0.90.0 | 0.90.0 | 2026-10-23 |
| [GHSA-m4f9-c775-wg56](https://github.com/advisories/GHSA-m4f9-c775-wg56) (withdrawn) | HIGH | Duplicate Advisory: gitoxide: CommandForbiddenInModulesConfiguration Bypass in gix_submodule:\:File:\:update() Enables Arbitrary Command Execution via .gitmodules | introduced 0.31.0, fixed 0.83.0 | 0.83.0 | 2026-05-26 |
| [GHSA-fr8x-3vfx-f45h](https://github.com/advisories/GHSA-fr8x-3vfx-f45h) | HIGH | gix and gitoxide: unvalidated submodule name traverses out of .git/modules and redirects state() / open() to another repository | introduced 0, fixed 0.83.0 | 0.83.0 | 2026-05-05 |
| [GHSA-pg4w-g64p-qwhj](https://github.com/advisories/GHSA-pg4w-g64p-qwhj) | HIGH | gix and gitoxide's symlinked .gitmodules are followed and parsed from outside of the repository | introduced 0, fixed 0.83.0 | 0.83.0 | 2026-05-05 |
| [GHSA-f26g-jm89-4g65](https://github.com/advisories/GHSA-f26g-jm89-4g65) (CVE-2026-40034) | HIGH | gitoxide: CommandForbiddenInModulesConfiguration Bypass in gix_submodule:\:File:\:update() Enables Arbitrary Command Execution via .gitmodules | introduced 0.31.0, fixed 0.83.0 | 0.83.0 | 2026-05-05 |
| [GHSA-p3hw-mv63-rf9w](https://github.com/advisories/GHSA-p3hw-mv63-rf9w) | HIGH | gix's submodule name validation bypass + trust inheritance flaw enables path traversal and credential disclosure | introduced 0, fixed 0.83.0 | 0.83.0 | 2026-05-05 |
| [GHSA-2frx-2596-x5r6](https://github.com/advisories/GHSA-2frx-2596-x5r6) (CVE-2025-31130) | MODERATE | gitoxide does not detect SHA-1 collision attacks | introduced 0, fixed 0.71.0 | 0.71.0 | 2025-04-04 |
| [GHSA-49jc-r788-3fc9](https://github.com/advisories/GHSA-49jc-r788-3fc9) (CVE-2024-35197) | MODERATE | gix refs and paths with reserved Windows device names access the devices | introduced 0, fixed 0.63.0 | 0.63.0 | 2024-05-22 |
| [GHSA-7w47-3wg8-547c](https://github.com/advisories/GHSA-7w47-3wg8-547c) (CVE-2024-35186) | HIGH | gix traversal outside working tree enables arbitrary code execution | introduced 0, fixed 0.63.0 | 0.63.0 | 2024-05-22 |
| [GHSA-98p4-xjmm-8mfh](https://github.com/advisories/GHSA-98p4-xjmm-8mfh) (CVE-2024-32884) | MODERATE | gix-transport indirect code execution via malicious username | introduced 0, fixed 0.62 | 0.62 | 2024-04-15 |
