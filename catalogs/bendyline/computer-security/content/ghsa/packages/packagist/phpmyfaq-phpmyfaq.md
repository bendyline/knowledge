---
id: "ghsa-package-packagist-phpmyfaq-phpmyfaq"
title: "phpmyfaq/phpmyfaq"
aliases:
  - "Packagist/phpmyfaq/phpmyfaq"
  - "phpmyfaq/phpmyfaq (Packagist)"
  - "pkg:composer/phpmyfaq/phpmyfaq"
  - "phpmyfaq"
ghsaPackage:
  ecosystem: "Packagist"
  name: "phpmyfaq/phpmyfaq"
  advisories: 55
  high: 23
  moderate: 26
  low: 2
  critical: 4
  latest: "2026-09-24"
---

# phpmyfaq/phpmyfaq

Security advisories reviewed by GitHub for the Packagist package phpmyfaq/phpmyfaq: 55 advisories (4 critical, 23 high, 26 moderate, 2 low), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=phpmyfaq%2Fphpmyfaq>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rw77-vq4g-x3hp](https://github.com/advisories/GHSA-rw77-vq4g-x3hp) (CVE-2026-56738) | HIGH | phpMyFAQ has SQL Injection in \`StopWords:\:add()\` — Unescaped Stop Word Insertion | introduced 0, fixed 4.1.6 | 4.1.6 | 2026-09-24 |
| [GHSA-8gpw-xvpf-hvx5](https://github.com/advisories/GHSA-8gpw-xvpf-hvx5) (CVE-2026-56737) | HIGH | phpMyFAQ's two-factor authentication login bypasses the password factor | introduced 3.2.0, fixed 4.1.6 | 4.1.6 | 2026-09-24 |
| [GHSA-pgwp-vc7q-cvj3](https://github.com/advisories/GHSA-pgwp-vc7q-cvj3) (CVE-2026-56736) | HIGH | phpMyFAQ has Stored XSS in Admin FAQ Editor via HTML Entity Bypass in Frontend FAQ Submission | introduced 0, fixed 4.2.0-alpha | 4.2.0-alpha | 2026-09-24 |
| [GHSA-pg62-f8g4-4wqh](https://github.com/advisories/GHSA-pg62-f8g4-4wqh) | HIGH | phpMyFAQ privilege escalation: GroupController:\:updatePermissions lets a GROUP_EDIT admin grant rights they do not hold | introduced 0, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
| [GHSA-mf8r-wm2w-f8c5](https://github.com/advisories/GHSA-mf8r-wm2w-f8c5) | MODERATE | phpMyFAQ public FAQ APIs expose inactive FAQ content | introduced 4.1.0, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
| [GHSA-88g4-74f3-63x9](https://github.com/advisories/GHSA-88g4-74f3-63x9) | MODERATE | phpMyFAQ has Potential Authenticated Path Traversal in PDF Export | introduced 4.0.0-alpha, fixed 4.1.5 | 4.1.5 | 2026-08-25 |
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
| [GHSA-cv2g-8cj8-vgc7](https://github.com/advisories/GHSA-cv2g-8cj8-vgc7) (CVE-2026-34729) | MODERATE | phpMyFAQ: Stored XSS via Regex Bypass in Filter:\:removeAttributes() | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-04-01 |
| [GHSA-38m8-xrfj-v38x](https://github.com/advisories/GHSA-38m8-xrfj-v38x) (CVE-2026-34728) | HIGH | phpMyFAQ: Path Traversal - Arbitrary File Deletion in MediaBrowserController | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-04-01 |
| [GHSA-98gw-w575-h2ph](https://github.com/advisories/GHSA-98gw-w575-h2ph) (CVE-2026-32629) | MODERATE | phpMyFAQ is Vulnerable to Stored XSS via Unsanitized Email Field in Admin FAQ Editor | introduced 0, fixed 4.1.1 | 4.1.1 | 2026-03-31 |
| [GHSA-j4rc-96xj-gvqc](https://github.com/advisories/GHSA-j4rc-96xj-gvqc) (CVE-2026-24422) | MODERATE | phpMyFAQ: Public API endpoints expose emails and invisible questions | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-wm8h-26fv-mg7g](https://github.com/advisories/GHSA-wm8h-26fv-mg7g) (CVE-2026-24421) | MODERATE | phpMyFAQ: /api/setup/backup accessible to any authenticated user (authz missing) | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-7p9h-m7m8-vhhv](https://github.com/advisories/GHSA-7p9h-m7m8-vhhv) (CVE-2026-24420) | MODERATE | phpMyFAQ: Attachment download allowed without dlattachment right (broken access control) | introduced 0, fixed 4.0.17 | 4.0.17 | 2026-01-23 |
| [GHSA-x2v3-9p22-w3x6](https://github.com/advisories/GHSA-x2v3-9p22-w3x6) (CVE-2023-53929) | MODERATE | phpMyFAQ contains a CSV injection vulnerability | introduced 0, last_affected 3.1.12 |  | 2025-12-18 |
| [GHSA-fxm2-cmwj-qvx4](https://github.com/advisories/GHSA-fxm2-cmwj-qvx4) (CVE-2025-62519) | HIGH | phpMyFAQ has Authenticated SQL Injection in Configuration Update Functionality | introduced 0, fixed 4.0.14 | 4.0.14 | 2025-11-17 |
| [GHSA-ww33-jppq-qfrp](https://github.com/advisories/GHSA-ww33-jppq-qfrp) (CVE-2024-56199) | MODERATE | phpMyFAQ Vulnerable to Stored HTML Injection at FAQ | introduced 3.2.10, last_affected 4.0.1 |  | 2025-01-02 |
| [GHSA-q7g6-xfh2-vhpx](https://github.com/advisories/GHSA-q7g6-xfh2-vhpx) (CVE-2024-27300) | MODERATE | phpMyFAQ stored Cross-site Scripting at user email | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-pwh2-fpfr-x5gf](https://github.com/advisories/GHSA-pwh2-fpfr-x5gf) (CVE-2024-28105) | HIGH | phpMyFAQ's File Upload Bypass at Category Image Leads to RCE | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-6p68-36m6-392r](https://github.com/advisories/GHSA-6p68-36m6-392r) (CVE-2024-28106) | MODERATE | phpMyFAQ Stored Cross-site Scripting at FAQ News Content | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-2grw-mc9r-822r](https://github.com/advisories/GHSA-2grw-mc9r-822r) (CVE-2024-28107) | HIGH | phpMyFAQ SQL injections at insertentry & saveentry | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-48vw-jpf8-hwqh](https://github.com/advisories/GHSA-48vw-jpf8-hwqh) (CVE-2024-28108) | MODERATE | phpMyFAQ Stored HTML Injection at contentLink | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-hm8r-95g3-5hj9](https://github.com/advisories/GHSA-hm8r-95g3-5hj9) (CVE-2024-29179) | MODERATE | phpMyFAQ Stored Cross-site Scripting at File Attachments | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-qgxx-4xv5-6hcw](https://github.com/advisories/GHSA-qgxx-4xv5-6hcw) (CVE-2024-27299) | HIGH | phpMyFAQ SQL Injection at "Save News" | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-mmh6-5cpf-2c72](https://github.com/advisories/GHSA-mmh6-5cpf-2c72) (CVE-2024-29196) | LOW | phpMyFAQ Path Traversal in Attachments | introduced 3.2.5, fixed 3.2.6; versions 3.2.5 | 3.2.6 | 2024-03-25 |
| [GHSA-7m8g-fprr-47fx](https://github.com/advisories/GHSA-7m8g-fprr-47fx) (CVE-2024-24574) | MODERATE | phpMyFAQ vulnerable to stored XSS on attachments filename | introduced 0, fixed 3.2.5 | 3.2.5 | 2024-02-05 |
| [GHSA-9hhf-xmcw-r3xg](https://github.com/advisories/GHSA-9hhf-xmcw-r3xg) (CVE-2024-22208) | MODERATE | phpMyFAQ sharing FAQ functionality can easily be abused for phishing purposes | introduced 0, fixed 3.2.5 | 3.2.5 | 2024-02-05 |
| [GHSA-6648-6g96-mg35](https://github.com/advisories/GHSA-6648-6g96-mg35) (CVE-2024-22202) | MODERATE | phpMyFAQ User Removal Page Allows Spoofing Of User Details | introduced 0, fixed 3.2.5 | 3.2.5 | 2024-02-05 |
| [GHSA-6rj8-9cm9-6gff](https://github.com/advisories/GHSA-6rj8-9cm9-6gff) (CVE-2022-3608) | HIGH | phpMyFAQ vulnerable to Cross-site Scripting | introduced 0, fixed 3.2.0-alpha | 3.2.0-alpha | 2022-10-19 |
