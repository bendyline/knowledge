---
id: "ghsa-package-pypi-docling-slim"
title: "docling-slim"
aliases:
  - "PyPI/docling-slim"
  - "docling-slim (PyPI)"
  - "pkg:pypi/docling-slim"
ghsaPackage:
  ecosystem: "PyPI"
  name: "docling-slim"
  advisories: 8
  low: 1
  moderate: 6
  high: 1
  latest: "2026-10-07"
---

# docling-slim

Security advisories reviewed by GitHub for the PyPI package docling-slim: 8 advisories (1 high, 6 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=docling-slim>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p3fw-7699-7926](https://github.com/advisories/GHSA-p3fw-7699-7926) (CVE-2026-105742) | LOW | Docling: Configured HTTP headers sent to every remote image host named by a document | introduced 2.95.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-pc36-qwjq-x68c](https://github.com/advisories/GHSA-pc36-qwjq-x68c) (CVE-2026-105743) | MODERATE | Docling has SSRF guard bypass in remote resource fetching (DNS rebinding / multi-record resolution; no IP validation in HTML render mode) | introduced 2.92.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-x3q2-h9hx-4r4j](../../2026/10/GHSA-x3q2-h9hx-4r4j.md) (CVE-2026-105744) | HIGH | Docling has arbitrary file read/write (and command execution when shell-escape is enabled) when rendering untrusted TikZ with the opt-in Tectonic engine | introduced 2.94.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-p944-4xh2-x776](https://github.com/advisories/GHSA-p944-4xh2-x776) (CVE-2026-105748) | MODERATE | Docling: Crafted DoclingDocument JSON embeds local image files into converted output | introduced 2.92.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-cgc7-9qp3-86m3](https://github.com/advisories/GHSA-cgc7-9qp3-86m3) (CVE-2026-105749) | MODERATE | Docling: Unbounded table rowspan/colspan in HTML, JATS, ODS and BoxNote backends causes CPU/memory exhaustion | introduced 2.92.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-9jxx-vjrv-h2rq](https://github.com/advisories/GHSA-9jxx-vjrv-h2rq) (CVE-2026-105745) | MODERATE | Docling imports plugin entry points before the allow_external_plugins check | introduced 2.92.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-3cr3-8m4c-fpxw](https://github.com/advisories/GHSA-3cr3-8m4c-fpxw) (CVE-2026-105747) | MODERATE | Docling: METS-GBS archive member limit enforced after full member enumeration (memory exhaustion during format detection) | introduced 2.92.0, fixed 2.131.0 | 2.131.0 | 2026-10-06 |
| [GHSA-q43m-vhcp-mhvm](https://github.com/advisories/GHSA-q43m-vhcp-mhvm) (CVE-2026-105750) | MODERATE | Docling: \`enable_local_fetch\` is not enforced in HTML browser-rendering mode | introduced 2.92.0, fixed 2.118.1 | 2.118.1 | 2026-10-06 |
