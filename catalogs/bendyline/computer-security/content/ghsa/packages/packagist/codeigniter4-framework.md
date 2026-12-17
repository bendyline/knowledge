---
id: "ghsa-package-packagist-codeigniter4-framework"
title: "codeigniter4/framework"
aliases:
  - "Packagist/codeigniter4/framework"
  - "codeigniter4/framework (Packagist)"
  - "pkg:composer/codeigniter4/framework"
  - "framework"
ghsaPackage:
  ecosystem: "Packagist"
  name: "codeigniter4/framework"
  advisories: 20
  critical: 6
  high: 8
  moderate: 5
  low: 1
  latest: "2026-08-07"
---

# codeigniter4/framework

Security advisories reviewed by GitHub for the Packagist package codeigniter4/framework: 20 advisories (6 critical, 8 high, 5 moderate, 1 low), most recently published 2026-08-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=codeigniter4%2Fframework>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mmj4-63m4-r6h5](https://github.com/advisories/GHSA-mmj4-63m4-r6h5) (CVE-2026-63223) | CRITICAL | CodeIgniter: Uploaded file extension validation bypass in \`is_image\` and \`mime_in\` rules | introduced 0, fixed 4.7.4 | 4.7.4 | 2026-08-07 |
| [GHSA-hhmc-q9hp-r662](https://github.com/advisories/GHSA-hhmc-q9hp-r662) (CVE-2026-63222) | HIGH | CodeIgniter: Path traversal in UploadedFile:\:move() when using client-provided filenames | introduced 0, fixed 4.7.4 | 4.7.4 | 2026-08-07 |
| [GHSA-c9w5-rwh3-7pm9](https://github.com/advisories/GHSA-c9w5-rwh3-7pm9) (CVE-2026-63221) | CRITICAL | CodeIgniter: SQL injection in Query Builder deleteBatch() when used with where() conditions | introduced 4.3.0, fixed 4.7.4 | 4.7.4 | 2026-08-07 |
| [GHSA-7wmf-pw8j-mc78](https://github.com/advisories/GHSA-7wmf-pw8j-mc78) (CVE-2026-63220) | MODERATE | CodeIgniter: Spoofable forwarded HTTPS headers in IncomingRequest:\:isSecure() | introduced 0, fixed 4.7.4 | 4.7.4 | 2026-08-07 |
| [GHSA-2gr4-ppc7-7mhx](https://github.com/advisories/GHSA-2gr4-ppc7-7mhx) (CVE-2026-48062) | CRITICAL | CodeIgniter4 has a validation bypass when uploading file extensions via \`ext_in\` rule | introduced 0, fixed 4.7.3 | 4.7.3 | 2026-06-11 |
| [GHSA-9952-gv64-x94c](https://github.com/advisories/GHSA-9952-gv64-x94c) (CVE-2025-54418) | CRITICAL | CodeIgniter4's ImageMagick Handler has Command Injection Vulnerability | introduced 0, fixed 4.6.2 | 4.6.2 | 2025-07-28 |
| [GHSA-49jm-g4m8-x53p](https://github.com/advisories/GHSA-49jm-g4m8-x53p) (CVE-2025-45406) (withdrawn) | MODERATE | Withdrawn Advisory: CodeIgniter4 Cross-Site Scripting Vulnerability in debugbar_time Parameter | introduced 0, last_affected 4.6.2 |  | 2025-07-25 |
| [GHSA-x5mq-jjr3-vmx6](https://github.com/advisories/GHSA-x5mq-jjr3-vmx6) (CVE-2025-24013) | MODERATE | Missing validation of header name and value in codeigniter4/framework | introduced 0, fixed 4.5.8 | 4.5.8 | 2025-01-21 |
| [GHSA-39fp-mqmm-gxj6](https://github.com/advisories/GHSA-39fp-mqmm-gxj6) (CVE-2024-29904) | HIGH | CodeIgniter4 DoS Vulnerability | introduced 0, fixed 4.4.7 | 4.4.7 | 2024-03-29 |
| [GHSA-hwxf-qxj7-7rfj](https://github.com/advisories/GHSA-hwxf-qxj7-7rfj) (CVE-2023-46240) | HIGH | CodeIgniter4 vulnerable to information disclosure when detailed error report is displayed in production environment | introduced 0, fixed 4.4.3 | 4.4.3 | 2023-10-30 |
| [GHSA-m6m8-6gq8-c9fj](https://github.com/advisories/GHSA-m6m8-6gq8-c9fj) (CVE-2023-32692) | CRITICAL | Remote Code Execution Vulnerability in Validation Placeholders in CodeIgniter4 | introduced 0, fixed 4.3.5 | 4.3.5 | 2023-05-22 |
| [GHSA-6cq5-8cj7-g558](https://github.com/advisories/GHSA-6cq5-8cj7-g558) (CVE-2022-46170) | HIGH | CodeIgniter4 Potential Session Handlers Vulnerability | introduced 0, fixed 4.2.11 | 4.2.11 | 2022-12-22 |
| [GHSA-ghw3-5qvm-3mqc](https://github.com/advisories/GHSA-ghw3-5qvm-3mqc) (CVE-2022-23556) | HIGH | CodeIgniter4 allows spoofing of IP address when using proxy | introduced 0, fixed 4.2.11 | 4.2.11 | 2022-12-22 |
| [GHSA-745p-r637-7vvp](https://github.com/advisories/GHSA-745p-r637-7vvp) (CVE-2022-39284) | LOW | Codeigniter4's Secure or HttpOnly flag set in Config\\Cookie is not reflected in Cookies issued | introduced 0, fixed 4.2.7 | 4.2.7 | 2022-10-06 |
| [GHSA-jwqp-wh5g-4gmm](https://github.com/advisories/GHSA-jwqp-wh5g-4gmm) (CVE-2020-10793) | HIGH | CodeIgniter Improper Privilege Management | introduced 0, last_affected 4.0.0 |  | 2022-05-24 |
| [GHSA-j9f9-8j39-4g97](https://github.com/advisories/GHSA-j9f9-8j39-4g97) (CVE-2017-1000247) | HIGH | CodeIgniter HTTP Header Injection | introduced 3.1.3, fixed 3.1.4; versions 3.1.3 | 3.1.4 | 2022-05-17 |
| [GHSA-4v37-24gm-h554](https://github.com/advisories/GHSA-4v37-24gm-h554) (CVE-2022-24712) | MODERATE | Cross-Site Request Forgery (CSRF) Protection Bypass Vulnerability in CodeIgniter4 | introduced 0, fixed 4.1.9 | 4.1.9 | 2022-03-01 |
| [GHSA-xjp4-6w75-qrj7](https://github.com/advisories/GHSA-xjp4-6w75-qrj7) (CVE-2022-24711) | CRITICAL | Remote CLI Command Execution Vulnerability in CodeIgniter4 | introduced 0, fixed 4.1.9 | 4.1.9 | 2022-03-01 |
| [GHSA-7528-7jg5-6g62](https://github.com/advisories/GHSA-7528-7jg5-6g62) (CVE-2022-21715) | MODERATE | Cross-site Scripting Vulnerability in CodeIgniter4 | introduced 0, fixed 4.1.8 | 4.1.8 | 2022-01-27 |
| [GHSA-w6jr-wj64-mc9x](https://github.com/advisories/GHSA-w6jr-wj64-mc9x) (CVE-2022-21647) | HIGH | Deserialization of Untrusted Data in Codeigniter4 | introduced 0, fixed 4.1.6 | 4.1.6 | 2022-01-06 |
