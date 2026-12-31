---
id: "ghsa-package-packagist-librenms-librenms"
title: "librenms/librenms"
aliases:
  - "Packagist/librenms/librenms"
  - "librenms/librenms (Packagist)"
  - "pkg:composer/librenms/librenms"
  - "librenms"
ghsaPackage:
  ecosystem: "Packagist"
  name: "librenms/librenms"
  advisories: 109
  moderate: 58
  high: 40
  low: 6
  critical: 5
  latest: "2026-12-29"
---

# librenms/librenms

Security advisories reviewed by GitHub for the Packagist package librenms/librenms: 109 advisories (5 critical, 40 high, 58 moderate, 6 low), most recently published 2026-12-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=librenms%2Flibrenms>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c6fm-453r-fqww](https://github.com/advisories/GHSA-c6fm-453r-fqww) (CVE-2026-161964) | MODERATE | LibreNMS: Stored XSS in device SLAs list view via IP SLA tag/owner | introduced 0, fixed 26.11.0 | 26.11.0 | 2026-12-29 |
| [GHSA-7w8c-qgxg-m7jx](https://github.com/advisories/GHSA-7w8c-qgxg-m7jx) | HIGH | LibreNMS — Stored XSS via SNMP/Syslog Data in Legacy Templates | introduced 0, fixed 26.5.0 | 26.5.0 | 2026-08-26 |
| [GHSA-7gww-x7fh-jf9j](https://github.com/advisories/GHSA-7gww-x7fh-jf9j) | HIGH | LibreNMS: SSRF-driven stored XSS via Oxidized API response fields in device showconfig page | introduced 0, fixed 26.7.0 | 26.7.0 | 2026-08-18 |
| [GHSA-7cj5-v4pp-v632](https://github.com/advisories/GHSA-7cj5-v4pp-v632) | MODERATE | LibreNMS: Stored XSS via graph_descr admin config settings echoed without escaping to all authenticated users | introduced 0, fixed 26.7.0 | 26.7.0 | 2026-08-18 |
| [GHSA-jf24-8g2h-2wg7](https://github.com/advisories/GHSA-jf24-8g2h-2wg7) | MODERATE | LibreNMS Vulnerable to Remote Code Execution via AboutController | introduced 0, fixed 26.5.0 | 26.5.0 | 2026-08-18 |
| [GHSA-c9fv-cgmm-2wg7](https://github.com/advisories/GHSA-c9fv-cgmm-2wg7) (CVE-2026-55182) | HIGH | LibreNMS Vulnerable to Remote Code Execution by Signal Alert Transportation module | introduced 21.6.0, fixed 26.5.0 | 26.5.0 | 2026-08-18 |
| [GHSA-jmqm-f8q4-v7wx](https://github.com/advisories/GHSA-jmqm-f8q4-v7wx) (CVE-2026-45694) | MODERATE | LibreNMS: Reflected XSS via Proxmox instance/vmid GET parameters injected into document.title JavaScript assignment | introduced 0, fixed 26.5.0 | 26.5.0 | 2026-08-12 |
| [GHSA-5gm9-622f-qcg5](https://github.com/advisories/GHSA-5gm9-622f-qcg5) (CVE-2026-2728) | LOW | LibreNMS: Cross-Site Scripting in ShowConfigController | introduced 25.12.0, fixed 26.3.0 | 26.3.0 | 2026-05-18 |
| [GHSA-7549-ggpq-22w8](https://github.com/advisories/GHSA-7549-ggpq-22w8) (withdrawn) | HIGH | Duplicate Advisory: LibreNMS is Vulnerable to Remote Code Execution by Arbitrary File Write | introduced 0, fixed 26.3.0 | 26.3.0 | 2026-04-13 |
| [GHSA-rp7w-624x-95qv](https://github.com/advisories/GHSA-rp7w-624x-95qv) (withdrawn) | MODERATE | Duplicate Advisory: LibreNMS affected by an authenticated Cross-site Scripting vulnerability on the showconfig page | introduced 0, fixed 26.3.0 | 26.3.0 | 2026-04-13 |
| [GHSA-pr3g-phhr-h8fh](https://github.com/advisories/GHSA-pr3g-phhr-h8fh) (CVE-2026-6204) | HIGH | LibreNMS is Vulnerable to Remote Code Execution by Arbitrary File Write | introduced 1.48, fixed 26.3.0 | 26.3.0 | 2026-03-26 |
| [GHSA-79q9-wc6p-cf92](https://github.com/advisories/GHSA-79q9-wc6p-cf92) (CVE-2026-26990) | HIGH | LibreNMS has a Time-Based Blind SQL Injection in address-search.inc.php | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-6xmx-xr9p-58p7](https://github.com/advisories/GHSA-6xmx-xr9p-58p7) (CVE-2026-26989) | MODERATE | LibreNMS has a Stored XSS in Alert Rule | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-h3rv-q4rq-pqcv](https://github.com/advisories/GHSA-h3rv-q4rq-pqcv) (CVE-2026-26988) | HIGH | LibreNMS: SQL Injection in ajax_table.php spreads through a covert data stream. | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-fqx6-693c-f55g](https://github.com/advisories/GHSA-fqx6-693c-f55g) (CVE-2026-27016) | MODERATE | LibreNMS has a Stored XSS in Custom OID - unit parameter missing strip_tags() | introduced 24.10.0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-93fx-g747-695x](https://github.com/advisories/GHSA-93fx-g747-695x) (CVE-2026-26992) | MODERATE | LibreNMS /port-groups name Stored Cross-Site Scripting | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-5pqf-54qp-32wx](https://github.com/advisories/GHSA-5pqf-54qp-32wx) (CVE-2026-26991) | MODERATE | LibreNMS /device-groups name Stored Cross-Site Scripting | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-gqx7-99jw-6fpr](https://github.com/advisories/GHSA-gqx7-99jw-6fpr) (CVE-2026-26987) | MODERATE | LibreNMS affected by reflected xss via email field | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-02-18 |
| [GHSA-qp2j-v5jg-hg68](https://github.com/advisories/GHSA-qp2j-v5jg-hg68) (CVE-2020-36947) | HIGH | LibreNMS contains an authenticated SQL Injection vulnerability | introduced 0, last_affected 1.46 |  | 2026-01-27 |
| [GHSA-c89f-8g7g-59wj](https://github.com/advisories/GHSA-c89f-8g7g-59wj) (CVE-2025-68614) | MODERATE | LibreNMS Alert Rule API Cross-Site Scripting Vulnerability | introduced 0, fixed 25.12.0 | 25.12.0 | 2025-12-23 |
| [GHSA-6pmj-xjxp-p8g9](https://github.com/advisories/GHSA-6pmj-xjxp-p8g9) (CVE-2025-65093) | MODERATE | LibreNMS is vulnerable to SQL Injection (Boolean-Based Blind) in hostname parameter in ajax_output.php endpoint | introduced 0, fixed 25.11.0 | 25.11.0 | 2025-11-18 |
| [GHSA-5mrf-j8v6-f45g](https://github.com/advisories/GHSA-5mrf-j8v6-f45g) (CVE-2025-65014) | LOW | LibreNMS has Weak Password Policy | introduced 0, fixed 25.11.0 | 25.11.0 | 2025-11-18 |
| [GHSA-j8cq-7f6p-256x](https://github.com/advisories/GHSA-j8cq-7f6p-256x) (CVE-2025-65013) | MODERATE | LibreNMS vulnerable to Reflected Cross-Site Scripting (XSS) in endpoint \`/maps/nodeimage\` parameter \`Image Name\` | introduced 0, fixed 25.11.0 | 25.11.0 | 2025-11-18 |
| [GHSA-6g2v-66ch-6xmh](https://github.com/advisories/GHSA-6g2v-66ch-6xmh) (CVE-2025-62412) | LOW | LibreNMS alert-rules has a Cross-Site Scripting Vulnerability | introduced 0, fixed 25.10.0 | 25.10.0 | 2025-10-16 |
| [GHSA-frc6-pwgr-c28w](https://github.com/advisories/GHSA-frc6-pwgr-c28w) (CVE-2025-62411) | MODERATE | LibreNMS has a Stored XSS vulnerability in its Alert Transport name field | introduced 0, fixed 25.10.0 | 25.10.0 | 2025-10-16 |
| [GHSA-86rg-8hc8-v82p](https://github.com/advisories/GHSA-86rg-8hc8-v82p) (CVE-2025-62365) | MODERATE | LibreNMS is vulnerable to Reflected-XSS in \`report_this\` function | introduced 0, fixed 25.7.0 | 25.7.0 | 2025-10-13 |
| [GHSA-vxq6-8cwm-wj99](https://github.com/advisories/GHSA-vxq6-8cwm-wj99) (CVE-2025-55296) | MODERATE | LibreNMS allows stored XSS in Alert Template name field | introduced 0, fixed 25.8.0 | 25.8.0 | 2025-08-18 |
| [GHSA-gq96-8w38-hhj2](https://github.com/advisories/GHSA-gq96-8w38-hhj2) (CVE-2025-54138) | HIGH | LibreNMS has Authenticated Remote File Inclusion in ajax_form.php that Allows RCE | introduced 0, fixed 25.7.0 | 25.7.0 | 2025-07-21 |
| [GHSA-hxw5-9cc5-cmw5](https://github.com/advisories/GHSA-hxw5-9cc5-cmw5) (CVE-2025-47931) | LOW | LibreNMS stored Cross-site Scripting vulnerability in poller group name | introduced 0, fixed 25.5.0 | 25.5.0 | 2025-05-19 |
| [GHSA-g84x-g96g-rcjc](https://github.com/advisories/GHSA-g84x-g96g-rcjc) (CVE-2025-23201) | MODERATE | Librenms has a reflected XSS on error alert | introduced 0, fixed 24.11.0 | 24.11.0 | 2025-01-16 |
| [GHSA-c66p-64fj-jmc2](https://github.com/advisories/GHSA-c66p-64fj-jmc2) (CVE-2025-23200) | MODERATE | LibreNMS Misc Section Stored Cross-site Scripting vulnerability | introduced 23.9.0, fixed 24.11.0 | 24.11.0 | 2025-01-16 |
| [GHSA-27vf-3g4f-6jp7](https://github.com/advisories/GHSA-27vf-3g4f-6jp7) (CVE-2025-23199) | MODERATE | LibreNMS Ports Stored Cross-site Scripting vulnerability | introduced 0, fixed 24.11.0 | 24.11.0 | 2025-01-16 |
| [GHSA-pm8j-3v64-92cq](https://github.com/advisories/GHSA-pm8j-3v64-92cq) (CVE-2025-23198) | MODERATE | LibreNMS Display Name Stored Cross-site Scripting vulnerability | introduced 24.9.0, fixed 24.11.0 | 24.11.0 | 2025-01-16 |
| [GHSA-2f4w-6mc7-4w78](https://github.com/advisories/GHSA-2f4w-6mc7-4w78) (CVE-2024-56144) | MODERATE | LibreNMS Display Name 2 Stored Cross-site Scripting vulnerability | introduced 24.11.10, fixed 24.12.0; versions 24.11.10 | 24.12.0 | 2025-01-16 |
| [GHSA-6c5q-fg3g-qhhv](https://github.com/advisories/GHSA-6c5q-fg3g-qhhv) (CVE-2024-53457) | MODERATE | LibreNMS stored cross-site scripting (XSS) vulnerability in the Device Settings section | introduced 24.9.0, fixed 24.11.0 | 24.11.0 | 2024-12-06 |
| [GHSA-8fh4-942r-jf2g](https://github.com/advisories/GHSA-8fh4-942r-jf2g) (CVE-2024-52526) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/includes/html/pages/device/services.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-x645-6pf9-xwxw](https://github.com/advisories/GHSA-x645-6pf9-xwxw) (CVE-2024-51092) | CRITICAL | LibreNMS has an Authenticated OS Command Injection | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-gv4m-f6fx-859x](https://github.com/advisories/GHSA-gv4m-f6fx-859x) (CVE-2024-51497) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/includes/html/print-customoid.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-28p7-f6h6-3jh3](https://github.com/advisories/GHSA-28p7-f6h6-3jh3) (CVE-2024-51496) | HIGH | LibreNMS has a Reflected XSS ('Cross-site Scripting') in librenms/includes/html/pages/wireless.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-p66q-ppwr-q5j8](https://github.com/advisories/GHSA-p66q-ppwr-q5j8) (CVE-2024-51495) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/includes/html/dev-overview-data.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-7663-37rg-c377](https://github.com/advisories/GHSA-7663-37rg-c377) (CVE-2024-51494) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/app/Http/Controllers/Table/EditPortsController.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-4m5r-w2rq-q54q](https://github.com/advisories/GHSA-4m5r-w2rq-q54q) (CVE-2024-50355) | HIGH | LibreNMS has a Persistent XSS from Insecure Input Sanitization Affects Multiple Endpoints | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-qr8f-5qqg-j3wg](https://github.com/advisories/GHSA-qr8f-5qqg-j3wg) (CVE-2024-50352) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/includes/html/pages/device/overview/services.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-v7w9-63xh-6r3w](https://github.com/advisories/GHSA-v7w9-63xh-6r3w) (CVE-2024-50351) | HIGH | LibreNMS has a Reflected XSS ('Cross-site Scripting') in librenms/includes/functions.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-xh4g-c9p6-5jxg](https://github.com/advisories/GHSA-xh4g-c9p6-5jxg) (CVE-2024-50350) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/app/Http/Controllers/Table/EditPortsController.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-rmr4-x6c9-jc68](https://github.com/advisories/GHSA-rmr4-x6c9-jc68) (CVE-2024-49764) | HIGH | LibreNMS has a Stored XSS ('Cross-site Scripting') in librenms/includes/html/pages/device/capture.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-888j-pjqh-fx58](https://github.com/advisories/GHSA-888j-pjqh-fx58) (CVE-2024-49759) | HIGH | Stored XSS ('Cross-site Scripting') in librenms/includes/html/pages/edituser.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-c86q-rj37-8f85](https://github.com/advisories/GHSA-c86q-rj37-8f85) (CVE-2024-49758) | MODERATE | LibreNMS has a stored XSS in ExamplePlugin with Device's Notes | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-gfwr-xqmj-j27v](https://github.com/advisories/GHSA-gfwr-xqmj-j27v) (CVE-2024-49754) | HIGH | LibreNMS has a stored XSS ('Cross-site Scripting') in librenms/includes/html/pages/api-access.inc.php | introduced 0, fixed 24.10.0 | 24.10.0 | 2024-11-15 |
| [GHSA-x8gm-j36p-fppf](https://github.com/advisories/GHSA-x8gm-j36p-fppf) (CVE-2024-47528) | LOW | LibreNMS vulnerable to Stored Cross-site Scripting via File Upload | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-7f84-28qh-9486](https://github.com/advisories/GHSA-7f84-28qh-9486) (CVE-2024-47523) | MODERATE | LibreNMS has Stored Cross-site Scripting vulnerability in "Alert Transports" feature | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-fc38-2254-48g7](https://github.com/advisories/GHSA-fc38-2254-48g7) (CVE-2024-47524) | HIGH | LibreNMS has Stored Cross-site Scripting vulnerability in "Device Group" Name | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-j2j9-7pr6-xqwv](https://github.com/advisories/GHSA-j2j9-7pr6-xqwv) (CVE-2024-47525) | MODERATE | LibreNMS has Stored Cross-site Scripting vulnerability in "Alert Rules" feature | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-gcgp-q2jq-fw52](https://github.com/advisories/GHSA-gcgp-q2jq-fw52) (CVE-2024-47526) | LOW | LibreNMS has Stored Cross-site Scripting vulnerability in "Alert Templates" feature | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-rwwc-2v8q-gc9v](https://github.com/advisories/GHSA-rwwc-2v8q-gc9v) (CVE-2024-47527) | MODERATE | LibreNMS has Stored Cross-site Scripting vulnerability in "Device Dependencies" feature | introduced 0, fixed 24.9.0 | 24.9.0 | 2024-10-01 |
| [GHSA-jh57-j3vq-h438](https://github.com/advisories/GHSA-jh57-j3vq-h438) (CVE-2024-32480) | HIGH | LibreNMS vulnerable to a Time-Based Blind SQL injection leads to database extraction | introduced 0, fixed 24.4.0 | 24.4.0 | 2024-04-22 |
| [GHSA-72m9-7c8x-pmmw](https://github.com/advisories/GHSA-72m9-7c8x-pmmw) (CVE-2024-32479) | HIGH | LibreNMS uses Improper Sanitization on Service template name leads to Stored XSS | introduced 0, fixed 24.4.0 | 24.4.0 | 2024-04-22 |
| [GHSA-cwx6-cx7x-4q34](https://github.com/advisories/GHSA-cwx6-cx7x-4q34) (CVE-2024-32461) | HIGH | LibreNMS vulnerable to SQL injection time-based leads to database extraction | introduced 0, fixed 24.4.0 | 24.4.0 | 2024-04-22 |
| [GHSA-fpq5-4vwm-78x4](https://github.com/advisories/GHSA-fpq5-4vwm-78x4) (CVE-2023-48294) | MODERATE | LibreNMS has Broken Access control on Graphs Feature | introduced 0, fixed 23.11.0 | 23.11.0 | 2023-11-17 |
| [GHSA-8phr-637g-pxrg](https://github.com/advisories/GHSA-8phr-637g-pxrg) (CVE-2023-48295) | MODERATE | LibreNMS Cross-site Scripting at Device groups Deletion feature | introduced 0, fixed 23.11.0 | 23.11.0 | 2023-11-17 |
| [GHSA-rq42-58qf-v3qx](https://github.com/advisories/GHSA-rq42-58qf-v3qx) (CVE-2023-46745) | MODERATE | LibreNMS vulnerable to rate limiting bypass on login page | introduced 0, fixed 23.11.0 | 23.11.0 | 2023-11-17 |
| [GHSA-mr6h-7x2m-rgmq](https://github.com/advisories/GHSA-mr6h-7x2m-rgmq) (CVE-2023-5591) | HIGH | SQL injection in librenms/librenms | introduced 0, fixed 23.10.0 | 23.10.0 | 2023-10-16 |
| [GHSA-2q8c-gqf4-mg3v](https://github.com/advisories/GHSA-2q8c-gqf4-mg3v) (CVE-2023-5060) | HIGH | Cross site scripting in librenms | introduced 0, fixed 23.9.1 | 23.9.1 | 2023-09-19 |
| [GHSA-57m2-mpc7-gwgx](https://github.com/advisories/GHSA-57m2-mpc7-gwgx) (CVE-2023-4977) | MODERATE | LibreNMS Code Injection vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-5jjm-qp48-qp86](https://github.com/advisories/GHSA-5jjm-qp48-qp86) (CVE-2023-4981) | MODERATE | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-jp3c-g46v-jg2c](https://github.com/advisories/GHSA-jp3c-g46v-jg2c) (CVE-2023-4979) | MODERATE | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-m6jj-fgmh-3p8r](https://github.com/advisories/GHSA-m6jj-fgmh-3p8r) (CVE-2023-4982) | MODERATE | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-qjpw-rg56-jh8v](https://github.com/advisories/GHSA-qjpw-rg56-jh8v) (CVE-2023-4978) | MODERATE | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-qxrq-376q-p39h](https://github.com/advisories/GHSA-qxrq-376q-p39h) (CVE-2023-4980) | MODERATE | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.9.0 | 23.9.0 | 2023-09-15 |
| [GHSA-m6pf-cm3f-7876](https://github.com/advisories/GHSA-m6pf-cm3f-7876) (CVE-2023-4347) | HIGH | LibreNMS Cross-site Scripting vulnerability | introduced 0, fixed 23.8.0 | 23.8.0 | 2023-08-15 |
| [GHSA-264w-gw9g-fhgj](https://github.com/advisories/GHSA-264w-gw9g-fhgj) (CVE-2022-3561) | MODERATE | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-5h77-4245-pg5p](https://github.com/advisories/GHSA-5h77-4245-pg5p) (CVE-2022-3562) | MODERATE | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-cv9g-h8mm-xx5h](https://github.com/advisories/GHSA-cv9g-h8mm-xx5h) (CVE-2022-3525) | HIGH | Deserialization of Untrusted Data in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-f3hw-3h74-wr98](https://github.com/advisories/GHSA-f3hw-3h74-wr98) (CVE-2022-4068) | HIGH | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-qch4-jmf8-xvp7](https://github.com/advisories/GHSA-qch4-jmf8-xvp7) (CVE-2022-4067) | MODERATE | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-r4gq-hv2r-mrf5](https://github.com/advisories/GHSA-r4gq-hv2r-mrf5) (CVE-2022-3516) | MODERATE | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-p55m-g4m3-qmrp](https://github.com/advisories/GHSA-p55m-g4m3-qmrp) (CVE-2022-4069) | MODERATE | Cross-site Scripting in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-x93j-3hh3-6x23](https://github.com/advisories/GHSA-x93j-3hh3-6x23) (CVE-2022-4070) | CRITICAL | Insufficient Session Expiration in librenms/librenms | introduced 0, fixed 22.10.0 | 22.10.0 | 2022-11-20 |
| [GHSA-3jh2-wmv7-m932](https://github.com/advisories/GHSA-3jh2-wmv7-m932) (CVE-2022-3231) | MODERATE | LibreNMS stored Cross-site Scripting via Schedule Maintenance \`Title\` parameter | introduced 0, fixed 22.9.0 | 22.9.0 | 2022-09-18 |
| [GHSA-325v-g5vx-whxc](https://github.com/advisories/GHSA-325v-g5vx-whxc) (CVE-2022-36746) | MODERATE | LibreNMS vulnerable to Cross-Site Scripting (XSS) | introduced 0, fixed 22.7.0 | 22.7.0 | 2022-08-31 |
| [GHSA-5229-94p3-7wwq](https://github.com/advisories/GHSA-5229-94p3-7wwq) (CVE-2022-36745) | MODERATE | LibreNMS vulnerable to Cross-Site Scripting (XSS) | introduced 0, fixed 22.7.0 | 22.7.0 | 2022-08-31 |
| [GHSA-23f2-vgr6-fwv7](https://github.com/advisories/GHSA-23f2-vgr6-fwv7) (CVE-2022-29712) | HIGH | Command injection in librenms | introduced 0, fixed 22.4.0 | 22.4.0 | 2022-06-03 |
| [GHSA-2gqg-2rg7-gh33](https://github.com/advisories/GHSA-2gqg-2rg7-gh33) (CVE-2022-29711) | MODERATE | Cross site scripting in librenms | introduced 0, fixed 22.4.0 | 22.4.0 | 2022-06-03 |
| [GHSA-g5r6-vrmx-9gwj](https://github.com/advisories/GHSA-g5r6-vrmx-9gwj) (CVE-2020-15873) | MODERATE | LibreNMS SQL Injection vulnerability | introduced 0, fixed 1.65.1 | 1.65.1 | 2022-05-24 |
| [GHSA-q5rg-wg7h-73m5](https://github.com/advisories/GHSA-q5rg-wg7h-73m5) (CVE-2019-10665) | CRITICAL | LibreNMS Information Disclosure | introduced 0, last_affected 1.47 |  | 2022-05-24 |
| [GHSA-62q7-qj6g-gvr7](https://github.com/advisories/GHSA-62q7-qj6g-gvr7) (CVE-2018-20434) | CRITICAL | LibreNMS arbitrary OS commands execution | versions 1.46 |  | 2022-05-24 |
| [GHSA-9m82-f3wx-p625](https://github.com/advisories/GHSA-9m82-f3wx-p625) (CVE-2018-18478) | MODERATE | LibreNMS XSS Vulnerability | introduced 0, fixed 1.44 | 1.44 | 2022-05-14 |
| [GHSA-4fwh-r866-pvh9](https://github.com/advisories/GHSA-4fwh-r866-pvh9) (CVE-2018-20678) | HIGH | LibreNMS SQL Injection | introduced 0, fixed 1.65 | 1.65 | 2022-05-14 |
| [GHSA-4ccx-wjqp-5fww](https://github.com/advisories/GHSA-4ccx-wjqp-5fww) (CVE-2017-16759) | MODERATE | LibreNMS Arbitrary File Read | introduced 0, fixed 1.31 | 1.31 | 2022-05-13 |
| [GHSA-vhm6-gw82-6f8j](https://github.com/advisories/GHSA-vhm6-gw82-6f8j) (CVE-2022-0772) | MODERATE | Cross site scripting in LibreNMS | introduced 0, fixed 22.2.2 | 22.2.2 | 2022-02-28 |
| [GHSA-33wf-4crm-2322](https://github.com/advisories/GHSA-33wf-4crm-2322) (CVE-2022-0580) | HIGH | Improper Access Control in librenms | introduced 0, fixed 22.2.0 | 22.2.0 | 2022-02-16 |
| [GHSA-ppfm-rj6p-38q6](https://github.com/advisories/GHSA-ppfm-rj6p-38q6) (CVE-2022-0587) | HIGH | Improper Authorization in librenms | introduced 0, fixed 22.2.0 | 22.2.0 | 2022-02-16 |
| [GHSA-254q-rqmw-vx45](https://github.com/advisories/GHSA-254q-rqmw-vx45) (CVE-2022-0588) | MODERATE | Missing Authorization in librenms/librenms | introduced 0, fixed 22.2.0 | 22.2.0 | 2022-02-16 |
| [GHSA-gj26-g5qf-jrh7](https://github.com/advisories/GHSA-gj26-g5qf-jrh7) (CVE-2022-0589) | MODERATE | Cross-site Scripting in librenms | introduced 0, fixed 22.1.0 | 22.1.0 | 2022-02-16 |
| [GHSA-hxmr-5gv9-6p8v](https://github.com/advisories/GHSA-hxmr-5gv9-6p8v) (CVE-2022-0575) | MODERATE | Cross-site Scripting in librenms | introduced 0, fixed 22.2.0 | 22.2.0 | 2022-02-15 |
| [GHSA-rp34-85x3-3764](https://github.com/advisories/GHSA-rp34-85x3-3764) (CVE-2022-0576) | MODERATE | Cross-site Scripting in librenms | introduced 0, fixed 22.1.0 | 22.1.0 | 2022-02-15 |
| [GHSA-7289-chwj-7h86](https://github.com/advisories/GHSA-7289-chwj-7h86) (CVE-2021-44278) | CRITICAL | Path traversal in librenms/librenms | introduced 0, last_affected 21.11.0 |  | 2021-12-10 |
| [GHSA-5vr6-hm68-5j9p](https://github.com/advisories/GHSA-5vr6-hm68-5j9p) (CVE-2021-44279) | MODERATE | Cross-site Scripting in LibreNMS | introduced 0, last_affected 21.11.0 |  | 2021-12-03 |
| [GHSA-4gwh-2pqx-f5cc](https://github.com/advisories/GHSA-4gwh-2pqx-f5cc) (CVE-2021-44277) | MODERATE | Cross-site Scripting in LibreNMS | introduced 0, last_affected 21.11.0 |  | 2021-12-03 |
| [GHSA-46rx-6jg9-4fh8](https://github.com/advisories/GHSA-46rx-6jg9-4fh8) (CVE-2021-43324) | MODERATE | Cross-site Scripting in LibreNMS | introduced 0, fixed 21.11.0 | 21.11.0 | 2021-11-08 |
| [GHSA-2r2w-jrh2-p4gr](https://github.com/advisories/GHSA-2r2w-jrh2-p4gr) (CVE-2021-31274) | MODERATE | Cross-site Scripting in LibreNMS | introduced 0, fixed 21.3.0 | 21.3.0 | 2021-09-09 |
| [GHSA-3c33-3465-fhx2](https://github.com/advisories/GHSA-3c33-3465-fhx2) (CVE-2020-15877) | HIGH | Exposure of Resource to Wrong Sphere in LibreNMS | introduced 0, fixed 1.65.1 | 1.65.1 | 2021-09-08 |
| [GHSA-h59f-p56g-g75v](https://github.com/advisories/GHSA-h59f-p56g-g75v) (CVE-2020-35700) | HIGH | SQL Injection in librenms | introduced 0, fixed 21.1.0 | 21.1.0 | 2021-05-06 |
| [GHSA-g9xh-3w5g-229r](https://github.com/advisories/GHSA-g9xh-3w5g-229r) (CVE-2019-10671) | HIGH | SQL Injection in LibreNMS | introduced 0, fixed 1.50.1 | 1.50.1 | 2019-10-11 |
| [GHSA-878x-85hc-gc4g](https://github.com/advisories/GHSA-878x-85hc-gc4g) (CVE-2019-12465) | HIGH | SQL Injection in LibreNMS | introduced 0, fixed 1.53 | 1.53 | 2019-10-11 |
| [GHSA-r336-jxfr-4c3c](https://github.com/advisories/GHSA-r336-jxfr-4c3c) (CVE-2019-12464) | HIGH | Path Traversal in LibreNMS | introduced 0, fixed 1.53 | 1.53 | 2019-10-11 |
| [GHSA-f4hh-xxqh-wgpq](https://github.com/advisories/GHSA-f4hh-xxqh-wgpq) (CVE-2019-10667) | MODERATE | Exposure of Sensitive Information to an Unauthorized Actor in LibreNMS | introduced 0, fixed 1.50.1 | 1.50.1 | 2019-10-11 |
| [GHSA-w5r2-gvgf-mpm8](https://github.com/advisories/GHSA-w5r2-gvgf-mpm8) (CVE-2019-12463) | HIGH | Improper Encoding or Escaping of Output and Injection in LibreNMS | introduced 1.50.1, fixed 1.53 | 1.53 | 2019-10-11 |
| [GHSA-277v-gwfr-hmpj](https://github.com/advisories/GHSA-277v-gwfr-hmpj) (CVE-2019-10668) | MODERATE | Missing Authentication for Critical Function in LibreNMS | introduced 0, fixed 1.50.1 | 1.50.1 | 2019-10-11 |
