---
id: "ghsa-package-crates-io-uu_chmod"
title: "uu_chmod"
aliases:
  - "crates.io/uu_chmod"
  - "uu_chmod (crates.io)"
  - "pkg:cargo/uu_chmod"
ghsaPackage:
  ecosystem: "crates.io"
  name: "uu_chmod"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2026-07-06"
---

# uu_chmod

Security advisories reviewed by GitHub for the crates.io package uu_chmod: 2 advisories (1 high, 1 moderate), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=uu_chmod>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4x34-chg5-mwjj](https://github.com/advisories/GHSA-4x34-chg5-mwjj) (CVE-2026-35339) | MODERATE | chmod: recursive mode returns exit code 0 even when some files fail (last-file-wins) | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-07-06 |
| [GHSA-4c7q-4928-8445](https://github.com/advisories/GHSA-4c7q-4928-8445) (CVE-2026-35338) | HIGH | chmod: --preserve-root bypassed by any path that resolves to root (e.g. /../) | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-07-06 |
