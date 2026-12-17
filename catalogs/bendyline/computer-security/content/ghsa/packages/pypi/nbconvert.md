---
id: "ghsa-package-pypi-nbconvert"
title: "nbconvert"
aliases:
  - "PyPI/nbconvert"
  - "nbconvert (PyPI)"
  - "pkg:pypi/nbconvert"
ghsaPackage:
  ecosystem: "PyPI"
  name: "nbconvert"
  advisories: 6
  high: 2
  moderate: 4
  latest: "2026-10-22"
---

# nbconvert

Security advisories reviewed by GitHub for the PyPI package nbconvert: 6 advisories (2 high, 4 moderate), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=nbconvert>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pjvx-prjx-h659](../../2026/10/GHSA-pjvx-prjx-h659.md) (CVE-2026-114140) | HIGH | nbconvert: Arbitrary file write through path traversal in cell output filenames when exporting to md, latex, rst and asciidoc | introduced 5.4.0, fixed 7.17.2 | 7.17.2 | 2026-10-22 |
| [GHSA-9754-6rhw-gj3h](https://github.com/advisories/GHSA-9754-6rhw-gj3h) (CVE-2026-6658) | MODERATE | jupyter/nbconvert allows Cross-site Scripting (XSS) via unsanitized \`text/vnd.mermaid\` output in HTML exports | introduced 0, last_affected 7.17.0 |  | 2026-06-26 |
| [GHSA-7jqv-fw35-gmx9](https://github.com/advisories/GHSA-7jqv-fw35-gmx9) (CVE-2026-39378) | MODERATE | nbconvert has an Arbitrary File Read via Path Traversal in HTMLExporter Image Embedding | introduced 6.5.0, fixed 7.17.1 | 7.17.1 | 2026-04-21 |
| [GHSA-4c99-qj7h-p3vg](https://github.com/advisories/GHSA-4c99-qj7h-p3vg) (CVE-2026-39377) | MODERATE | nbconvert has an Arbitrary File Write via Path Traversal in Cell Attachment Filenames | introduced 6.5.0, fixed 7.17.1 | 7.17.1 | 2026-04-21 |
| [GHSA-xm59-rqc7-hhvf](https://github.com/advisories/GHSA-xm59-rqc7-hhvf) (CVE-2025-53000) | HIGH | nbconvert has an uncontrolled search path that leads to unauthorized code execution on Windows | introduced 0, fixed 7.17.0 | 7.17.0 | 2025-12-18 |
| [GHSA-9jmq-rx5f-8jwq](https://github.com/advisories/GHSA-9jmq-rx5f-8jwq) (CVE-2021-32862) | MODERATE | nbconvert vulnerable to cross-site scripting (XSS) via multiple exploit paths | introduced 0, fixed 6.5.1 | 6.5.1 | 2022-08-10 |
