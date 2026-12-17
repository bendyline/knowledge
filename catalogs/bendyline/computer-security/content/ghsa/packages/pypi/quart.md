---
id: "ghsa-package-pypi-quart"
title: "quart"
aliases:
  - "PyPI/quart"
  - "quart (PyPI)"
  - "pkg:pypi/quart"
ghsaPackage:
  ecosystem: "PyPI"
  name: "quart"
  advisories: 1
  high: 1
  latest: "2026-10-05"
---

# quart

Security advisories reviewed by GitHub for the PyPI package quart: 1 advisory (1 high), most recently published 2026-10-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=quart>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-v853-p72q-4cfw](../../2026/10/GHSA-v853-p72q-4cfw.md) | HIGH | Quart leaks raw request body (incl. plaintext passwords) to stdout via stray debug print in Body.\_\_await\_\_ | introduced 0.23.0, fixed 0.23.1; versions 0.23.0 | 0.23.1 | 2026-10-05 |
