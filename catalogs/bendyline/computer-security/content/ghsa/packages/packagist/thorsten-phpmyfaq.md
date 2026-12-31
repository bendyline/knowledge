---
id: "ghsa-package-packagist-thorsten-phpmyfaq"
title: "thorsten/phpmyfaq"
aliases:
  - "Packagist/thorsten/phpmyfaq"
  - "thorsten/phpmyfaq (Packagist)"
  - "pkg:composer/thorsten/phpmyfaq"
  - "phpmyfaq"
ghsaPackage:
  ecosystem: "Packagist"
  name: "thorsten/phpmyfaq"
  advisories: 121
  high: 42
  moderate: 68
  low: 1
  critical: 10
  latest: "2026-09-24"
---

# thorsten/phpmyfaq

Security advisories reviewed by GitHub for the Packagist package thorsten/phpmyfaq: 121 advisories (10 critical, 42 high, 68 moderate, 1 low), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=thorsten%2Fphpmyfaq>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rw77-vq4g-x3hp](https://github.com/advisories/GHSA-rw77-vq4g-x3hp) (CVE-2026-56738) | HIGH | phpMyFAQ has SQL Injection in \`StopWords:\:add()\` — Unescaped Stop Word Insertion | introduced 0, fixed 4.1.6 | 4.1.6 | 2026-09-24 |
| [GHSA-8gpw-xvpf-hvx5](https://github.com/advisories/GHSA-8gpw-xvpf-hvx5) (CVE-2026-56737) | HIGH | phpMyFAQ's two-factor authentication login bypasses the password factor | introduced 3.2.0, fixed 4.1.6 | 4.1.6 | 2026-09-24 |
| [GHSA-pgwp-vc7q-cvj3](https://github.com/advisories/GHSA-pgwp-vc7q-cvj3) (CVE-2026-56736) | HIGH | phpMyFAQ has Stored XSS in Admin FAQ Editor via HTML Entity Bypass in Frontend FAQ Submission | introduced 0, fixed 4.2.0-alpha | 4.2.0-alpha | 2026-09-24 |
| [GHSA-pg62-f8g4-4wqh](https://github.com/advisories/GHSA-pg62-f8g4-4wqh) | HIGH | phpMyFAQ privilege escalation: GroupController:\:updatePermissions lets a GROUP_EDIT admin grant rights they do not hold | introduced 0, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
| [GHSA-mf8r-wm2w-f8c5](https://github.com/advisories/GHSA-mf8r-wm2w-f8c5) | MODERATE | phpMyFAQ public FAQ APIs expose inactive FAQ content | introduced 4.1.0, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
| [GHSA-88g4-74f3-63x9](https://github.com/advisories/GHSA-88g4-74f3-63x9) | MODERATE | phpMyFAQ has Potential Authenticated Path Traversal in PDF Export | introduced 4.0.0-alpha, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
| [GHSA-6pvm-2vjj-rx4w](https://github.com/advisories/GHSA-6pvm-2vjj-rx4w) (CVE-2026-47132) | MODERATE | phpMyFAQ: SQL LIKE Wildcard Injection in Chat User Search Allows Authenticated User Enumeration | introduced 0, fixed 4.2.0-alpha | 4.2.0-alpha | 2026-08-12 |
| [GHSA-985r-q3qp-299h](https://github.com/advisories/GHSA-985r-q3qp-299h) | HIGH | phpMyFAQ has an incomplete fix for GHSA-xvp4-phqj-cjr3 — editUser() and updateUserRights() lack authorization guards | introduced 0, fixed 4.1.4 | 4.1.4 | 2026-06-26 |
| [GHSA-8c6h-7g6x-m5x4](https://github.com/advisories/GHSA-8c6h-7g6x-m5x4) (CVE-2026-49205) | MODERATE | phpMyFAQ: Missing userHasPermission() in 4 API write endpoints (CVE-2026-24421 Incomplete Fix) | introduced 0, fixed 4.1.4 | 4.1.4 | 2026-06-23 |
| [GHSA-58fg-62fg-3fcj](https://github.com/advisories/GHSA-58fg-62fg-3fcj) (CVE-2026-48488) | LOW | phpMyFAQ has Weak Cryptography - SHA1 for Password Hashing | introduced 0, fixed 4.1.4 | 4.1.4 | 2026-06-23 |
| [GHSA-w9xh-5f39-vq89](https://github.com/advisories/GHSA-w9xh-5f39-vq89) (CVE-2026-35675) | HIGH | phpMyFAQ: Missing Password Reset Token Allows Account Takeover via Username/Email Enumeration | introduced 0, fixed 4.1.3 | 4.1.3 | 2026-05-20 |
| [GHSA-gp95-j463-vv28](https://github.com/advisories/GHSA-gp95-j463-vv28) (CVE-2026-35672) | HIGH | phpMyFAQ: Default Empty API Token Authentication Bypass | introduced 0, fixed 4.1.3 | 4.1.3 | 2026-05-20 |
| [GHSA-xvp4-phqj-cjr3](https://github.com/advisories/GHSA-xvp4-phqj-cjr3) (CVE-2026-35671) | HIGH | phpMyFAQ: IDOR Account Takeover | introduced 0, fixed 4.1.3 | 4.1.3 | 2026-05-20 |
| [GHSA-9qv9-8xv6-5p35](https://github.com/advisories/GHSA-9qv9-8xv6-5p35) (CVE-2026-35676) | HIGH | phpMyFAQ: Unauthenticated Password Reset Endpoint Allows User Enumeration and Forced Password Change Without Token Validation | introduced 0, fixed 4.1.3 | 4.1.3 | 2026-05-20 |
| [GHSA-478m-mrw4-qf2w](https://github.com/advisories/GHSA-478m-mrw4-qf2w) (withdrawn) | HIGH | Duplicate Advisory: phpMyFAQ has stored XSS via \| raw Filter in search.twig — html_entity_decode(strip_tags()) Bypass in Search Result Rendering | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-6626-79jh-5ccr](https://github.com/advisories/GHSA-6626-79jh-5ccr) (withdrawn) | CRITICAL | Duplicate Advisory: phpMyFAQ enables unauthenticated 2FA brute-force attack via /admin/check acceptance of arbitrary user-id | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-ch9q-c9mp-j5gq](https://github.com/advisories/GHSA-ch9q-c9mp-j5gq) (withdrawn) | CRITICAL | Duplicate Advisory: phpMyFAQ has unauthenticated SQL injection via User-Agent header in BuiltinCaptcha | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-cqrw-j4qc-7f9w](https://github.com/advisories/GHSA-cqrw-j4qc-7f9w) (withdrawn) | HIGH | Duplicate Advisory: phpMyFAQ has unauthenticated FAQ permission bypass via getFaqBySolutionId fallback query | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-p26v-fx3x-r2rp](https://github.com/advisories/GHSA-p26v-fx3x-r2rp) (withdrawn) | MODERATE | Duplicate Advisory: phpMyFAQ's Missing CONFIGURATION_EDIT Permission Check on 12 Admin API Configuration Tab Endpoints Allows Information Disclosure by Any Authenticated User | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-p9wc-4pjv-rg82](https://github.com/advisories/GHSA-p9wc-4pjv-rg82) (withdrawn) | HIGH | Duplicate Advisory: phpMyFAQ has SQL Injection in CurrentUser:\:setTokenData through unescaped OAuth token fields | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-w42g-jj8w-fj77](https://github.com/advisories/GHSA-w42g-jj8w-fj77) (withdrawn) | HIGH | Duplicate Advisory: phpMyFAQ: Stored XSS via Utils:\:parseUrl() in comment rendering | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-w9mj-gfrm-hj5x](https://github.com/advisories/GHSA-w9mj-gfrm-hj5x) (withdrawn) | HIGH | Duplicate Advisory: phpMyFAQ has an Authorization Bypass in All Admin Pages Due to Non-Terminating Permission Check | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-15 |
| [GHSA-289f-fq7w-6q2w](https://github.com/advisories/GHSA-289f-fq7w-6q2w) (CVE-2026-46364) | CRITICAL | phpMyFAQ has unauthenticated SQL injection via User-Agent header in BuiltinCaptcha | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-gh9p-q46p-57g2](https://github.com/advisories/GHSA-gh9p-q46p-57g2) (CVE-2026-45008) | MODERATE | phpMyFAQ: Path Traversal in Client:\:deleteClientFolder enables arbitrary directory deletion by non-super-admin admins | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-99qv-g4x9-mgc3](https://github.com/advisories/GHSA-99qv-g4x9-mgc3) (CVE-2026-46366) | HIGH | phpMyFAQ has unauthenticated FAQ permission bypass via getFaqBySolutionId fallback query | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-pm8c-3qq3-72w7](https://github.com/advisories/GHSA-pm8c-3qq3-72w7) (CVE-2026-46359) | HIGH | phpMyFAQ has SQL Injection in CurrentUser:\:setTokenData through unescaped OAuth token fields | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-9pq7-mfwh-xx2j](https://github.com/advisories/GHSA-9pq7-mfwh-xx2j) (CVE-2026-45010) | CRITICAL | phpMyFAQ enables unauthenticated 2FA brute-force attack via /admin/check acceptance of arbitrary user-id | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-jrc5-w569-h7h5](https://github.com/advisories/GHSA-jrc5-w569-h7h5) (CVE-2026-45009) | MODERATE | phpMyFAQ: Ordinary Authenticated User Can Access Admin-Only API Endpoints Due to Insufficient Authorization Check in phpMyFAQ | introduced 4.1.1, fixed 4.1.2; versions 4.1.1 | 4.1.2 | 2026-05-06 |
| [GHSA-pqh6-8fxf-jx22](https://github.com/advisories/GHSA-pqh6-8fxf-jx22) (CVE-2026-46361) | MODERATE | phpMyFAQ has stored XSS via \| raw Filter in search.twig — html_entity_decode(strip_tags()) Bypass in Search Result Rendering | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-rm98-82fr-mcfx](https://github.com/advisories/GHSA-rm98-82fr-mcfx) (CVE-2026-45007) | MODERATE | phpMyFAQ's Missing CONFIGURATION_EDIT Permission Check on 12 Admin API Configuration Tab Endpoints Allows Information Disclosure by Any Authenticated User | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-whqh-9pq5-c7r3](https://github.com/advisories/GHSA-whqh-9pq5-c7r3) (CVE-2026-46360) | MODERATE | phpMyFAQ has a SVG Sanitizer Entity Decoding Depth Limit Bypass Leading to Stored XSS | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-f5p7-2c9q-8896](https://github.com/advisories/GHSA-f5p7-2c9q-8896) (CVE-2026-46363) | MODERATE | phpMyFAQ has Stored XSS in FAQ Question/Answer via Encode-Decode Bypass of removeAttributes() Sanitization | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-7cx3-2qx2-3g6w](https://github.com/advisories/GHSA-7cx3-2qx2-3g6w) | MODERATE | phpMyFAQ's Missing Authorization on Tag Deletion Allows Any Authenticated User to Delete Tags | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-hpgw-ww76-c68r](https://github.com/advisories/GHSA-hpgw-ww76-c68r) (CVE-2026-46362) | MODERATE | phpMyFAQ has an Authorization Bypass in All Admin Pages Due to Non-Terminating Permission Check | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-05-06 |
| [GHSA-9525-27vj-c8r8](https://github.com/advisories/GHSA-9525-27vj-c8r8) (CVE-2026-46367) | HIGH | phpMyFAQ has stored XSS via Utils:\:parseUrl() in comment rendering | introduced 4.1.1, fixed 4.1.2; versions 4.1.1 | 4.1.2 | 2026-05-06 |
| [GHSA-5crx-pfhq-4hgg](https://github.com/advisories/GHSA-5crx-pfhq-4hgg) (CVE-2026-34974) | MODERATE | phpMyFAQ: SVG Sanitizer Bypass via HTML Entity Encoding Leads to Stored XSS and Privilege Escalation | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-04-01 |
| [GHSA-gcp9-5jc8-976x](https://github.com/advisories/GHSA-gcp9-5jc8-976x) (CVE-2026-34973) | MODERATE | phpMyFAQ has a LIKE Wildcard Injection in Search.php — Unescaped % and \_ Metacharacters Enable Broad Content Disclosure | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-04-01 |
| [GHSA-98gw-w575-h2ph](https://github.com/advisories/GHSA-98gw-w575-h2ph) (CVE-2026-32629) | MODERATE | phpMyFAQ is Vulnerable to Stored XSS via Unsanitized Email Field in Admin FAQ Editor | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-03-31 |
| [GHSA-w22q-m2fm-x9f4](https://github.com/advisories/GHSA-w22q-m2fm-x9f4) (CVE-2026-27836) | HIGH | phpMyFAQ Allows Unauthenticated Account Creation via WebAuthn Prepare Endpoint | introduced 0, fixed 4.0.18 | 4.0.18 | 2026-02-27 |
| [GHSA-j4rc-96xj-gvqc](https://github.com/advisories/GHSA-j4rc-96xj-gvqc) (CVE-2026-24422) | MODERATE | phpMyFAQ: Public API endpoints expose emails and invisible questions | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-wm8h-26fv-mg7g](https://github.com/advisories/GHSA-wm8h-26fv-mg7g) (CVE-2026-24421) | MODERATE | phpMyFAQ: /api/setup/backup accessible to any authenticated user (authz missing) | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-7p9h-m7m8-vhhv](https://github.com/advisories/GHSA-7p9h-m7m8-vhhv) (CVE-2026-24420) | MODERATE | phpMyFAQ: Attachment download allowed without dlattachment right (broken access control) | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-9cg9-4h4f-j6fg](https://github.com/advisories/GHSA-9cg9-4h4f-j6fg) (CVE-2025-69200) | HIGH | phpMyFAQ has unauthenticated config backup download via /api/setup/backup | introduced 0, fixed 4.0.16 | 4.0.16 | 2025-12-30 |
| [GHSA-9cg9-4h4f-j6fg](https://github.com/advisories/GHSA-9cg9-4h4f-j6fg) (CVE-2025-69200) | HIGH | phpMyFAQ has unauthenticated config backup download via /api/setup/backup | introduced 4.1.0-alpha, last_affected 4.1.0-beta.2 |  | 2025-12-30 |
| [GHSA-jv8r-hv7q-p6vc](https://github.com/advisories/GHSA-jv8r-hv7q-p6vc) (CVE-2025-68951) | MODERATE | phpMyFAQ has Stored XSS in user list via admin-managed display_name | introduced 4.0.14, fixed 4.0.16 | 4.0.16 | 2025-12-29 |
| [GHSA-x2v3-9p22-w3x6](https://github.com/advisories/GHSA-x2v3-9p22-w3x6) (CVE-2023-53929) | MODERATE | phpMyFAQ contains a CSV injection vulnerability | introduced 0, last_affected 3.1.12 |  | 2025-12-18 |
| [GHSA-fxm2-cmwj-qvx4](https://github.com/advisories/GHSA-fxm2-cmwj-qvx4) (CVE-2025-62519) | HIGH | phpMyFAQ has Authenticated SQL Injection in Configuration Update Functionality | introduced 0, fixed 4.0.14 | 4.0.14 | 2025-11-17 |
| [GHSA-9wj2-4hcm-r74j](https://github.com/advisories/GHSA-9wj2-4hcm-r74j) (CVE-2025-59943) | HIGH | phpMyFAQ duplicate email registration allows multiple accounts with the same email | introduced 4.0.7, fixed 4.0.13 | 4.0.13 | 2025-10-03 |
| [GHSA-ww33-jppq-qfrp](https://github.com/advisories/GHSA-ww33-jppq-qfrp) (CVE-2024-56199) | MODERATE | phpMyFAQ Vulnerable to Stored HTML Injection at FAQ | introduced 3.2.10, last_affected 4.0.1 |  | 2025-01-02 |
| [GHSA-m3r7-8gw7-qwvc](https://github.com/advisories/GHSA-m3r7-8gw7-qwvc) (CVE-2024-55889) | MODERATE | thorsten/phpmyfaq Unintended File Download Triggered by Embedded Frames | introduced 0, fixed 3.2.10 | 3.2.10 | 2024-12-13 |
| [GHSA-vrjr-p3xp-xx2x](https://github.com/advisories/GHSA-vrjr-p3xp-xx2x) (CVE-2024-54141) | HIGH | phpMyFAQ Generates an Error Message Containing Sensitive Information if database server is not available | introduced 0, fixed 4.0.0 | 4.0.0 | 2024-12-06 |
| [GHSA-4h37-q5j3-hw96](https://github.com/advisories/GHSA-4h37-q5j3-hw96) (CVE-2023-6890) | MODERATE | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.17 | 3.1.17 | 2023-12-16 |
| [GHSA-w8xj-992g-842f](https://github.com/advisories/GHSA-w8xj-992g-842f) (CVE-2023-6889) | MODERATE | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.17 | 3.1.17 | 2023-12-16 |
| [GHSA-34w4-wrqp-j47g](https://github.com/advisories/GHSA-34w4-wrqp-j47g) (CVE-2023-5866) | MODERATE | Sensitive cookie in HTTPS session without 'Secure' attribute in thorsten/phpmyfaq | introduced 0, fixed 3.2.1 | 3.2.1 | 2023-10-31 |
| [GHSA-f728-prhw-2g68](https://github.com/advisories/GHSA-f728-prhw-2g68) (CVE-2023-5865) | HIGH | Insufficient Session Expiration in thorsten/phpmyfaq | introduced 0, fixed 3.2.2 | 3.2.2 | 2023-10-31 |
| [GHSA-g5hp-328h-jj98](https://github.com/advisories/GHSA-g5hp-328h-jj98) (CVE-2023-5864) | HIGH | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.2.1 | 3.2.1 | 2023-10-31 |
| [GHSA-prrv-r843-4p75](https://github.com/advisories/GHSA-prrv-r843-4p75) (CVE-2023-5867) | MODERATE | Cross-site Scripting (XSS) in thorsten/phpmyfaq | introduced 0, fixed 3.2.2 | 3.2.2 | 2023-10-31 |
| [GHSA-j4vj-w5rj-8grw](https://github.com/advisories/GHSA-j4vj-w5rj-8grw) (CVE-2023-5863) | MODERATE | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.2.2 | 3.2.2 | 2023-10-31 |
| [GHSA-58v7-58c2-qwm9](https://github.com/advisories/GHSA-58v7-58c2-qwm9) (CVE-2023-5316) | CRITICAL | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.18 | 3.1.18 | 2023-09-30 |
| [GHSA-5jwv-m8h3-69cg](https://github.com/advisories/GHSA-5jwv-m8h3-69cg) (CVE-2023-5317) | MODERATE | phpMyFaq Cross-site Scripting vulnerability | introduced 0, fixed 3.1.18 | 3.1.18 | 2023-09-30 |
| [GHSA-j5ww-5xf4-hqm2](https://github.com/advisories/GHSA-j5ww-5xf4-hqm2) (CVE-2023-5319) | HIGH | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.18 | 3.1.18 | 2023-09-30 |
| [GHSA-pp4w-g5p4-85p2](https://github.com/advisories/GHSA-pp4w-g5p4-85p2) (CVE-2023-5320) | CRITICAL | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.18 | 3.1.18 | 2023-09-30 |
| [GHSA-qcjg-hvg6-hxcp](https://github.com/advisories/GHSA-qcjg-hvg6-hxcp) (CVE-2023-5227) | MODERATE | phpMyFAQ allows unrestricted file types in image field | introduced 0, fixed 3.1.18 | 3.1.18 | 2023-09-30 |
| [GHSA-2xvx-368h-qcmv](https://github.com/advisories/GHSA-2xvx-368h-qcmv) (CVE-2023-4006) | HIGH | phpMyFAQ Improper Neutralization of Formula Elements in a CSV File vulnerability | introduced 0, fixed 3.1.16 | 3.1.16 | 2023-07-31 |
| [GHSA-q9vm-29ph-p7mp](https://github.com/advisories/GHSA-q9vm-29ph-p7mp) (CVE-2023-4007) | HIGH | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.16 | 3.1.16 | 2023-07-31 |
| [GHSA-v6g2-jwrm-h5r5](https://github.com/advisories/GHSA-v6g2-jwrm-h5r5) (CVE-2023-3469) | MODERATE | phpMyFAQ Cross-site Scripting | introduced 0, fixed 3.2.0-beta.2 | 3.2.0-beta.2 | 2023-06-30 |
| [GHSA-94r7-63g8-c4jw](https://github.com/advisories/GHSA-94r7-63g8-c4jw) (CVE-2023-2999) | MODERATE | thorsten/phpmyfaq vulnerable to cross-site scripting | introduced 0, fixed 3.1.14 | 3.1.14 | 2023-05-31 |
| [GHSA-974q-4vvr-vg9c](https://github.com/advisories/GHSA-974q-4vvr-vg9c) (CVE-2023-2998) | MODERATE | thorsten/phpmyfaq vulnerable to cross-site scripting | introduced 0, fixed 3.1.14 | 3.1.14 | 2023-05-31 |
| [GHSA-j657-pjgc-c4h6](https://github.com/advisories/GHSA-j657-pjgc-c4h6) (CVE-2023-2752) | MODERATE | phpMyFAQ vulnerable to stored Cross-site Scripting | introduced 0, fixed 3.2.0-beta | 3.2.0-beta | 2023-05-17 |
| [GHSA-vppq-6ff8-2m8w](https://github.com/advisories/GHSA-vppq-6ff8-2m8w) (CVE-2023-2753) | MODERATE | phpMyFAQ vulnerable to stored Cross-site Scripting | introduced 0, fixed 3.2.0-beta | 3.2.0-beta | 2023-05-17 |
| [GHSA-5mf7-p346-7rm8](https://github.com/advisories/GHSA-5mf7-p346-7rm8) (CVE-2023-2550) | HIGH | Cross Site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.13 | 3.1.13 | 2023-05-05 |
| [GHSA-5xq3-7mw9-wj5p](https://github.com/advisories/GHSA-5xq3-7mw9-wj5p) (CVE-2023-2427) | MODERATE | Cross Site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.13 | 3.1.13 | 2023-05-05 |
| [GHSA-r69v-q48g-3966](https://github.com/advisories/GHSA-r69v-q48g-3966) (CVE-2023-2429) | MODERATE | phpMyFAQ Improper Access Control vulnerability | introduced 0, fixed 3.1.13 | 3.1.13 | 2023-04-30 |
| [GHSA-8595-6653-96p2](https://github.com/advisories/GHSA-8595-6653-96p2) (CVE-2023-2428) | MODERATE | phpMyFAQ vulnerable to Stored Cross-site Scripting | introduced 0, fixed 3.1.13 | 3.1.13 | 2023-04-30 |
| [GHSA-ch5w-2994-6h82](https://github.com/advisories/GHSA-ch5w-2994-6h82) (CVE-2023-1875) | MODERATE | Cross-site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-22 |
| [GHSA-2wjp-w7g7-h63q](https://github.com/advisories/GHSA-2wjp-w7g7-h63q) (CVE-2023-1883) | MODERATE | thorsten/phpmyfaq vulnerable to improper access control | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-3j93-7rf7-p7m6](https://github.com/advisories/GHSA-3j93-7rf7-p7m6) (CVE-2023-1758) | HIGH | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) in FAQ comment username parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-4cr4-x82x-hwm9](https://github.com/advisories/GHSA-4cr4-x82x-hwm9) (CVE-2023-1886) | HIGH | thorsten/phpmyfaq vulnerable to authentication bypass | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-8p48-ghv5-7qq7](https://github.com/advisories/GHSA-8p48-ghv5-7qq7) (CVE-2023-1756) | MODERATE | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via HTML export | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-gcmq-7652-x98j](https://github.com/advisories/GHSA-gcmq-7652-x98j) (CVE-2023-1878) | HIGH | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via adminlog | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-gmjj-g2rm-xwm7](https://github.com/advisories/GHSA-gmjj-g2rm-xwm7) (CVE-2023-1884) | MODERATE | thorsten/phpmyfaq vulnerable to cross-site scripting (XSS) via stopword parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-gx43-fqrx-6fcw](https://github.com/advisories/GHSA-gx43-fqrx-6fcw) (CVE-2023-1887) | HIGH | thorsten/phpmyfaq vulnerable to business logic errors | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-jph3-3j24-pg3j](https://github.com/advisories/GHSA-jph3-3j24-pg3j) (CVE-2023-1882) | HIGH | thorsten/phpmyfaq vulnerable to DOM cross-site scripting (XSS) via configuration privacy note URL parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-jvjx-qqh7-6x6c](https://github.com/advisories/GHSA-jvjx-qqh7-6x6c) (CVE-2023-1757) | HIGH | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via FAQ News link parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-m8q9-7v2f-qjx9](https://github.com/advisories/GHSA-m8q9-7v2f-qjx9) (CVE-2023-1880) | HIGH | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via artlang parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-m9qm-m5w5-9pgj](https://github.com/advisories/GHSA-m9qm-m5w5-9pgj) (CVE-2023-1879) | MODERATE | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via updatecategory parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-xxm6-ff3x-v4vm](https://github.com/advisories/GHSA-xxm6-ff3x-v4vm) (CVE-2023-1885) | MODERATE | thorsten/phpmyfaq vulnerable to stored cross-site scripting (XSS) via category field name parameter | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-04-05 |
| [GHSA-4p4m-5qp7-479x](https://github.com/advisories/GHSA-4p4m-5qp7-479x) (CVE-2023-1753) | MODERATE | phpMyFAQ has weak password requirements | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-4wfc-ghv5-2v7j](https://github.com/advisories/GHSA-4wfc-ghv5-2v7j) (CVE-2023-1759) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-7q9c-f2v8-j8gw](https://github.com/advisories/GHSA-7q9c-f2v8-j8gw) (CVE-2023-1760) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-gvg8-r8w2-9gfj](https://github.com/advisories/GHSA-gvg8-r8w2-9gfj) (CVE-2023-1754) | MODERATE | phpMyFAQ vulnerable to improper input validation | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-hp8m-g55r-9cfq](https://github.com/advisories/GHSA-hp8m-g55r-9cfq) (CVE-2023-1755) | MODERATE | phpMyFAQ Cross-site Scripting vulnerability | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-6cpg-gqgq-2rrr](https://github.com/advisories/GHSA-6cpg-gqgq-2rrr) (CVE-2023-1761) | MODERATE | phpMyFAQ Code Injection vulnerability | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-xww4-w6ff-5q3g](https://github.com/advisories/GHSA-xww4-w6ff-5q3g) (CVE-2023-1762) | HIGH | thorsten/phpmyfaq vulnerable privilege escalation from improper privilege management | introduced 0, fixed 3.1.12 | 3.1.12 | 2023-03-31 |
| [GHSA-f9c6-4j9h-6c5r](https://github.com/advisories/GHSA-f9c6-4j9h-6c5r) (CVE-2023-0880) | MODERATE | Misinterpretation of Input in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-17 |
| [GHSA-6vp5-vv9p-7q62](https://github.com/advisories/GHSA-6vp5-vv9p-7q62) (CVE-2023-0789) | CRITICAL | Command Injection in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-6vv4-qq3r-9rv8](https://github.com/advisories/GHSA-6vv4-qq3r-9rv8) (CVE-2023-0790) | HIGH | Uncaught Exception in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-c38p-vw6j-qjpr](https://github.com/advisories/GHSA-c38p-vw6j-qjpr) (CVE-2023-0791) | MODERATE | Cross-site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-gf34-hh5r-f74h](https://github.com/advisories/GHSA-gf34-hh5r-f74h) (CVE-2023-0794) | MODERATE | Cross-site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-gxxj-x426-xj2w](https://github.com/advisories/GHSA-gxxj-x426-xj2w) (CVE-2023-0787) | MODERATE | Cross-site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-jfpg-jggf-rpph](https://github.com/advisories/GHSA-jfpg-jggf-rpph) (CVE-2023-0786) | MODERATE | Cross-site Scripting in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-r6cw-356h-mvwg](https://github.com/advisories/GHSA-r6cw-356h-mvwg) (CVE-2023-0788) | CRITICAL | Code Injection in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-wjrj-jc3w-ppfw](https://github.com/advisories/GHSA-wjrj-jc3w-ppfw) (CVE-2023-0792) | MODERATE | Code Injection in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-fxrq-xhj9-rf5j](https://github.com/advisories/GHSA-fxrq-xhj9-rf5j) (CVE-2023-0793) | HIGH | Weak Password Requirements in thorsten/phpmyfaq | introduced 0, fixed 3.1.11 | 3.1.11 | 2023-02-12 |
| [GHSA-4p88-cfhq-f3vg](https://github.com/advisories/GHSA-4p88-cfhq-f3vg) (CVE-2023-0307) | MODERATE | phpMyFAQ has Weak Password Requirements | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-96x6-jf5w-84c5](https://github.com/advisories/GHSA-96x6-jf5w-84c5) (CVE-2023-0306) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-w475-749h-c77m](https://github.com/advisories/GHSA-w475-749h-c77m) (CVE-2023-0308) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-25c3-7fvj-v45j](https://github.com/advisories/GHSA-25c3-7fvj-v45j) (CVE-2023-0309) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-6449-vf6p-9hfp](https://github.com/advisories/GHSA-6449-vf6p-9hfp) (CVE-2023-0312) | MODERATE | thorsten/phpmyfaq is vulnerable to cross-site scripting (XSS) | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-9jff-8xmm-mw22](https://github.com/advisories/GHSA-9jff-8xmm-mw22) (CVE-2023-0310) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-g92r-9rxw-cmgx](https://github.com/advisories/GHSA-g92r-9rxw-cmgx) (CVE-2023-0311) | CRITICAL | phpMyFAQ Improper Authentication vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-m9xr-8cx7-53pj](https://github.com/advisories/GHSA-m9xr-8cx7-53pj) (CVE-2023-0314) | MODERATE | phpMyFAQ Reflected Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-x2h8-4mhh-5hwh](https://github.com/advisories/GHSA-x2h8-4mhh-5hwh) (CVE-2023-0313) | MODERATE | phpMyFAQ Stored Cross-site Scripting vulnerability | introduced 0, fixed 3.1.10 | 3.1.10 | 2023-01-16 |
| [GHSA-cp9c-phxx-55xm](https://github.com/advisories/GHSA-cp9c-phxx-55xm) (CVE-2022-4407) | MODERATE | phpMyFAQ vulnerable to Cross-site Scripting | introduced 0, fixed 3.1.9 | 3.1.9 | 2022-12-11 |
| [GHSA-rjf6-wj7r-5fj2](https://github.com/advisories/GHSA-rjf6-wj7r-5fj2) (CVE-2022-4408) | MODERATE | phpMyFAQ vulnerable to Cross-site Scripting | introduced 0, fixed 3.1.9 | 3.1.9 | 2022-12-11 |
| [GHSA-wpgc-5cr5-h9gg](https://github.com/advisories/GHSA-wpgc-5cr5-h9gg) (CVE-2022-4409) | HIGH | phpMyFAQ has insecure HTTP cookies | introduced 0, fixed 3.1.9 | 3.1.9 | 2022-12-11 |
| [GHSA-mg5h-rhjq-6v84](https://github.com/advisories/GHSA-mg5h-rhjq-6v84) (CVE-2022-3766) | MODERATE | phpMyFAQ vulnerable to reflected Cross-site Scripting | introduced 0, fixed 3.1.8 | 3.1.8 | 2022-10-31 |
| [GHSA-wr74-2v66-57pp](https://github.com/advisories/GHSA-wr74-2v66-57pp) (CVE-2022-3765) | MODERATE | phpMyFAQ vulnerable to stored Cross-site Scripting | introduced 0, fixed 3.1.8 | 3.1.8 | 2022-10-31 |
| [GHSA-2rr3-rv49-p42f](https://github.com/advisories/GHSA-2rr3-rv49-p42f) (CVE-2022-3754) | CRITICAL | phpMyFAQ contains Weak Password Requirements | introduced 0, fixed 3.1.8 | 3.1.8 | 2022-10-29 |
| [GHSA-6rj8-9cm9-6gff](https://github.com/advisories/GHSA-6rj8-9cm9-6gff) (CVE-2022-3608) | HIGH | phpMyFAQ vulnerable to Cross-site Scripting | introduced 0, fixed 3.2.0-alpha | 3.2.0-alpha | 2022-10-19 |
| [GHSA-p57w-9q28-j6v7](https://github.com/advisories/GHSA-p57w-9q28-j6v7) (CVE-2018-16650) | HIGH | phpMyFAQ CSRF | introduced 0, fixed 2.9.11 | 2.9.11 | 2022-05-14 |
