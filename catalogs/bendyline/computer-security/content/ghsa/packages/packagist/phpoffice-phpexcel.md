---
id: "ghsa-package-packagist-phpoffice-phpexcel"
title: "phpoffice/phpexcel"
aliases:
  - "Packagist/phpoffice/phpexcel"
  - "phpoffice/phpexcel (Packagist)"
  - "pkg:composer/phpoffice/phpexcel"
  - "phpexcel"
ghsaPackage:
  ecosystem: "Packagist"
  name: "phpoffice/phpexcel"
  advisories: 23
  moderate: 11
  high: 12
  latest: "2025-02-03"
---

# phpoffice/phpexcel

Security advisories reviewed by GitHub for the Packagist package phpoffice/phpexcel: 23 advisories (12 high, 11 moderate), most recently published 2025-02-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=phpoffice%2Fphpexcel>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r57h-547h-w24f](https://github.com/advisories/GHSA-r57h-547h-w24f) (CVE-2025-23210) | MODERATE | PhpSpreadsheet allows bypassing of XSS sanitizer using the javascript protocol and special characters | introduced 0, last_affected 1.8.2 |  | 2025-02-03 |
| [GHSA-79xx-vf93-p7cx](https://github.com/advisories/GHSA-79xx-vf93-p7cx) (CVE-2025-22131) | MODERATE | Cross-Site Scripting (XSS) vulnerability in generateNavigation() function in PhpSpreadsheet | introduced 0, last_affected 1.8.2 |  | 2025-01-21 |
| [GHSA-q9jv-mm3r-j47r](https://github.com/advisories/GHSA-q9jv-mm3r-j47r) (CVE-2024-56412) | MODERATE | PhpSpreadsheet allows bypass XSS sanitizer using the javascript protocol and special characters | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-hwcp-2h35-p66w](https://github.com/advisories/GHSA-hwcp-2h35-p66w) (CVE-2024-56411) | MODERATE | PhpSpreadsheet has a Cross-Site Scripting (XSS) vulnerability of the hyperlink base in the HTML page header | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-wv23-996v-q229](https://github.com/advisories/GHSA-wv23-996v-q229) (CVE-2024-56410) | MODERATE | PhpSpreadsheet has a Cross-Site Scripting (XSS) vulnerability in custom properties | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-j2xg-cjcx-4677](https://github.com/advisories/GHSA-j2xg-cjcx-4677) (CVE-2024-56409) | HIGH | PhpSpreadsheet allows unauthorized Reflected XSS in Currency.php file | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-c6fv-7vh8-2rhr](https://github.com/advisories/GHSA-c6fv-7vh8-2rhr) (CVE-2024-56366) | HIGH | PhpSpreadsheet allows unauthorized Reflected XSS in the Accounting.php file | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-jmpx-686v-c3wx](https://github.com/advisories/GHSA-jmpx-686v-c3wx) (CVE-2024-56365) | HIGH | PhpSpreadsheet allows unauthorized Reflected XSS in the constructor of the Downloader class | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-x88g-h956-m5xg](https://github.com/advisories/GHSA-x88g-h956-m5xg) (CVE-2024-56408) | HIGH | PhpSpreadsheet allows unauthorized Reflected XSS in \`Convert-Online.php\` file | introduced 0, last_affected 1.8.2 |  | 2025-01-03 |
| [GHSA-7cc9-j4mv-vcjp](https://github.com/advisories/GHSA-7cc9-j4mv-vcjp) (CVE-2024-48917) | HIGH | XXE in PHPSpreadsheet's XLSX reader | introduced 0, last_affected 1.8.2 |  | 2024-11-18 |
| [GHSA-jw4x-v69f-hh5w](https://github.com/advisories/GHSA-jw4x-v69f-hh5w) (CVE-2024-47873) | HIGH | XmlScanner bypass leads to XXE | introduced 0, last_affected 1.8.2 |  | 2024-11-18 |
| [GHSA-3m9x-2qfj-xvq4](https://github.com/advisories/GHSA-3m9x-2qfj-xvq4) (CVE-2015-3542) | HIGH | PHPExcel XXE Vulnerability | introduced 0, fixed 1.8.1 | 1.8.1 | 2024-11-07 |
| [GHSA-6hwr-6v2f-3m88](https://github.com/advisories/GHSA-6hwr-6v2f-3m88) (CVE-2024-45293) | HIGH | XXE in PHPSpreadsheet's XLSX reader | introduced 0, last_affected 1.8.2 |  | 2024-10-07 |
| [GHSA-r8w8-74ww-j4wh](https://github.com/advisories/GHSA-r8w8-74ww-j4wh) (CVE-2024-45292) | MODERATE | PhpSpreadsheet HTML writer is vulnerable to Cross-Site Scripting via JavaScript hyperlinks | introduced 0, last_affected 1.8.2 |  | 2024-10-07 |
| [GHSA-w9xv-qf98-ccq4](https://github.com/advisories/GHSA-w9xv-qf98-ccq4) (CVE-2024-45291) | MODERATE | PhpSpreadsheet allows absolute path traversal and Server-Side Request Forgery in HTML writer when embedding images is enabled | introduced 0, last_affected 1.8.2 |  | 2024-10-07 |
| [GHSA-5gpr-w2p5-6m37](https://github.com/advisories/GHSA-5gpr-w2p5-6m37) (CVE-2024-45290) | HIGH | PhpSpreadsheet allows absolute path traversal and Server-Side Request Forgery when opening XLSX file | introduced 0, last_affected 1.8.2 |  | 2024-10-07 |
| [GHSA-v66g-p9x6-v98p](https://github.com/advisories/GHSA-v66g-p9x6-v98p) (CVE-2024-45060) | MODERATE | PhpSpreadsheet has an Unauthenticated Cross-Site-Scripting (XSS) in sample file | introduced 0, last_affected 1.8.2 |  | 2024-10-07 |
| [GHSA-ghg6-32f9-2jp7](https://github.com/advisories/GHSA-ghg6-32f9-2jp7) (CVE-2024-45048) | HIGH | XXE in PHPSpreadsheet encoding is returned | introduced 0, last_affected 1.8.2 |  | 2024-08-29 |
| [GHSA-wgmf-q9vr-vww6](https://github.com/advisories/GHSA-wgmf-q9vr-vww6) (CVE-2024-45046) | MODERATE | PhpSpreadsheet HTML writer is vulnerable to Cross-Site Scripting via style information | introduced 0, last_affected 1.8.2 |  | 2024-08-29 |
| [GHSA-28rm-rj57-qjpv](https://github.com/advisories/GHSA-28rm-rj57-qjpv) (CVE-2014-2054) | MODERATE | PHPExcel vulnerable to XXE attacks through libxml | introduced 0, fixed 1.8.0 | 1.8.0 | 2022-05-17 |
| [GHSA-4mqv-gcr3-pff9](https://github.com/advisories/GHSA-4mqv-gcr3-pff9) (CVE-2020-7776) | MODERATE | Cross-site scripting in phpoffice/phpspreadsheet | introduced 0, last_affected 1.8.2 |  | 2021-05-06 |
| [GHSA-vvwv-h69m-wg6f](https://github.com/advisories/GHSA-vvwv-h69m-wg6f) (CVE-2019-12331) | HIGH | XXE in PHPSpreadsheet due to incomplete fix for previous encoding issue | introduced 0, last_affected 1.8.2 |  | 2019-11-20 |
| [GHSA-xcrg-29h7-h4cj](https://github.com/advisories/GHSA-xcrg-29h7-h4cj) (CVE-2018-19277) | HIGH | XXE in PHPSpreadsheet due to encoding issue | introduced 0, fixed 1.8.2 | 1.8.2 | 2019-11-20 |
