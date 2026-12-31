---
id: "ghsa-package-pypi-zapros"
title: "zapros"
aliases:
  - "PyPI/zapros"
  - "zapros (PyPI)"
  - "pkg:pypi/zapros"
ghsaPackage:
  ecosystem: "PyPI"
  name: "zapros"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2026-09-23"
---

# zapros

Security advisories reviewed by GitHub for the PyPI package zapros: 2 advisories (1 high, 1 moderate), most recently published 2026-09-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=zapros>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5vjj-2r48-q622](https://github.com/advisories/GHSA-5vjj-2r48-q622) (CVE-2026-61541) | MODERATE | Zapros has an Unbounded Content-Encoding decompression chain that allows denial of service | introduced 0, fixed 0.14.0 | 0.14.0 | 2026-09-23 |
| [GHSA-6cp7-3m3c-5x5c](https://github.com/advisories/GHSA-6cp7-3m3c-5x5c) (CVE-2026-61652) | HIGH | Zapros: Streaming decoders ignored the requested chunk size, allowing a single compressed response chunk to allocate unbounded memory (decompression bomb) | introduced 0, fixed 0.14.0 | 0.14.0 | 2026-09-23 |
