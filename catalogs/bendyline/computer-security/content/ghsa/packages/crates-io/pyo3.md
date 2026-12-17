---
id: "ghsa-package-crates-io-pyo3"
title: "pyo3"
aliases:
  - "crates.io/pyo3"
  - "pyo3 (crates.io)"
  - "pkg:cargo/pyo3"
ghsaPackage:
  ecosystem: "crates.io"
  name: "pyo3"
  advisories: 8
  moderate: 5
  high: 2
  low: 1
  latest: "2026-06-12"
---

# pyo3

Security advisories reviewed by GitHub for the crates.io package pyo3: 8 advisories (2 high, 5 moderate, 1 low), most recently published 2026-06-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=pyo3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-chgr-c6px-7xpp](https://github.com/advisories/GHSA-chgr-c6px-7xpp) | MODERATE | PyO3 has a missing \`Sync\` bound on \`PyCFunction:\:new_closure\` closures | introduced 0, fixed 0.29.0 | 0.29.0 | 2026-06-12 |
| [GHSA-36hh-v3qg-5jq4](https://github.com/advisories/GHSA-36hh-v3qg-5jq4) | HIGH | PyO3 has an Out-of-bounds Read in \`nth\` / \`nth_back\` for \`PyList\` and \`PyTuple\` iterators | introduced 0, fixed 0.29.0 | 0.29.0 | 2026-06-12 |
| [GHSA-47qc-857f-7w7f](https://github.com/advisories/GHSA-47qc-857f-7w7f) | HIGH | PyO3 has type confusion when accessing data from sublasses of subclasses of native types with \`abi3\` feature | introduced 0.28.0, fixed 0.28.2 | 0.28.2 | 2026-02-19 |
| [GHSA-pph8-gcv7-4qj5](https://github.com/advisories/GHSA-pph8-gcv7-4qj5) | LOW | PyO3 Risk of buffer overflow in \`PyString:\:from_object\` | introduced 0.1.0, fixed 0.24.1 | 0.24.1 | 2025-04-02 |
| [GHSA-vxcf-c7mx-pg53](https://github.com/advisories/GHSA-vxcf-c7mx-pg53) | MODERATE | Build corruption when using \`PYO3_CONFIG_FILE\` environment variable | introduced 0.23.0, fixed 0.23.3 | 0.23.3 | 2024-12-05 |
| [GHSA-6jgw-rgmm-7cv6](https://github.com/advisories/GHSA-6jgw-rgmm-7cv6) (CVE-2024-9979) | MODERATE | PyO3 has a risk of use-after-free in \`borrowed\` reads from Python weak references | introduced 0.22.0, fixed 0.22.4 | 0.22.4 | 2024-10-15 |
| [GHSA-f8x4-f32r-w556](https://github.com/advisories/GHSA-f8x4-f32r-w556) (withdrawn) | MODERATE | Duplicate Advisory: PyO3 has a risk of use-after-free in \`borrowed\` reads from Python weak references | introduced 0.22.0, fixed 0.22.4 | 0.22.4 | 2024-10-15 |
| [GHSA-2vx6-fcw6-hpr6](https://github.com/advisories/GHSA-2vx6-fcw6-hpr6) (CVE-2020-35917) | MODERATE | Reference counting error in pyo3 | introduced 0.12.0, fixed 0.12.4 | 0.12.4 | 2021-08-25 |
