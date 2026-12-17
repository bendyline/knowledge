---
id: "ghsa-package-pypi-pymonocypher"
title: "pymonocypher"
aliases:
  - "PyPI/pymonocypher"
  - "pymonocypher (PyPI)"
  - "pkg:pypi/pymonocypher"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pymonocypher"
  advisories: 2
  low: 1
  moderate: 1
  latest: "2026-12-04"
---

# pymonocypher

Security advisories reviewed by GitHub for the PyPI package pymonocypher: 2 advisories (1 moderate, 1 low), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pymonocypher>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q7gf-2v9f-xq2p](https://github.com/advisories/GHSA-q7gf-2v9f-xq2p) (CVE-2026-141548) | LOW | pymonocypher: argon2i_32 can overflow the heap on 32-bit builds when nb_blocks \>= 2\*\*22 (work area size wraps) | introduced 4.0.2.4, fixed 4.0.3.6 | 4.0.3.6 | 2026-12-04 |
| [GHSA-8f95-v3jq-cj86](https://github.com/advisories/GHSA-8f95-v3jq-cj86) (CVE-2026-53720) | MODERATE | pymonocypher: Potential heap buffer overflow on nb_blocks in argon2i_32 when provided buffer is too small | introduced 0, fixed 4.0.2.8 | 4.0.2.8 | 2026-07-09 |
