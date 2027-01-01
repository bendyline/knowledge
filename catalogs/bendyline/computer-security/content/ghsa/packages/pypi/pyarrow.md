---
id: "ghsa-package-pypi-pyarrow"
title: "pyarrow"
aliases:
  - "PyPI/pyarrow"
  - "pyarrow (PyPI)"
  - "pkg:pypi/pyarrow"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pyarrow"
  advisories: 5
  critical: 2
  high: 3
  latest: "2026-10-22"
---

# pyarrow

Security advisories reviewed by GitHub for the PyPI package pyarrow: 5 advisories (2 critical, 3 high), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pyarrow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9v8h-qqgm-4m35](../../2026/10/GHSA-9v8h-qqgm-4m35.md) (CVE-2026-111497) (known exploited: [CVE-2026-111497](../../../kev/2026/CVE-2026-111497.md)) | CRITICAL | Brotli: Out-of-bounds write in the Brotli decoder ("Node2Shell") also affects the PyPI Brotli package | introduced 0.14.0, fixed 26.0.1 | 26.0.1 | 2026-10-22 |
| [GHSA-rgxp-2hwp-jwgg](https://github.com/advisories/GHSA-rgxp-2hwp-jwgg) (CVE-2026-25087) | HIGH | Apache Arrow: Potential use-after-free when reading IPC file with pre-buffering | introduced 15.0.0, fixed 23.0.1 | 23.0.1 | 2026-02-17 |
| [GHSA-5wvp-7f3h-6wmm](https://github.com/advisories/GHSA-5wvp-7f3h-6wmm) (CVE-2023-47248) | CRITICAL | PyArrow: Arbitrary code execution when loading a malicious data file | introduced 0.14.0, fixed 14.0.1 | 14.0.1 | 2023-11-09 |
| [GHSA-8cw2-jv5c-c825](https://github.com/advisories/GHSA-8cw2-jv5c-c825) (CVE-2019-12408) | HIGH | Missing Initialization of Resource in Apache Arrow | introduced 0.14.0, fixed 0.15.1 | 0.15.1 | 2022-05-24 |
| [GHSA-cjw4-2w9r-r8mv](https://github.com/advisories/GHSA-cjw4-2w9r-r8mv) (CVE-2019-12410) | HIGH | Missing Initialization of Resource in Apache Arrow | introduced 0.12.0, fixed 0.15.1 | 0.15.1 | 2022-05-24 |
