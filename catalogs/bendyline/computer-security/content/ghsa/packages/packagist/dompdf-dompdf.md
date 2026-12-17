---
id: "ghsa-package-packagist-dompdf-dompdf"
title: "dompdf/dompdf"
aliases:
  - "Packagist/dompdf/dompdf"
  - "dompdf/dompdf (Packagist)"
  - "pkg:composer/dompdf/dompdf"
  - "dompdf"
ghsaPackage:
  ecosystem: "Packagist"
  name: "dompdf/dompdf"
  advisories: 20
  moderate: 10
  low: 2
  critical: 5
  high: 3
  latest: "2026-07-22"
---

# dompdf/dompdf

Security advisories reviewed by GitHub for the Packagist package dompdf/dompdf: 20 advisories (5 critical, 3 high, 10 moderate, 2 low), most recently published 2026-07-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=dompdf%2Fdompdf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j8qw-6jw8-r297](https://github.com/advisories/GHSA-j8qw-6jw8-r297) (CVE-2026-59943) | MODERATE | Dompdf: Embedded SVG images can leak existence of files and directories within the filesystem | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-f5gf-2cj8-52g2](https://github.com/advisories/GHSA-f5gf-2cj8-52g2) (CVE-2026-59942) | MODERATE | Dompdf: Denial of Service (DoS) via Resource Exhaustion using Oversized Image Bitmaps | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-8hg6-c449-896m](https://github.com/advisories/GHSA-8hg6-c449-896m) (CVE-2026-59941) | MODERATE | Dompdf: Uncontrolled resource consumption based on declared BMP dimensions | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-cx96-42px-69fm](https://github.com/advisories/GHSA-cx96-42px-69fm) (CVE-2026-56722) | MODERATE | Dompdf: Local file read due to improper file path validation in SVG images encoded as data-URI | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-7x2p-4jvh-6384](https://github.com/advisories/GHSA-7x2p-4jvh-6384) (CVE-2026-55555) | LOW | Dompdf: File existence oracle via font-face stylesheet declaration | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-wvh6-f5jh-8gw4](https://github.com/advisories/GHSA-wvh6-f5jh-8gw4) (CVE-2026-55554) | LOW | Dompdf: Chroot Validation Bypass | introduced 0, fixed 3.1.6 | 3.1.6 | 2026-07-22 |
| [GHSA-3vjh-xrhf-v9xh](https://github.com/advisories/GHSA-3vjh-xrhf-v9xh) (CVE-2021-3902) | CRITICAL | Improper Restriction of XML External Entity Reference in dompdf/dompdf | introduced 0, fixed 2.0.0 | 2.0.0 | 2024-11-15 |
| [GHSA-577p-7j7h-2jgf](https://github.com/advisories/GHSA-577p-7j7h-2jgf) (CVE-2021-3838) | CRITICAL | Deserialization of Untrusted Data in dompdf/dompdf | introduced 0, fixed 2.0.0 | 2.0.0 | 2024-11-15 |
| [GHSA-3qx2-6f78-w2j2](https://github.com/advisories/GHSA-3qx2-6f78-w2j2) (CVE-2023-50262) | MODERATE | Denial of service caused by infinite recursion when parsing SVG images | introduced 0, fixed 2.0.4 | 2.0.4 | 2023-12-13 |
| [GHSA-56gj-mvh6-rp75](https://github.com/advisories/GHSA-56gj-mvh6-rp75) (CVE-2023-24813) | CRITICAL | URI validation failure on SVG parsing. Bypass of CVE-2023-23924 | introduced 2.0.2, fixed 2.0.3; versions 2.0.2 | 2.0.3 | 2023-02-07 |
| [GHSA-3cw5-7cxw-v5qg](https://github.com/advisories/GHSA-3cw5-7cxw-v5qg) (CVE-2023-23924) | CRITICAL | Dompdf vulnerable to URI validation failure on SVG parsing | introduced 0, fixed 2.0.2 | 2.0.2 | 2023-02-01 |
| [GHSA-6x28-7h8c-chx4](https://github.com/advisories/GHSA-6x28-7h8c-chx4) (CVE-2022-41343) | HIGH | Dompdf allows remote file inclusion because URI validation failure does not halt font registration | introduced 0, fixed 2.0.1 | 2.0.1 | 2022-09-26 |
| [GHSA-5qj8-6xxj-hp9h](https://github.com/advisories/GHSA-5qj8-6xxj-hp9h) (CVE-2022-2400) | MODERATE | Dompdf before v2.0.0 vulnerable to chroot check bypass | introduced 0, fixed 2.0.0 | 2.0.0 | 2022-07-19 |
| [GHSA-pf6p-25r2-fx45](https://github.com/advisories/GHSA-pf6p-25r2-fx45) (CVE-2022-0085) | MODERATE | Server-Side Request Forgery in dompdf/dompdf | introduced 0, fixed 2.0.0 | 2.0.0 | 2022-06-29 |
| [GHSA-jjwj-w3gc-gcw4](https://github.com/advisories/GHSA-jjwj-w3gc-gcw4) (CVE-2014-5013) | HIGH | DOMPDF Remote Code Execution | introduced 0.6, fixed 0.6.2 | 0.6.2 | 2022-05-17 |
| [GHSA-jwf8-mjj8-r8hq](https://github.com/advisories/GHSA-jwf8-mjj8-r8hq) (CVE-2014-5011) | MODERATE | DOMPDF Information Disclosure | introduced 0.6, fixed 0.6.2 | 0.6.2 | 2022-05-17 |
| [GHSA-q83c-64c9-c42m](https://github.com/advisories/GHSA-q83c-64c9-c42m) (CVE-2014-5012) | MODERATE | DOMPDF denial of service vulnerability | introduced 0.6, fixed 0.6.2 | 0.6.2 | 2022-05-17 |
| [GHSA-48r9-4v93-x4wh](https://github.com/advisories/GHSA-48r9-4v93-x4wh) (CVE-2010-4879) | HIGH | DOMPDF Remote File Inclusion Vulnerability | introduced 0.6, fixed 0.6.1 | 0.6.1 | 2022-05-17 |
| [GHSA-qr6q-w4gj-3865](https://github.com/advisories/GHSA-qr6q-w4gj-3865) (CVE-2014-2383) | MODERATE | DOMPDF Arbitrary File Read | introduced 0.6.0, fixed 0.6.1 | 0.6.1 | 2022-05-14 |
| [GHSA-x752-qjv4-c4hc](https://github.com/advisories/GHSA-x752-qjv4-c4hc) (CVE-2022-28368) | CRITICAL | Remote code injection in dompdf/dompdf | introduced 0, fixed 1.2.1 | 1.2.1 | 2022-04-04 |
