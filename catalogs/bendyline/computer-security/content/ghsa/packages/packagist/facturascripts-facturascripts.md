---
id: "ghsa-package-packagist-facturascripts-facturascripts"
title: "facturascripts/facturascripts"
aliases:
  - "Packagist/facturascripts/facturascripts"
  - "facturascripts/facturascripts (Packagist)"
  - "pkg:composer/facturascripts/facturascripts"
  - "facturascripts"
ghsaPackage:
  ecosystem: "Packagist"
  name: "facturascripts/facturascripts"
  advisories: 30
  critical: 5
  low: 3
  high: 10
  moderate: 12
  latest: "2026-07-14"
---

# facturascripts/facturascripts

Security advisories reviewed by GitHub for the Packagist package facturascripts/facturascripts: 30 advisories (5 critical, 10 high, 12 moderate, 3 low), most recently published 2026-07-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=facturascripts%2Ffacturascripts>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hgjx-r89m-m7v4](https://github.com/advisories/GHSA-hgjx-r89m-m7v4) (CVE-2026-77526) | CRITICAL | FacturaScripts: Path traversal in UploadedFile:\:move() via getClientOriginalName() — arbitrary file write outside MyFiles/ leading to RCE | introduced 2025, fixed 2026.3 | 2026.3 | 2026-07-14 |
| [GHSA-3x7p-v8hj-xh5m](https://github.com/advisories/GHSA-3x7p-v8hj-xh5m) (CVE-2026-45710) | LOW | FacturaScripts: Stored XSS in WidgetVariante and WidgetSubcuenta modal lists via HTML-attribute decoding of \`Tools:\:noHtml\`-escaped quotes inside \`onclick=\` | introduced 0, fixed 2026.2 | 2026.2 | 2026-07-14 |
| [GHSA-2p5x-4jr6-x5jg](https://github.com/advisories/GHSA-2p5x-4jr6-x5jg) (CVE-2026-45263) | HIGH | FacturaScripts: CSV formula injection in CSVExport allows authenticated low-priv users to plant payloads that execute when an admin opens the export | introduced 0, fixed 2026.2 | 2026.2 | 2026-07-14 |
| [GHSA-cv65-7cg8-r623](https://github.com/advisories/GHSA-cv65-7cg8-r623) (CVE-2026-45693) | HIGH | FacturaScripts: Unauthenticated Path Traversal in Static File Controllers Reads Private MyFiles Documents | introduced 0, last_affected 2026.2 |  | 2026-07-14 |
| [GHSA-5qmh-x653-g8qj](https://github.com/advisories/GHSA-5qmh-x653-g8qj) (CVE-2026-45262) | CRITICAL | FacturaScripts: Authenticated SQL injection in the FacturaScripts REST API filter parameter via parenthesis bypass in \`Where:\:sqlColumn\` | introduced 0, fixed 2026.2 | 2026.2 | 2026-07-14 |
| [GHSA-c67f-gmxw-mj93](https://github.com/advisories/GHSA-c67f-gmxw-mj93) (CVE-2026-47677) | CRITICAL | FacturaScripts: Account takeover of any 2FA-enabled user | introduced 0, fixed 2026.3 | 2026.3 | 2026-07-13 |
| [GHSA-vf3q-frmr-vrr9](https://github.com/advisories/GHSA-vf3q-frmr-vrr9) (CVE-2026-42879) | MODERATE | FacturaScripts Vulnerable to Authenticated Remote Code Execution (RCE) via GIF Image Upload in Product Images | introduced 0, last_affected 2025.81 |  | 2026-05-07 |
| [GHSA-vrxf-vrc4-22p7](https://github.com/advisories/GHSA-vrxf-vrc4-22p7) (CVE-2026-42878) | MODERATE | FacturaScripts Vulnerable to Unauthenticated phpinfo() Disclosure via Installer Endpoint | introduced 2026, last_affected 2026.1 |  | 2026-05-07 |
| [GHSA-r736-2678-fcrx](https://github.com/advisories/GHSA-r736-2678-fcrx) (CVE-2026-42877) | MODERATE | FacturaScripts vulnerable to stored XSS via product reference in sales/purchases | introduced 0, last_affected 2025.92 |  | 2026-05-07 |
| [GHSA-gq5c-rw37-g46c](https://github.com/advisories/GHSA-gq5c-rw37-g46c) (CVE-2026-27964) | LOW | FacturaScripts vulnerable to Reflected Cross-Site Scripting (XSS) via Cookie Manipulation | introduced 0, fixed 2025.8 | 2025.8 | 2026-05-07 |
| [GHSA-gq5c-rw37-g46c](https://github.com/advisories/GHSA-gq5c-rw37-g46c) (CVE-2026-27964) | LOW | FacturaScripts vulnerable to Reflected Cross-Site Scripting (XSS) via Cookie Manipulation | introduced 2025.11, fixed 2025.81 | 2025.81 | 2026-05-07 |
| [GHSA-q7f2-rv22-2xgr](https://github.com/advisories/GHSA-q7f2-rv22-2xgr) (CVE-2026-27892) | MODERATE | FacturaScripts Vulnerable to Unstripped Image Metadata (EXIF) Leakage via Library Module File Upload/Download | introduced 0, fixed 2026 | 2026 | 2026-05-07 |
| [GHSA-3pgc-xqg9-cfr6](https://github.com/advisories/GHSA-3pgc-xqg9-cfr6) (CVE-2026-27891) | HIGH | FacturaScripts Vulnerable to Remote Code Execution (RCE) via Zip Slip in Plugin Upload Mechanism | introduced 0, last_affected 2025.71 |  | 2026-05-07 |
| [GHSA-pp79-hqv6-vmc3](https://github.com/advisories/GHSA-pp79-hqv6-vmc3) (CVE-2026-32699) | MODERATE | FacturaScripts has Insecure Parameter Handling: Unauthorized Modification of Immutable 'nick' Field | introduced 0, last_affected 2024.92.x-dev |  | 2026-04-28 |
| [GHSA-pqqg-5f4f-8952](https://github.com/advisories/GHSA-pqqg-5f4f-8952) (CVE-2026-25514) | HIGH | FacturaScripts has SQL Injection in Autocomplete Actions | introduced 0, fixed 2025.81 | 2025.81 | 2026-02-03 |
| [GHSA-cjfx-qhwm-hf99](https://github.com/advisories/GHSA-cjfx-qhwm-hf99) (CVE-2026-25513) | HIGH | FacturaScripts has SQL Injection in API ORDER BY Clause | introduced 0, fixed 2025.81 | 2025.81 | 2026-02-03 |
| [GHSA-4v7v-7v7r-3r5h](https://github.com/advisories/GHSA-4v7v-7v7r-3r5h) (CVE-2026-23997) | HIGH | FacturaScripts has Stored Cross-Site Scripting (XSS) in "Observations" field via History View | introduced 0, last_affected 2025.71 |  | 2026-02-02 |
| [GHSA-g6w2-q45f-xrp4](https://github.com/advisories/GHSA-g6w2-q45f-xrp4) (CVE-2026-23476) | MODERATE | FacturaScripts is Vulnerable to Reflected XSS | introduced 0, fixed 2025.81 | 2025.81 | 2026-02-02 |
| [GHSA-2267-xqcf-gw2m](https://github.com/advisories/GHSA-2267-xqcf-gw2m) (CVE-2025-69210) | HIGH | FacturaScripts is Vulnerable to Stored Cross-Site Scripting (XSS) via XML File Upload | introduced 0, fixed 2025.7 | 2025.7 | 2025-12-30 |
| [GHSA-2267-xqcf-gw2m](https://github.com/advisories/GHSA-2267-xqcf-gw2m) (CVE-2025-69210) | HIGH | FacturaScripts is Vulnerable to Stored Cross-Site Scripting (XSS) via XML File Upload | versions 2025.11 |  | 2025-12-30 |
| [GHSA-2267-xqcf-gw2m](https://github.com/advisories/GHSA-2267-xqcf-gw2m) (CVE-2025-69210) | HIGH | FacturaScripts is Vulnerable to Stored Cross-Site Scripting (XSS) via XML File Upload | versions 2025.41 |  | 2025-12-30 |
| [GHSA-2267-xqcf-gw2m](https://github.com/advisories/GHSA-2267-xqcf-gw2m) (CVE-2025-69210) | HIGH | FacturaScripts is Vulnerable to Stored Cross-Site Scripting (XSS) via XML File Upload | versions 2025.43 |  | 2025-12-30 |
| [GHSA-fp76-f299-v3hj](https://github.com/advisories/GHSA-fp76-f299-v3hj) (CVE-2022-2065) | MODERATE | Cross-site Scripting in FacturaScripts | introduced 0, fixed 2022.06 | 2022.06 | 2022-06-14 |
| [GHSA-h6wm-mr85-4h9g](https://github.com/advisories/GHSA-h6wm-mr85-4h9g) (CVE-2022-2066) | MODERATE | Cross site scripting in facturascripts | introduced 0, fixed 2022.06 | 2022.06 | 2022-06-14 |
| [GHSA-j8c7-3jpq-8985](https://github.com/advisories/GHSA-j8c7-3jpq-8985) (CVE-2022-2016) | MODERATE | Cross-site Scripting in FacturaScripts | introduced 0, last_affected 2022.08 |  | 2022-06-10 |
| [GHSA-r7jw-mg27-j839](https://github.com/advisories/GHSA-r7jw-mg27-j839) (CVE-2022-1988) | MODERATE | Cross-site Scripting in FacturaScripts | introduced 0, last_affected 2022.08 |  | 2022-06-04 |
| [GHSA-vjq3-x3f2-fvxq](https://github.com/advisories/GHSA-vjq3-x3f2-fvxq) (CVE-2022-1715) | CRITICAL | Account takeover in facturascripts | introduced 0, fixed 2022.08 | 2022.08 | 2022-05-14 |
| [GHSA-6465-r752-2h8v](https://github.com/advisories/GHSA-6465-r752-2h8v) (CVE-2022-1682) | MODERATE | Cross-site Scripting in facturascripts | introduced 0, fixed 2022.08 | 2022.08 | 2022-05-13 |
| [GHSA-m8gv-gvhf-7rhp](https://github.com/advisories/GHSA-m8gv-gvhf-7rhp) (CVE-2022-1571) | MODERATE | Cross-site Scripting in FacturaScripts | introduced 0, fixed 2022.07 | 2022.07 | 2022-05-05 |
| [GHSA-p3w3-4ppm-c3f6](https://github.com/advisories/GHSA-p3w3-4ppm-c3f6) (CVE-2022-1514) | CRITICAL | Cross site scripting in FacturaScripts | introduced 0, fixed 2022.06 | 2022.06 | 2022-04-29 |
