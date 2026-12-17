---
id: "ghsa-package-packagist-admidio-admidio"
title: "admidio/admidio"
aliases:
  - "Packagist/admidio/admidio"
  - "admidio/admidio (Packagist)"
  - "pkg:composer/admidio/admidio"
  - "admidio"
ghsaPackage:
  ecosystem: "Packagist"
  name: "admidio/admidio"
  advisories: 50
  moderate: 33
  high: 10
  low: 4
  critical: 3
  latest: "2026-07-09"
---

# admidio/admidio

Security advisories reviewed by GitHub for the Packagist package admidio/admidio: 50 advisories (3 critical, 10 high, 33 moderate, 4 low), most recently published 2026-07-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=admidio%2Fadmidio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hm42-q32m-vj4f](https://github.com/advisories/GHSA-hm42-q32m-vj4f) (CVE-2026-53760) | MODERATE | Admidio: CSRF on Plugin Install, Uninstall, and Update via Unprotected GET Requests | introduced 0, last_affected 5.0.11 |  | 2026-07-09 |
| [GHSA-xw54-c3mx-9pm3](https://github.com/advisories/GHSA-xw54-c3mx-9pm3) (CVE-2026-47233) | MODERATE | Admidio: Any logged-in user can delete inventory fields via \`mode=field_delete\` — incomplete fix of #2024 | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-mch8-wf3h-6x88](https://github.com/advisories/GHSA-mch8-wf3h-6x88) (CVE-2026-47234) | MODERATE | Admidio writes session IDs and auto-login cookie values to application logs | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-4rgq-38mh-9xqg](https://github.com/advisories/GHSA-4rgq-38mh-9xqg) (CVE-2026-47232) | MODERATE | Admidio PKCS#12 private key export action lacks CSRF protection | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-x628-457g-2pw9](https://github.com/advisories/GHSA-x628-457g-2pw9) (CVE-2026-47231) | HIGH | Admidio has IDOR in \`documents-files.php\` \`mode=move_save\` that lets any folder-uploader exfiltrate files from private folders | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-q6w3-hpfv-rg36](https://github.com/advisories/GHSA-q6w3-hpfv-rg36) (CVE-2026-47230) | MODERATE | Admidio: IDOR in documents-files.php allows cross-folder file rename and description changes by unauthorized uploaders | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-xg76-5qj2-2hhv](https://github.com/advisories/GHSA-xg76-5qj2-2hhv) (CVE-2026-47229) | MODERATE | Admidio: CSRF in SSO client \`enable\` action toggles SAML/OIDC clients without token validation | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-mx25-j3rc-6w2w](https://github.com/advisories/GHSA-mx25-j3rc-6w2w) (CVE-2026-47228) | MODERATE | Admidio's CSRF in registration \`send_login\` mode resets arbitrary user passwords | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-rwjr-qjj3-mq2f](https://github.com/advisories/GHSA-rwjr-qjj3-mq2f) (CVE-2026-47227) | MODERATE | Admidio module-administrator can delete or reorder categories owned by other modules via dead authorization check in \`modules/categories.php\` | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-qc4c-hrmc-4f78](https://github.com/advisories/GHSA-qc4c-hrmc-4f78) (CVE-2026-47226) | MODERATE | Admidio: Authorization bypass in file_delete enables cross-folder file removal by authenticated users without delete privileges | introduced 0, fixed 5.0.10 | 5.0.10 | 2026-05-29 |
| [GHSA-hcjj-chvw-fmw9](https://github.com/advisories/GHSA-hcjj-chvw-fmw9) (CVE-2026-42194) | MODERATE | Admidio has an incomplete fix for CVE-2026-32812 (SSRF) | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-05-05 |
| [GHSA-9xx5-cv6j-x533](https://github.com/advisories/GHSA-9xx5-cv6j-x533) (CVE-2026-41671) | MODERATE | Admidio: OIDC Token Introspection Endpoint Returns Active for All Tokens Without Validation | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-p9w9-87c8-m235](https://github.com/advisories/GHSA-p9w9-87c8-m235) (CVE-2026-41670) | HIGH | Admidio Sends SAML Response to Unvalidated Assertion Consumer Service URL from AuthnRequest | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-25cw-98hg-g3cg](https://github.com/advisories/GHSA-25cw-98hg-g3cg) (CVE-2026-41669) | HIGH | Admidio Ignores SAML Signature Validation Result, Processes Forged AuthnRequests and LogoutRequests | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-rw74-vc9h-534j](https://github.com/advisories/GHSA-rw74-vc9h-534j) (CVE-2026-41663) | LOW | Admidio has CSRF on Admin Preferences that Triggers Unauthorized Backup, .htaccess Write, and Email Send | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-c7xm-r6vj-8vg6](https://github.com/advisories/GHSA-c7xm-r6vj-8vg6) (CVE-2026-41662) | MODERATE | Admidio Missing Minimum Administrator Check in Role Membership Removal | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-gq27-fc8w-vcmp](https://github.com/advisories/GHSA-gq27-fc8w-vcmp) (CVE-2026-41661) | MODERATE | Admidio vulnerable to reflected XSS in msg_window.php via Square Bracket to HTML Tag Conversion | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-rh3w-4ccx-prf9](https://github.com/advisories/GHSA-rh3w-4ccx-prf9) (CVE-2026-41660) | HIGH | Admidio has Inverted 2FA Reset Authorization Check that Lets Group Leaders Strip Admin TOTP | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-68pr-7prh-mpv4](https://github.com/advisories/GHSA-68pr-7prh-mpv4) (CVE-2026-41659) | LOW | Admidio Leaks Hidden Profile Field Values via Blind Search Oracle in Member Assignment | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-xqv4-xm7h-52cv](https://github.com/advisories/GHSA-xqv4-xm7h-52cv) (CVE-2026-41658) | MODERATE | Admidio's Missing Authorization on Inventory Module Destructive Endpoints Allows Any Authenticated User to Delete Items | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-g8p8-94f2-28gr](https://github.com/advisories/GHSA-g8p8-94f2-28gr) (CVE-2026-41657) | MODERATE | Admidio Exposes Cross-Organization Member Data via Permission Check Mismatch in contacts_data.php | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-m9h6-8pqm-xrhf](https://github.com/advisories/GHSA-m9h6-8pqm-xrhf) (CVE-2026-41656) | MODERATE | Admidio has Path Traversal via Unvalidated \`name\` Parameter in Document Add Mode that Enables Arbitrary Server File Read | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-m3vp-3jjm-gpmx](https://github.com/advisories/GHSA-m3vp-3jjm-gpmx) (CVE-2026-41655) | MODERATE | Admidio has Path Traversal in ECard Preview that Allows Reading Arbitrary Server Files Including Database Credentials | introduced 0, fixed 5.0.9 | 5.0.9 | 2026-04-29 |
| [GHSA-4rwm-c5mj-wh7x](https://github.com/advisories/GHSA-4rwm-c5mj-wh7x) (CVE-2026-34383) | MODERATE | Admidio has CSRF and Form Validation Bypass in Inventory Item Save via \`imported\` Parameter | introduced 0, fixed 5.0.8 | 5.0.8 | 2026-03-31 |
| [GHSA-ph84-r98x-2j22](https://github.com/advisories/GHSA-ph84-r98x-2j22) (CVE-2026-34384) | MODERATE | Admidio has Missing CSRF Protection on Registration Approval Actions | introduced 0, fixed 5.0.8 | 5.0.8 | 2026-03-31 |
| [GHSA-g3mx-8jm6-rc85](https://github.com/advisories/GHSA-g3mx-8jm6-rc85) (CVE-2026-34382) | MODERATE | Admidio has Missing CSRF Protections on Custom List Deletion in mylist_function.php | introduced 5.0.0, fixed 5.0.8 | 5.0.8 | 2026-03-31 |
| [GHSA-7fh7-8xqm-3g88](https://github.com/advisories/GHSA-7fh7-8xqm-3g88) (CVE-2026-34381) | HIGH | Admidio allows Unauthenticated Access to Role-Restricted documents via neutralized .htaccess | introduced 5.0.0, fixed 5.0.8 | 5.0.8 | 2026-03-31 |
| [GHSA-3x67-4c2c-w45m](https://github.com/advisories/GHSA-3x67-4c2c-w45m) (CVE-2026-32813) | HIGH | Admidio has a Second-Order SQL Injection via List Configuration (lsc_special_field, lsc_sort, lsc_filter) | introduced 0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-g375-5wmp-xr78](https://github.com/advisories/GHSA-g375-5wmp-xr78) (CVE-2026-32818) | MODERATE | Admidio is Missing Authorization on Forum Topic and Post Deletion | introduced 5.0.0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-4wr4-f2qf-x5wj](https://github.com/advisories/GHSA-4wr4-f2qf-x5wj) (CVE-2026-32757) | MODERATE | Admidio has an HTMLPurifier Bypass in eCard Message Allows HTML Email Injection | introduced 0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-rmpj-3x5m-9m5f](https://github.com/advisories/GHSA-rmpj-3x5m-9m5f) (CVE-2026-32817) | CRITICAL | Admidio is Missing Authorization and CSRF Protection on Document and Folder Deletion | introduced 5.0.0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-6j68-gcc3-mq73](https://github.com/advisories/GHSA-6j68-gcc3-mq73) (CVE-2026-32812) | MODERATE | Admidio Vulnerable to SSRF and Local File Read via Unrestricted URL Fetch in SSO Metadata Endpoint | introduced 5.0.0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-h8gr-qwr6-m9gx](https://github.com/advisories/GHSA-h8gr-qwr6-m9gx) (CVE-2026-32755) | MODERATE | Admidio is Missing CSRF Protection on Role Membership Date Changes | introduced 0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-wwg8-6ffr-h4q2](https://github.com/advisories/GHSA-wwg8-6ffr-h4q2) (CVE-2026-32816) | MODERATE | Admidio is Missing CSRF Validation on Role Delete, Activate, and Deactivate Actions | introduced 5.0.0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-95cq-p4w2-32w5](https://github.com/advisories/GHSA-95cq-p4w2-32w5) (CVE-2026-32756) | HIGH | File Upload(RCE) Vulnerability in admidio | introduced 0, fixed 5.0.7 | 5.0.7 | 2026-03-16 |
| [GHSA-7pfv-hr63-h7cw](https://github.com/advisories/GHSA-7pfv-hr63-h7cw) (CVE-2026-30927) | MODERATE | Admidio: Event participation IDOR - non-leaders can register other users for events via user_uuid parameter | introduced 0, fixed 5.0.6 | 5.0.6 | 2026-03-09 |
| [GHSA-2v5m-cq9w-fc33](https://github.com/advisories/GHSA-2v5m-cq9w-fc33) (CVE-2025-62617) | HIGH | Admidio Vulnerable to Authenticated SQL Injection in Member Assignment Functionality | introduced 0, fixed 4.3.17 | 4.3.17 | 2025-10-22 |
| [GHSA-7c4c-749j-pfp2](https://github.com/advisories/GHSA-7c4c-749j-pfp2) (CVE-2024-47836) | LOW | Admidio Vulnerable to HTML Injection In The Messages Section | introduced 0, fixed 4.3.12 | 4.3.12 | 2024-10-16 |
| [GHSA-g872-jwwr-vggm](https://github.com/advisories/GHSA-g872-jwwr-vggm) (CVE-2024-38529) | CRITICAL | Admidio Vulnerable to RCE via Arbitrary File Upload in Message Attachment | introduced 0, fixed 4.3.10 | 4.3.10 | 2024-07-29 |
| [GHSA-69wx-xc6j-28v3](https://github.com/advisories/GHSA-69wx-xc6j-28v3) (CVE-2024-37906) | CRITICAL | Admidio has Blind SQL Injection in ecard_send.php | introduced 0, fixed 4.3.9 | 4.3.9 | 2024-07-29 |
| [GHSA-vm4p-gh82-xq96](https://github.com/advisories/GHSA-vm4p-gh82-xq96) (CVE-2023-47380) | MODERATE | Cross-site Scripting in Admidio | introduced 0, fixed 4.2.13 | 4.2.13 | 2023-11-22 |
| [GHSA-qq8m-9rpx-w2fm](https://github.com/advisories/GHSA-qq8m-9rpx-w2fm) (CVE-2023-4190) | MODERATE | Admidio Insufficient Session Expiration vulnerability | introduced 0, fixed 4.2.11 | 4.2.11 | 2023-08-06 |
| [GHSA-q347-jrx8-5pw9](https://github.com/advisories/GHSA-q347-jrx8-5pw9) (CVE-2023-3692) | MODERATE | Admidio vulnerable to Unrestricted Upload of File with Dangerous Type | introduced 0, fixed 4.2.10 | 4.2.10 | 2023-07-16 |
| [GHSA-hm75-8w6h-4f8f](https://github.com/advisories/GHSA-hm75-8w6h-4f8f) (CVE-2023-3302) | HIGH | Admidio Improper Neutralization of Formula Elements in a CSV File vulnerability | introduced 0, fixed 4.2.9 | 4.2.9 | 2023-06-23 |
| [GHSA-vmxg-wx6c-4f3r](https://github.com/advisories/GHSA-vmxg-wx6c-4f3r) (CVE-2023-3303) | LOW | Admidio Improper Access Control vulnerability | introduced 0, fixed 4.2.9 | 4.2.9 | 2023-06-23 |
| [GHSA-x3m2-3pwj-8fj4](https://github.com/advisories/GHSA-x3m2-3pwj-8fj4) (CVE-2023-3304) | MODERATE | Admidio Improper Access Control vulnerability | introduced 0, fixed 4.2.9 | 4.2.9 | 2023-06-23 |
| [GHSA-gx4r-fvwg-8678](https://github.com/advisories/GHSA-gx4r-fvwg-8678) (CVE-2023-3109) | MODERATE | Admidio vulnerable to Cross-site Scripting | introduced 0, fixed 4.2.8 | 4.2.8 | 2023-06-05 |
| [GHSA-qr6m-f3gv-8678](https://github.com/advisories/GHSA-qr6m-f3gv-8678) (CVE-2022-23896) | MODERATE | Cross-site Scripting in admidio | introduced 0, fixed 4.1.3 | 4.1.3 | 2022-06-29 |
| [GHSA-c4v8-2hg8-jv77](https://github.com/advisories/GHSA-c4v8-2hg8-jv77) (CVE-2017-8382) | MODERATE | admidio CSRF Vulnerability | introduced 0, fixed 4.1-Beta.1 | 4.1-Beta.1 | 2022-05-17 |
| [GHSA-mf79-f657-47ww](https://github.com/advisories/GHSA-mf79-f657-47ww) (CVE-2022-0991) | HIGH | Insufficient Session Expiration in Admidio | introduced 0, fixed 4.1.9 | 4.1.9 | 2022-03-20 |
