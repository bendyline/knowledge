---
id: "ghsa-package-packagist-froxlor-froxlor"
title: "froxlor/froxlor"
aliases:
  - "Packagist/froxlor/froxlor"
  - "froxlor/froxlor (Packagist)"
  - "pkg:composer/froxlor/froxlor"
  - "froxlor"
ghsaPackage:
  ecosystem: "Packagist"
  name: "froxlor/froxlor"
  advisories: 60
  critical: 12
  moderate: 26
  high: 21
  low: 1
  latest: "2026-08-18"
---

# froxlor/froxlor

Security advisories reviewed by GitHub for the Packagist package froxlor/froxlor: 60 advisories (12 critical, 21 high, 26 moderate, 1 low), most recently published 2026-08-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=froxlor%2Ffroxlor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7788-ghfq-c6mh](https://github.com/advisories/GHSA-7788-ghfq-c6mh) (CVE-2026-62988) | CRITICAL | Froxlor: Credential and 2FA secret disclosure via Froxlor API endpoints | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-08-18 |
| [GHSA-xpr4-8vp6-c87j](https://github.com/advisories/GHSA-xpr4-8vp6-c87j) (CVE-2026-55593) | MODERATE | Froxlor has CSRF Vulnerability in AJAX Endpoint — Missing Cross-Site Request Forgery Protection | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-08-18 |
| [GHSA-5rw4-4665-cvwf](https://github.com/advisories/GHSA-5rw4-4665-cvwf) (CVE-2026-54543) | MODERATE | Froxlor DomainZones.add allows DNS zone-file RR injection via record/type fields | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-08-18 |
| [GHSA-w27m-rmmf-g5w4](https://github.com/advisories/GHSA-w27m-rmmf-g5w4) (CVE-2026-54348) | HIGH | Froxlor: Second-Order SQL Injection via \`Admins.add\` \`ipaddress\` Parameter Allows Full Database Exfiltration | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-08-18 |
| [GHSA-43gm-9rr3-cx7g](https://github.com/advisories/GHSA-43gm-9rr3-cx7g) (CVE-2026-54347) | HIGH | Froxlor: Stored XSS in DNS TXT Record Content Allows Customer-to-Admin Account Takeover | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-08-18 |
| [GHSA-q4rm-m6xh-5pv7](https://github.com/advisories/GHSA-q4rm-m6xh-5pv7) | MODERATE | Froxlor customer can create MySQL databases on disallowed servers via Mysqls.add API | introduced 0, fixed 2.3.7 | 2.3.7 | 2026-07-02 |
| [GHSA-mr9h-45p9-fg8h](https://github.com/advisories/GHSA-mr9h-45p9-fg8h) | MODERATE | Froxlor: Authenticated customers can read other customers' allowed sender aliases | introduced 0, fixed 2.3.7 | 2.3.7 | 2026-07-02 |
| [GHSA-f9rx-7wf7-jr36](https://github.com/advisories/GHSA-f9rx-7wf7-jr36) (CVE-2026-52793) | HIGH | Froxlor's API Authentication bypasses 2FA Authentication | introduced 0, fixed 2.3.7 | 2.3.7 | 2026-06-03 |
| [GHSA-37m5-m4q3-fc6x](https://github.com/advisories/GHSA-37m5-m4q3-fc6x) (CVE-2026-41234) | HIGH | Froxlor: BIND Zone File Injection via TXT Record Content | introduced 0, fixed 2.3.7 | 2.3.7 | 2026-06-03 |
| [GHSA-j6fm-9rfm-j5hx](https://github.com/advisories/GHSA-j6fm-9rfm-j5hx) (CVE-2026-41237) | HIGH | Froxlor has an incomplete fix for CVE-2026-30932 | introduced 0, fixed 2.3.7 | 2.3.7 | 2026-05-29 |
| [GHSA-mq5v-pxpm-8jw2](https://github.com/advisories/GHSA-mq5v-pxpm-8jw2) (CVE-2026-41236) | HIGH | Froxlor has privilege escalation in SSH key synchronization via symlinked \`authorized_keys\` path | introduced 2.3.6, fixed 2.3.7; versions 2.3.6 | 2.3.7 | 2026-05-29 |
| [GHSA-gcv3-5v9q-fmhh](https://github.com/advisories/GHSA-gcv3-5v9q-fmhh) (CVE-2026-41235) | HIGH | Froxlor has an authorization bypass in FTP shell assignment via missing server-side \`available_shells\` enforcement | introduced 2.3.6, fixed 2.3.7; versions 2.3.6 | 2.3.7 | 2026-05-29 |
| [GHSA-w59f-67xm-rxx7](https://github.com/advisories/GHSA-w59f-67xm-rxx7) (CVE-2026-41228) | CRITICAL | Froxlor has Local File Inclusion via path traversal in API \`def_language\` parameter leads to Remote Code Execution | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-gc9w-cc93-rjv8](https://github.com/advisories/GHSA-gc9w-cc93-rjv8) (CVE-2026-41229) | CRITICAL | Froxlor has a PHP Code Injection via Unescaped Single Quotes in userdata.inc.php Generation (MysqlServer API) | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-47hf-23pw-3m8c](https://github.com/advisories/GHSA-47hf-23pw-3m8c) (CVE-2026-41230) | HIGH | Froxlor has a BIND Zone File Injection via Unsanitized DNS Record Content in DomainZones:\:add() | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-75h4-c557-j89r](https://github.com/advisories/GHSA-75h4-c557-j89r) (CVE-2026-41231) | HIGH | Froxlor has Incomplete Symlink Validation in DataDump.add() Allows Arbitrary Directory Ownership Takeover via Cron | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-vmjj-qr7v-pxm6](https://github.com/advisories/GHSA-vmjj-qr7v-pxm6) (CVE-2026-41232) | MODERATE | Froxlor has an Email Sender Alias Domain Ownership Bypass via Wrong Array Index Allows Cross-Customer Email Spoofing | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-jvx4-xv3m-hrj4](https://github.com/advisories/GHSA-jvx4-xv3m-hrj4) (CVE-2026-41233) | MODERATE | Froxlor has a Reseller Domain Quota Bypass via Unvalidated adminid Parameter in Domains.add() | introduced 0, fixed 2.3.6 | 2.3.6 | 2026-04-16 |
| [GHSA-x6w6-2xwp-3jh6](https://github.com/advisories/GHSA-x6w6-2xwp-3jh6) (CVE-2026-30932) | HIGH | Froxlor is vulnerable to BIND zone file injection via unsanitized DNS record content in DomainZones API | introduced 0, fixed 2.3.5 | 2.3.5 | 2026-03-24 |
| [GHSA-33mp-8p67-xj7c](https://github.com/advisories/GHSA-33mp-8p67-xj7c) (CVE-2026-26279) | CRITICAL | Froxlor has Admin-to-Root Privilege Escalation via Input Validation Bypass + OS Command Injection | introduced 0, fixed 2.3.4 | 2.3.4 | 2026-03-03 |
| [GHSA-26xq-m8xw-6373](https://github.com/advisories/GHSA-26xq-m8xw-6373) (CVE-2025-48958) | MODERATE | Froxlor has an HTML Injection Vulnerability | introduced 0, fixed 2.2.6 | 2.2.6 | 2025-03-11 |
| [GHSA-7j6w-p859-464f](https://github.com/advisories/GHSA-7j6w-p859-464f) (CVE-2025-29773) | MODERATE | Froxlor allows Multiple Accounts to Share the Same Email Address Leading to Potential Privilege Escalation or Account Takeover | introduced 0, fixed 2.2.6 | 2.2.6 | 2025-03-11 |
| [GHSA-34qg-65m4-f23m](https://github.com/advisories/GHSA-34qg-65m4-f23m) | HIGH | Froxlor: /etc/pure-ftpd/db/mysql.conf is chmod 644 but contains \<SQL_UNPRIVILEGED_PASSWORD\> | introduced 0, fixed 2.2.0 | 2.2.0 | 2024-08-23 |
| [GHSA-x525-54hf-xr53](https://github.com/advisories/GHSA-x525-54hf-xr53) (CVE-2024-34070) | CRITICAL | Blind XSS Leading to Froxlor Application Compromise | introduced 0, fixed 2.1.9 | 2.1.9 | 2024-05-10 |
| [GHSA-625g-fm5w-w7w4](https://github.com/advisories/GHSA-625g-fm5w-w7w4) (CVE-2023-50256) | HIGH | Froxlor username/surname AND company field Bypass | introduced 0, fixed 2.1.2 | 2.1.2 | 2024-01-04 |
| [GHSA-4jch-8qq5-hqg6](https://github.com/advisories/GHSA-4jch-8qq5-hqg6) (CVE-2023-6069) | CRITICAL | Froxlor Improper Input Validation vulnerability | introduced 0, fixed 2.1.0-beta1 | 2.1.0-beta1 | 2023-11-10 |
| [GHSA-cvwv-h85m-w37h](https://github.com/advisories/GHSA-cvwv-h85m-w37h) (CVE-2023-4829) | MODERATE | Cross-site Scripting (XSS) in froxlor/froxlor | introduced 0, fixed 2.0.22 | 2.0.22 | 2023-10-13 |
| [GHSA-j5hq-6frc-64v3](https://github.com/advisories/GHSA-j5hq-6frc-64v3) (CVE-2023-5564) | MODERATE | Cross-site Scripting (XSS) in froxlor/froxlor | introduced 0, fixed 2.1.0-dev1 | 2.1.0-dev1 | 2023-10-13 |
| [GHSA-9rmf-6qgj-g3wj](https://github.com/advisories/GHSA-9rmf-6qgj-g3wj) (CVE-2023-4304) | LOW | Froxlor vulnerable to business logic errors | introduced 0, fixed 2.0.22 | 2.0.22 | 2023-08-11 |
| [GHSA-c6v5-pf66-xfq8](https://github.com/advisories/GHSA-c6v5-pf66-xfq8) (CVE-2023-3668) | CRITICAL | Froxlor vulnerable to Improper Encoding or Escaping of Output | introduced 0, fixed 2.0.21 | 2.0.21 | 2023-07-14 |
| [GHSA-jr66-9ghf-6gp3](https://github.com/advisories/GHSA-jr66-9ghf-6gp3) (CVE-2023-3192) | MODERATE | Froxlor Session Fixation vulnerability | introduced 0, fixed 2.1.0 | 2.1.0 | 2023-06-11 |
| [GHSA-chw4-88xc-79w6](https://github.com/advisories/GHSA-chw4-88xc-79w6) (CVE-2023-3173) | CRITICAL | Froxlor vulnerable to Improper Restriction of Excessive Authentication Attempts | introduced 0, fixed 2.0.20 | 2.0.20 | 2023-06-09 |
| [GHSA-ghqq-jfx7-f6m9](https://github.com/advisories/GHSA-ghqq-jfx7-f6m9) (CVE-2023-3172) | HIGH | Froxlor vulnerable to Path Traversal | introduced 0, fixed 2.0.20 | 2.0.20 | 2023-06-09 |
| [GHSA-4gm9-c9jq-g523](https://github.com/advisories/GHSA-4gm9-c9jq-g523) (CVE-2023-2666) | MODERATE | Froxlor vulnerable to Allocation of Resources Without Limits or Throttling | introduced 0, fixed 2.0.16 | 2.0.16 | 2023-05-19 |
| [GHSA-qwvp-g9j7-28f6](https://github.com/advisories/GHSA-qwvp-g9j7-28f6) (CVE-2023-2034) | CRITICAL | froxlor/froxlor vulnerable to unrestricted upload of file with dangerous type | introduced 0, fixed 2.0.14 | 2.0.14 | 2023-04-14 |
| [GHSA-j83x-r9qq-9g4v](https://github.com/advisories/GHSA-j83x-r9qq-9g4v) (CVE-2023-1307) | CRITICAL | Froxlor is vulnerable to authentication bypass | introduced 0, fixed 2.0.13 | 2.0.13 | 2023-03-10 |
| [GHSA-p7qq-rrvw-x55x](https://github.com/advisories/GHSA-p7qq-rrvw-x55x) (CVE-2023-1033) | HIGH | Froxlor Cross-Site Request Forgery vulnerability | introduced 0, fixed 2.0.11 | 2.0.11 | 2023-02-25 |
| [GHSA-vp4r-h765-5mwp](https://github.com/advisories/GHSA-vp4r-h765-5mwp) (CVE-2023-0877) | HIGH | Code Injection in froxlor/froxlor | introduced 0, fixed 2.0.11 | 2.0.11 | 2023-02-17 |
| [GHSA-9fqc-9cpr-w73q](https://github.com/advisories/GHSA-9fqc-9cpr-w73q) (CVE-2023-0671) | HIGH | froxlor is vulnerable to privilege escalation from customer to root via directory-options | introduced 0, fixed 2.0.10 | 2.0.10 | 2023-02-04 |
| [GHSA-vqqm-c9gx-773q](https://github.com/advisories/GHSA-vqqm-c9gx-773q) (CVE-2023-0565) | MODERATE | Froxlor contains Business Logic Errors | introduced 0, fixed 2.0.10 | 2.0.10 | 2023-01-30 |
| [GHSA-w7w4-qjgg-372x](https://github.com/advisories/GHSA-w7w4-qjgg-372x) (CVE-2023-0566) | MODERATE | Froxlor contains Static Code Injection | introduced 0, fixed 2.0.10 | 2.0.10 | 2023-01-30 |
| [GHSA-3chw-8jq2-w769](https://github.com/advisories/GHSA-3chw-8jq2-w769) (CVE-2023-0572) | MODERATE | Froxlor contains Unchecked Error Condition | introduced 0, fixed 2.0.10 | 2.0.10 | 2023-01-30 |
| [GHSA-pm72-27mg-fc28](https://github.com/advisories/GHSA-pm72-27mg-fc28) (CVE-2023-0564) | HIGH | Froxlor contains Weak Password Requirements | introduced 0, fixed 2.0.10 | 2.0.10 | 2023-01-29 |
| [GHSA-cp68-42pf-6627](https://github.com/advisories/GHSA-cp68-42pf-6627) (CVE-2023-0315) | HIGH | Froxlor vulnerable to Command Injection | introduced 0, fixed 2.0.8 | 2.0.8 | 2023-01-16 |
| [GHSA-xp3g-2729-rxm3](https://github.com/advisories/GHSA-xp3g-2729-rxm3) (CVE-2023-0316) | MODERATE | Froxlor is vulnerable to path traversal | introduced 0, fixed 2.0.0 | 2.0.0 | 2023-01-16 |
| [GHSA-w6qf-j4qr-f946](https://github.com/advisories/GHSA-w6qf-j4qr-f946) (CVE-2022-4868) | MODERATE | Froxlor Improper Authorization vulnerability | introduced 2.0.0-beta0, fixed 2.0.0-beta1 | 2.0.0-beta1 | 2022-12-31 |
| [GHSA-6gwx-gw56-qhf7](https://github.com/advisories/GHSA-6gwx-gw56-qhf7) (CVE-2022-4867) | MODERATE | Froxlor vulnerable to Cross-Site Request Forgery | introduced 2.0.0-beta0, fixed 2.0.0-beta1 | 2.0.0-beta1 | 2022-12-31 |
| [GHSA-3v7m-2jrh-vc93](https://github.com/advisories/GHSA-3v7m-2jrh-vc93) (CVE-2022-4864) | MODERATE | Froxlor vulnerable to Argument Injection | introduced 2.0.0-beta0, fixed 2.0.0-beta1 | 2.0.0-beta1 | 2022-12-31 |
| [GHSA-6rjv-xxgr-v57x](https://github.com/advisories/GHSA-6rjv-xxgr-v57x) (CVE-2022-3869) | MODERATE | Froxlor vulnerable to code injection | introduced 0, fixed 0.10.38.2 | 0.10.38.2 | 2022-11-05 |
| [GHSA-h95w-p3x6-wwj6](https://github.com/advisories/GHSA-h95w-p3x6-wwj6) (CVE-2022-3721) | MODERATE | Froxlor vulnerable to Code Injection | introduced 0, fixed 0.10.39 | 0.10.39 | 2022-11-04 |
| [GHSA-9xgp-3mxp-rv7x](https://github.com/advisories/GHSA-9xgp-3mxp-rv7x) (CVE-2022-3017) | MODERATE | Froxlor vulnerable to Cross-Site Request Forgery (CSRF) | introduced 0, fixed 0.10.38 | 0.10.38 | 2022-08-29 |
| [GHSA-cv24-vh45-4hjm](https://github.com/advisories/GHSA-cv24-vh45-4hjm) (CVE-2020-28957) | MODERATE | Foxlor cross-site scripting (XSS) vulnerability | versions 0.10.16 |  | 2022-05-24 |
| [GHSA-6fvw-x6gw-4wv8](https://github.com/advisories/GHSA-6fvw-x6gw-4wv8) (CVE-2021-42325) | CRITICAL | Froxlor SQL injection vulnerability | introduced 0, fixed 0.10.30 | 0.10.30 | 2022-05-24 |
| [GHSA-hvgf-2rf7-wrx9](https://github.com/advisories/GHSA-hvgf-2rf7-wrx9) (CVE-2020-10236) | MODERATE | Froxlor Information Disclosure | introduced 0, fixed 0.10.14 | 0.10.14 | 2022-05-24 |
| [GHSA-j9wr-mj69-cqmv](https://github.com/advisories/GHSA-j9wr-mj69-cqmv) (CVE-2020-10237) | MODERATE | Froxlor Exposure of Sensitive Information to an Unauthorized Actor | introduced 0, last_affected 0.10.15 |  | 2022-05-24 |
| [GHSA-p29c-jpgj-v57r](https://github.com/advisories/GHSA-p29c-jpgj-v57r) (CVE-2020-10235) | HIGH | Froxlor arbitrary code execution via the database configuration options | introduced 0, fixed 0.10.14 | 0.10.14 | 2022-05-24 |
| [GHSA-qj6h-m7xc-r2v3](https://github.com/advisories/GHSA-qj6h-m7xc-r2v3) (CVE-2016-5100) | CRITICAL | Froxlor guessable password reset token | introduced 0, fixed 0.9.35 | 0.9.35 | 2022-05-17 |
| [GHSA-r6g8-mq9v-cgp4](https://github.com/advisories/GHSA-r6g8-mq9v-cgp4) (CVE-2018-12642) | HIGH | Froxlor Incorrect Access Control | introduced 0, fixed 0.9.40 | 0.9.40 | 2022-05-13 |
| [GHSA-g77v-m226-3f7g](https://github.com/advisories/GHSA-g77v-m226-3f7g) (CVE-2018-1000527) | HIGH | Froxlor PHP Object Injection vulnerability | introduced 0, fixed 0.9.40 | 0.9.40 | 2022-05-13 |
| [GHSA-j739-gw6q-f4c7](https://github.com/advisories/GHSA-j739-gw6q-f4c7) (CVE-2020-29653) | MODERATE | HTML Injection in Froxlor | introduced 0, last_affected 0.10.22 |  | 2022-04-14 |
