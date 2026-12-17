---
id: "ghsa-package-pypi-docling"
title: "docling"
aliases:
  - "PyPI/docling"
  - "docling (PyPI)"
  - "pkg:pypi/docling"
ghsaPackage:
  ecosystem: "PyPI"
  name: "docling"
  advisories: 18
  low: 1
  moderate: 10
  high: 7
  latest: "2026-10-07"
---

# docling

Security advisories reviewed by GitHub for the PyPI package docling: 18 advisories (7 high, 10 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=docling>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p3fw-7699-7926](https://github.com/advisories/GHSA-p3fw-7699-7926) (CVE-2026-105742) | LOW | Docling: Configured HTTP headers sent to every remote image host named by a document | introduced 2.95.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-pc36-qwjq-x68c](https://github.com/advisories/GHSA-pc36-qwjq-x68c) (CVE-2026-105743) | MODERATE | Docling has SSRF guard bypass in remote resource fetching (DNS rebinding / multi-record resolution; no IP validation in HTML render mode) | introduced 2.91.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-x3q2-h9hx-4r4j](../../2026/10/GHSA-x3q2-h9hx-4r4j.md) (CVE-2026-105744) | HIGH | Docling has arbitrary file read/write (and command execution when shell-escape is enabled) when rendering untrusted TikZ with the opt-in Tectonic engine | introduced 2.94.0, fixed 2.132.0 | 2.132.0 | 2026-10-07 |
| [GHSA-p944-4xh2-x776](https://github.com/advisories/GHSA-p944-4xh2-x776) (CVE-2026-105748) | MODERATE | Docling: Crafted DoclingDocument JSON embeds local image files into converted output | introduced 2.16.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-cgc7-9qp3-86m3](https://github.com/advisories/GHSA-cgc7-9qp3-86m3) (CVE-2026-105749) | MODERATE | Docling: Unbounded table rowspan/colspan in HTML, JATS, ODS and BoxNote backends causes CPU/memory exhaustion | introduced 2.0.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-9jxx-vjrv-h2rq](https://github.com/advisories/GHSA-9jxx-vjrv-h2rq) (CVE-2026-105745) | MODERATE | Docling imports plugin entry points before the allow_external_plugins check | introduced 2.27.0, fixed 2.131.0 | 2.131.0 | 2026-10-07 |
| [GHSA-3cr3-8m4c-fpxw](https://github.com/advisories/GHSA-3cr3-8m4c-fpxw) (CVE-2026-105747) | MODERATE | Docling: METS-GBS archive member limit enforced after full member enumeration (memory exhaustion during format detection) | introduced 2.45.0, fixed 2.131.0 | 2.131.0 | 2026-10-06 |
| [GHSA-f4ch-vxwc-3p2m](https://github.com/advisories/GHSA-f4ch-vxwc-3p2m) (withdrawn) | MODERATE | Duplicate Advisory: Docling: METS-GBS archive member limit enforced after full member enumeration (memory exhaustion during format detection) | introduced 2.45.0, fixed 2.131.0 | 2.131.0 | 2026-10-06 |
| [GHSA-q43m-vhcp-mhvm](https://github.com/advisories/GHSA-q43m-vhcp-mhvm) (CVE-2026-105750) | MODERATE | Docling: \`enable_local_fetch\` is not enforced in HTML browser-rendering mode | introduced 2.82.0, fixed 2.118.1 | 2.118.1 | 2026-10-06 |
| [GHSA-4xhp-xg4w-8ppm](https://github.com/advisories/GHSA-4xhp-xg4w-8ppm) (CVE-2026-105751) | MODERATE | Docling: Arbitrary local file read via draw\:image xlink\:href in the OpenDocument backend | introduced 2.107.0, fixed 2.120.3 | 2.120.3 | 2026-10-05 |
| [GHSA-q29v-xc37-wh5m](https://github.com/advisories/GHSA-q29v-xc37-wh5m) (CVE-2026-47214) | HIGH | Docling: Unsafe URI and Path Handling in HTML Backend | introduced 0, fixed 2.94.0 | 2.94.0 | 2026-06-03 |
| [GHSA-2j5p-7p5m-cvqr](https://github.com/advisories/GHSA-2j5p-7p5m-cvqr) (CVE-2026-44022) | MODERATE | Docling: Potential Path Traversal via LaTeX \\includegraphics and \\input Commands | introduced 2.73.0, fixed 2.91.0 | 2.91.0 | 2026-06-03 |
| [GHSA-m88r-rg27-5xfg](https://github.com/advisories/GHSA-m88r-rg27-5xfg) (CVE-2026-44020) | HIGH | Docling: Unsafe XML Entity Expansion in USPTO Patent Backend | introduced 2.13.0, fixed 2.74.0 | 2.74.0 | 2026-06-03 |
| [GHSA-r3xg-rg9j-67fv](https://github.com/advisories/GHSA-r3xg-rg9j-67fv) (CVE-2026-44018) | MODERATE | Docling: Unsafe Archive Extraction and XML Parsing in METS-GBS Backend | introduced 2.45.0, fixed 2.91.0 | 2.91.0 | 2026-06-03 |
| [GHSA-pj2v-ggqh-cmq2](https://github.com/advisories/GHSA-pj2v-ggqh-cmq2) (CVE-2026-44016) | HIGH | Docling: Unsafe Playwright-based HTML Rendering | introduced 2.82.0, fixed 2.91.0 | 2.91.0 | 2026-06-03 |
| [GHSA-cjqg-rq2h-2fvj](https://github.com/advisories/GHSA-cjqg-rq2h-2fvj) (CVE-2026-44017) | HIGH | Docling: Unsafe Zip Extraction in EasyOCR Model Download | introduced 0, fixed 2.91.0 | 2.91.0 | 2026-06-03 |
| [GHSA-9f4q-q82q-4359](https://github.com/advisories/GHSA-9f4q-q82q-4359) (CVE-2026-31248) | HIGH | Docling's METS GBS backend is vulnerable to XML Entity Expansion (XXE) attacks | introduced 0, last_affected 2.61.0 |  | 2026-05-11 |
| [GHSA-cr42-rg2m-mq4q](https://github.com/advisories/GHSA-cr42-rg2m-mq4q) (CVE-2026-31247) | HIGH | Docling's JATS XML backend is vulnerable to XML Entity Expansion (XXE) attacks | introduced 0, last_affected 2.61.0 |  | 2026-05-11 |
