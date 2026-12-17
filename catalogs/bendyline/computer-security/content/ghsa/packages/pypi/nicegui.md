---
id: "ghsa-package-pypi-nicegui"
title: "nicegui"
aliases:
  - "PyPI/nicegui"
  - "nicegui (PyPI)"
  - "pkg:pypi/nicegui"
ghsaPackage:
  ecosystem: "PyPI"
  name: "nicegui"
  advisories: 17
  moderate: 11
  high: 6
  latest: "2026-05-18"
---

# nicegui

Security advisories reviewed by GitHub for the PyPI package nicegui: 17 advisories (6 high, 11 moderate), most recently published 2026-05-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=nicegui>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pq7c-x8g4-rvp6](https://github.com/advisories/GHSA-pq7c-x8g4-rvp6) (CVE-2026-45554) | MODERATE | NiceGUI: Unauthenticated log-volume denial of service in dynamic resource routes | introduced 0, fixed 3.12.0 | 3.12.0 | 2026-05-18 |
| [GHSA-jfrm-rx66-g536](https://github.com/advisories/GHSA-jfrm-rx66-g536) (CVE-2026-45553) | HIGH | NiceGUI: Local file disclosure via Docutils file insertion in ui.restructured_text() | introduced 0, fixed 3.12.0 | 3.12.0 | 2026-05-18 |
| [GHSA-w8wv-vfpc-hw2w](https://github.com/advisories/GHSA-w8wv-vfpc-hw2w) (CVE-2026-39844) | MODERATE | NiceGUI: Upload filename sanitization bypass via backslashes allows path traversal on Windows | introduced 0, fixed 3.10.0 | 3.10.0 | 2026-04-08 |
| [GHSA-w5g8-5849-vj76](https://github.com/advisories/GHSA-w5g8-5849-vj76) (CVE-2026-33332) | MODERATE | NiceGUI's unvalidated chunk size parameter in media routes can cause memory exhaustion | introduced 0, fixed 3.9.0 | 3.9.0 | 2026-03-19 |
| [GHSA-78qv-3mpx-9cqq](https://github.com/advisories/GHSA-78qv-3mpx-9cqq) (CVE-2026-27156) | MODERATE | NiceGUI vulnerable to XSS via Code Injection during client-side element function execution | introduced 0, fixed 3.8.0 | 3.8.0 | 2026-02-24 |
| [GHSA-9ffm-fxg3-xrhh](https://github.com/advisories/GHSA-9ffm-fxg3-xrhh) (CVE-2026-25732) | HIGH | NiceGUI's Path Traversal via Unsanitized FileUpload.name Enables Arbitrary File Write | introduced 0, fixed 3.7.0 | 3.7.0 | 2026-02-05 |
| [GHSA-v82v-c5x8-w282](https://github.com/advisories/GHSA-v82v-c5x8-w282) (CVE-2026-25516) | MODERATE | NiceGUI's XSS vulnerability in ui.markdown() allows arbitrary JavaScript execution through unsanitized HTML content | introduced 0, fixed 3.7.0 | 3.7.0 | 2026-02-05 |
| [GHSA-mp55-g7pj-rvm2](https://github.com/advisories/GHSA-mp55-g7pj-rvm2) (CVE-2026-21874) | MODERATE | NiceGUI has Redis connection leak via tab storage causes service degradation | introduced 2.10.0, fixed 3.5.0 | 3.5.0 | 2026-01-08 |
| [GHSA-mhpg-c27v-6mxr](https://github.com/advisories/GHSA-mhpg-c27v-6mxr) (CVE-2026-21873) | HIGH | NiceGUI apps which use \`ui.sub_pages\` vulnerable to zero-click XSS | introduced 2.22.0, fixed 3.5.0 | 3.5.0 | 2026-01-08 |
| [GHSA-m7j5-rq9j-6jj9](https://github.com/advisories/GHSA-m7j5-rq9j-6jj9) (CVE-2026-21872) | MODERATE | NiceGUI apps are vulnerable to XSS which uses \`ui.sub_pages\` and render arbitrary user-provided links | introduced 2.22.0, fixed 3.5.0 | 3.5.0 | 2026-01-08 |
| [GHSA-7grm-h62g-5m97](https://github.com/advisories/GHSA-7grm-h62g-5m97) (CVE-2026-21871) | MODERATE | NiceGUI is vulnerable to XSS via Unescaped URL in ui.navigate.history.push() / replace() | introduced 2.13.0, fixed 3.5.0 | 3.5.0 | 2026-01-08 |
| [GHSA-hxp3-63hc-5366](https://github.com/advisories/GHSA-hxp3-63hc-5366) (CVE-2025-66645) | HIGH | NiceGUI has a path traversal in app.add_media_files() allows arbitrary file read | introduced 0, fixed 3.4.0 | 3.4.0 | 2025-12-09 |
| [GHSA-2m4f-cg75-76w2](https://github.com/advisories/GHSA-2m4f-cg75-76w2) (CVE-2025-66470) | MODERATE | NiceGUI Stored/Reflected XSS in ui.interactive_image via unsanitized SVG content | introduced 0, fixed 3.4.0 | 3.4.0 | 2025-12-08 |
| [GHSA-72qc-wxch-74mg](https://github.com/advisories/GHSA-72qc-wxch-74mg) (CVE-2025-66469) | MODERATE | NiceGUI Reflected XSS in ui.add_css, ui.add_scss, and ui.add_sass via Style Injection | introduced 0, fixed 3.4.0 | 3.4.0 | 2025-12-08 |
| [GHSA-8c95-hpq2-w46f](https://github.com/advisories/GHSA-8c95-hpq2-w46f) (CVE-2025-53354) | MODERATE | NiceGUI has a Reflected XSS | introduced 0, fixed 3.0.0 | 3.0.0 | 2025-10-03 |
| [GHSA-v6jv-p6r8-j78w](https://github.com/advisories/GHSA-v6jv-p6r8-j78w) (CVE-2025-21618) | HIGH | NiceGUI On Air authentication issue | introduced 0, fixed 2.9.1 | 2.9.1 | 2025-01-06 |
| [GHSA-mwc7-64wg-pgvj](https://github.com/advisories/GHSA-mwc7-64wg-pgvj) (CVE-2024-32005) | HIGH | NiceGUI allows potential access to local file system | introduced 1.4.6, fixed 1.4.21 | 1.4.21 | 2024-04-12 |
