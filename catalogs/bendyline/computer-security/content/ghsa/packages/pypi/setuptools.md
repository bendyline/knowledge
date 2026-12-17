---
id: "ghsa-package-pypi-setuptools"
title: "setuptools"
aliases:
  - "PyPI/setuptools"
  - "setuptools (PyPI)"
  - "pkg:pypi/setuptools"
ghsaPackage:
  ecosystem: "PyPI"
  name: "setuptools"
  advisories: 6
  low: 1
  moderate: 1
  high: 4
  latest: "2026-10-23"
---

# setuptools

Security advisories reviewed by GitHub for the PyPI package setuptools: 6 advisories (4 high, 1 moderate, 1 low), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=setuptools>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xmj3-9gf7-h52w](https://github.com/advisories/GHSA-xmj3-9gf7-h52w) | LOW | setuptools: Windows path escape via namespace_packages.txt during legacy wheel installation Description | introduced 38.2.2, fixed 84.1.0 | 84.1.0 | 2026-10-23 |
| [GHSA-h35f-9h28-mq5c](https://github.com/advisories/GHSA-h35f-9h28-mq5c) (CVE-2026-59890) | MODERATE | setuptools: MANIFEST.in exclusion bypass in sdist via Unicode normalization collision (NFC/NFD) on macOS APFS/HFS+ | introduced 0, fixed 83.0.0 | 83.0.0 | 2026-07-21 |
| [GHSA-5rjg-fvgr-3xxf](https://github.com/advisories/GHSA-5rjg-fvgr-3xxf) (CVE-2025-47273) | HIGH | setuptools has a path traversal vulnerability in PackageIndex.download that leads to Arbitrary File Write | introduced 0, fixed 78.1.1 | 78.1.1 | 2025-05-19 |
| [GHSA-cx63-2mw6-8hw5](https://github.com/advisories/GHSA-cx63-2mw6-8hw5) (CVE-2024-6345) | HIGH | setuptools vulnerable to Command Injection via package URL | introduced 0, fixed 70.0.0 | 70.0.0 | 2024-07-15 |
| [GHSA-r9hx-vwmv-q579](https://github.com/advisories/GHSA-r9hx-vwmv-q579) (CVE-2022-40897) | HIGH | pypa/setuptools vulnerable to Regular Expression Denial of Service (ReDoS) | introduced 0, fixed 65.5.1 | 65.5.1 | 2022-12-23 |
| [GHSA-27x4-j476-jp5f](https://github.com/advisories/GHSA-27x4-j476-jp5f) (CVE-2013-1633) | HIGH | Setuptools vulnerable to Man-in-the-middle attacks | introduced 0, fixed 0.7 | 0.7 | 2022-05-17 |
