---
id: "ghsa-package-pypi-pyload-ng"
title: "pyload-ng"
aliases:
  - "PyPI/pyload-ng"
  - "pyload-ng (PyPI)"
  - "pkg:pypi/pyload-ng"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pyload-ng"
  advisories: 59
  high: 25
  moderate: 24
  low: 1
  critical: 9
  latest: "2026-10-09"
---

# pyload-ng

Security advisories reviewed by GitHub for the PyPI package pyload-ng: 59 advisories (9 critical, 25 high, 24 moderate, 1 low), most recently published 2026-10-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pyload-ng>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-68w4-83fh-f2w8](../../2026/10/GHSA-68w4-83fh-f2w8.md) | HIGH | pyload-ng: getUserData/get_userdata exposed at Perms.ANY allow any authenticated account to brute-force the administrator password | introduced 0.5.0b3.dev1, last_affected 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-9q47-3cm2-2rp8](https://github.com/advisories/GHSA-9q47-3cm2-2rp8) | MODERATE | pyLoad: Rate-Limit Bypass and Audit-Log Spoofing via Trusted Client-Controlled \`X-Forwarded-For\` Header | versions 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-jq7h-wrvp-3rgx](../../2026/10/GHSA-jq7h-wrvp-3rgx.md) (CVE-2026-123813) | HIGH | pyLoad: Privilege revocation and password change through the REST API do not invalidate the user's session | introduced 0, last_affected 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-889w-m37p-88m5](../../2026/10/GHSA-889w-m37p-88m5.md) | HIGH | pyLoad: Api.set_user_permission never invalidates the target's session | introduced 0.5.0b3.dev98, last_affected 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-p3pr-8f3m-4qp8](https://github.com/advisories/GHSA-p3pr-8f3m-4qp8) (CVE-2026-123814) | MODERATE | pyLoad WindowsPhoneNotify addon: non-admin SETTINGS user triggers SSRF via unguarded http.client notification host | introduced 0, last_affected 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-fr26-jjhm-638c](../../2026/10/GHSA-fr26-jjhm-638c.md) (CVE-2026-123815) | HIGH | pyLoad: Tar extraction creates device nodes and FIFOs (member types not filtered; tarfile extractall without filter=) | introduced 0, last_affected 0.5.0b3.dev101 |  | 2026-10-09 |
| [GHSA-r44w-v6gf-x3p6](../../2026/10/GHSA-r44w-v6gf-x3p6.md) (CVE-2026-123816) | HIGH | pyLoad has an authentication bypass in API key validation (check_apikey cache) | introduced 0, fixed 0.5.0b3.dev101 | 0.5.0b3.dev101 | 2026-10-09 |
| [GHSA-j92p-c242-7hfx](https://github.com/advisories/GHSA-j92p-c242-7hfx) (CVE-2026-75597) | MODERATE | pyLoad: Unauthenticated access to /web/\<path\:filename\> bypasses authentication on sensitive templates and leaks internal error details via exception attribute typo | introduced 0, fixed 0.5.0b3.dev101 | 0.5.0b3.dev101 | 2026-10-09 |
| [GHSA-vq8p-m3wm-gv5f](https://github.com/advisories/GHSA-vq8p-m3wm-gv5f) (CVE-2026-48484) | MODERATE | pyLoad: Lack of Input Size Validation Leads to Denial of Service (DoS) and Process Termination | introduced 0, fixed 0.5.0b3.dev101 | 0.5.0b3.dev101 | 2026-10-09 |
| [GHSA-c2f9-4mc8-j656](https://github.com/advisories/GHSA-c2f9-4mc8-j656) (CVE-2026-48987) | MODERATE | pyLoad: Unbounded Memory Growth Leading to DoS and Potential DDoS in EventManager | introduced 0, last_affected 0.5.0b3.dev100 |  | 2026-07-09 |
| [GHSA-m5x5-28jr-gpjj](https://github.com/advisories/GHSA-m5x5-28jr-gpjj) (CVE-2026-48737) | MODERATE | pyLoad: SSRF guard bypass via IPv6 6to4/NAT64 transition wrappers of internal IPs | introduced 0, last_affected 0.5.0b3.dev100 |  | 2026-07-09 |
| [GHSA-8rp3-xc6w-5qp5](https://github.com/advisories/GHSA-8rp3-xc6w-5qp5) (CVE-2026-46561) | MODERATE | pyload-ng: SSRF via HTTP Redirect Bypass in parse_urls API | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-21 |
| [GHSA-fcjq-435v-jx94](https://github.com/advisories/GHSA-fcjq-435v-jx94) (CVE-2026-45348) | HIGH | pyLoad is vulnerable to stored XSS in Downloads view via unsanitized link URL in packages.js template literal | introduced 0, last_affected 0.5.0b3.dev99 |  | 2026-05-14 |
| [GHSA-w727-595x-pc3r](https://github.com/advisories/GHSA-w727-595x-pc3r) (CVE-2026-45306) | MODERATE | pyLoad Has Incomplete Fix for CVE-2026-33509 -storage_folder Bypass via Session Directory in pyLoad | introduced 0, last_affected 0.5.0b3.dev99 |  | 2026-05-14 |
| [GHSA-c3gc-9pf2-84gg](https://github.com/advisories/GHSA-c3gc-9pf2-84gg) (CVE-2026-44226) | MODERATE | PyLoad vulnerable to unauthenticated traceback disclosure via global exception handler in WebUI | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-06 |
| [GHSA-838g-gr43-qqg9](https://github.com/advisories/GHSA-838g-gr43-qqg9) (CVE-2026-42315) | HIGH | PyLoad vulnerable to Path Traversal via Package Folder Name in set_package_data | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-05 |
| [GHSA-97r3-5w84-r4q8](https://github.com/advisories/GHSA-97r3-5w84-r4q8) (CVE-2026-42314) | MODERATE | PyLoad Vulnerable to Path Traversal via Package Folder Name | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-05 |
| [GHSA-pg67-9wjv-mr85](https://github.com/advisories/GHSA-pg67-9wjv-mr85) (CVE-2026-42313) | HIGH | pyload-ng: non-admin SETTINGS users can redirect all outbound traffic through an attacker-controlled proxy via unrestricted \`proxy.\*\` config (incomplete fix for CVE-2026-33509 / -35463 / -35464 / -35586) | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-04 |
| [GHSA-ccxc-x975-4hh9](https://github.com/advisories/GHSA-ccxc-x975-4hh9) (CVE-2026-42312) | MODERATE | pyload-ng: non-admin SETTINGS users can disable outbound TLS peer verification via unrestricted \`ssl_verify\` config (incomplete fix for CVE-2026-33509 / -35463 / -35464 / -35586) | introduced 0, fixed 0.5.0b3.dev100 | 0.5.0b3.dev100 | 2026-05-04 |
| [GHSA-mp82-fmj6-f22v](https://github.com/advisories/GHSA-mp82-fmj6-f22v) (CVE-2026-40594) | MODERATE | pyLoad has a Session Cookie Security Downgrade via Untrusted X-Forwarded-Proto Header Spoofing (Global State Race Condition) | introduced 0, fixed 0.5.0b3.dev98 | 0.5.0b3.dev98 | 2026-04-16 |
| [GHSA-fj52-5g4h-gmq8](https://github.com/advisories/GHSA-fj52-5g4h-gmq8) | LOW | pyLoad's Session Not Invalidated After Permission Changes | introduced 0, last_affected 0.5.0b3.dev97 |  | 2026-04-14 |
| [GHSA-66hx-chf7-3332](https://github.com/advisories/GHSA-66hx-chf7-3332) (CVE-2026-41133) | HIGH | pyLoad has Stale Session Privilege After Role/Permission Change (Privilege Revocation Bypass) | introduced 0, last_affected 0.5.0b3.dev97 |  | 2026-04-14 |
| [GHSA-rfgh-63mg-8pwm](https://github.com/advisories/GHSA-rfgh-63mg-8pwm) (CVE-2026-40071) | MODERATE | pyload-ng has a WebUI JSON permission mismatch that lets ADD/DELETE users invoke MODIFY-only actions | introduced 0, fixed 0.5.0b3.dev97 | 0.5.0b3.dev97 | 2026-04-08 |
| [GHSA-mvwx-582f-56r7](https://github.com/advisories/GHSA-mvwx-582f-56r7) (CVE-2026-35592) | MODERATE | pyload-ng: Incomplete Tar Path Traversal Fix in UnTar.\_safe_extractall via os.path.commonprefix Bypass | introduced 0, fixed 0.5.0b3.dev97 | 0.5.0b3.dev97 | 2026-04-08 |
| [GHSA-ppvx-rwh9-7rj7](https://github.com/advisories/GHSA-ppvx-rwh9-7rj7) (CVE-2026-35586) | MODERATE | pyload-ng: Authorization Bypass for SSL Certificate/Key Configuration Due to Option Name Mismatch in pyload-ng | introduced 0, fixed 0.5.0b3.dev97 | 0.5.0b3.dev97 | 2026-04-08 |
| [GHSA-4744-96p5-mp2j](https://github.com/advisories/GHSA-4744-96p5-mp2j) (CVE-2026-35464) | HIGH | pyLoad: Unprotected storage_folder enables arbitrary file write to Flask session store and code execution (Incomplete fix for CVE-2026-33509) | introduced 0, last_affected 0.5.0b3 |  | 2026-04-04 |
| [GHSA-w48f-wwwf-f5fr](https://github.com/advisories/GHSA-w48f-wwwf-f5fr) (CVE-2026-35463) | HIGH | pyLoad: Improper Neutralization of Special Elements used in an OS Command | introduced 0, last_affected 0.5.0b3.dev96 |  | 2026-04-04 |
| [GHSA-7gvf-3w72-p2pg](https://github.com/advisories/GHSA-7gvf-3w72-p2pg) (CVE-2026-35459) | CRITICAL | pyLoad: SSRF filter bypass via HTTP redirect in BaseDownloader (Incomplete fix for CVE-2026-33992) | introduced 0, last_affected 0.5.0b3.dev96 |  | 2026-04-04 |
| [GHSA-2wvg-62qm-gj33](https://github.com/advisories/GHSA-2wvg-62qm-gj33) (CVE-2026-35187) | HIGH | pyLoad: SSRF in parse_urls API endpoint via unvalidated URL parameter | introduced 0, last_affected 0.5.0b3.dev96 |  | 2026-04-04 |
| [GHSA-m74m-f7cr-432x](https://github.com/advisories/GHSA-m74m-f7cr-432x) (CVE-2026-33992) | CRITICAL | pyLoad: Server-Side Request Forgery via Download Link Submission Enables Cloud Metadata Exfiltration | introduced 0, last_affected 0.5.0b3.dev96 |  | 2026-03-27 |
| [GHSA-r7mc-x6x7-cqxx](https://github.com/advisories/GHSA-r7mc-x6x7-cqxx) (CVE-2026-33509) | HIGH | pyLoad SETTINGS Permission Users Can Achieve Remote Code Execution via Unrestricted Reconnect Script Configuration | introduced 0.4.0, last_affected 0.5.0b3.dev96 |  | 2026-03-20 |
| [GHSA-q485-cg9q-xq2r](https://github.com/advisories/GHSA-q485-cg9q-xq2r) (CVE-2026-33314) | MODERATE | Improper Authentication and Origin Validation Error in pyload-ng | introduced 0, fixed 0.5.0b3.dev97 | 0.5.0b3.dev97 | 2026-03-19 |
| [GHSA-6px9-j4qr-xfjw](https://github.com/advisories/GHSA-6px9-j4qr-xfjw) (CVE-2026-29778) | HIGH | pyLoad has an Arbitrary File Write via Path Traversal in edit_package() | introduced 0.5.0b3.dev13, fixed 0.5.0b3.dev97 | 0.5.0b3.dev97 | 2026-03-05 |
| [GHSA-cjjf-27cc-pvmv](https://github.com/advisories/GHSA-cjjf-27cc-pvmv) (CVE-2025-61773) | HIGH | pyLoad CNL and captcha handlers allow Code Injection via unsanitized parameters | introduced 0, fixed 0.5.0b3.dev91 | 0.5.0b3.dev91 | 2025-10-09 |
| [GHSA-9gjj-6gj7-c4wj](https://github.com/advisories/GHSA-9gjj-6gj7-c4wj) (CVE-2025-57751) | HIGH | Denial-of-Service attack in pyLoad CNL Blueprint using dukpy.evaljs | introduced 0, fixed 0.5.0b3.dev92 | 0.5.0b3.dev92 | 2025-08-21 |
| [GHSA-pwh4-6r3m-j2rf](https://github.com/advisories/GHSA-pwh4-6r3m-j2rf) (CVE-2025-55156) | HIGH | PyLoad vulnerable to SQL Injection via API /json/add_package in add_links parameter | introduced 0, fixed 0.5.0b3.dev91 | 0.5.0b3.dev91 | 2025-08-12 |
| [GHSA-48rp-jc79-2264](https://github.com/advisories/GHSA-48rp-jc79-2264) (CVE-2025-54802) | CRITICAL | pyLoad CNL Blueprint allows Path Traversal through \`dlc_path\` which leads to Remote Code Execution (RCE) | introduced 0, fixed 0.5.0b3.dev90 | 0.5.0b3.dev90 | 2025-08-04 |
| [GHSA-3wwm-hjv7-23r3](https://github.com/advisories/GHSA-3wwm-hjv7-23r3) | MODERATE | Pyload log Injection via API /json/add_package in add_name parameter | introduced 0, last_affected 0.5.0b3.dev89 |  | 2025-07-30 |
| [GHSA-xqpg-92fq-grfg](https://github.com/advisories/GHSA-xqpg-92fq-grfg) (CVE-2025-54140) | HIGH | \`pyLoad\` has Path Traversal Vulnerability in \`json/upload\` Endpoint that allows Arbitrary File Write | introduced 0.5.0b3.dev89, fixed 0.5.0b3.dev90; versions 0.5.0b3.dev89 | 0.5.0b3.dev90 | 2025-07-21 |
| [GHSA-8w3f-4r8f-pf53](https://github.com/advisories/GHSA-8w3f-4r8f-pf53) (CVE-2025-53890) | CRITICAL | pyLoad vulnerable to XSS through insecure CAPTCHA | introduced 0, fixed 0.20 | 0.20 | 2025-07-15 |
| [GHSA-x698-5hjm-w2m5](https://github.com/advisories/GHSA-x698-5hjm-w2m5) (CVE-2025-7346) | HIGH | pyLoad is vulnerable to attacks that bypass localhost restrictions, enabling the creation of arbitrary packages | introduced 0, last_affected 0.5.0b3.dev88 |  | 2025-07-08 |
| [GHSA-2wcm-vx67-3x4q](https://github.com/advisories/GHSA-2wcm-vx67-3x4q) (withdrawn) | HIGH | Duplicate Advisory: GHSA-x698-5hjm-w2m5 | introduced 0, last_affected 0.5.0b3.dev77 |  | 2025-07-08 |
| [GHSA-25pw-q952-x37g](https://github.com/advisories/GHSA-25pw-q952-x37g) (withdrawn) | HIGH | Duplicate Advisory: pyload-ng vulnerable to RCE with js2py sandbox escape | introduced 0, last_affected 0.5.0b3.dev85 |  | 2024-10-28 |
| [GHSA-w7hq-f2pj-c53g](https://github.com/advisories/GHSA-w7hq-f2pj-c53g) (CVE-2024-47821) | HIGH | pyLoad vulnerable to remote code execution by download to /.pyload/scripts using /flashgot API | introduced 0, fixed 0.5.0b3.dev87 | 0.5.0b3.dev87 | 2024-10-28 |
| [GHSA-r9pp-r4xf-597r](https://github.com/advisories/GHSA-r9pp-r4xf-597r) (CVE-2024-39205) | CRITICAL | pyload-ng vulnerable to RCE with js2py sandbox escape | introduced 0, last_affected 0.5.0b3.dev85 |  | 2024-09-09 |
| [GHSA-3f7w-p8vr-4v5f](https://github.com/advisories/GHSA-3f7w-p8vr-4v5f) (CVE-2024-32880) | CRITICAL | pyLoad allows upload to arbitrary folder lead to RCE | introduced 0, last_affected 0.5.0 |  | 2024-04-24 |
| [GHSA-g3cm-qg2v-2hj5](https://github.com/advisories/GHSA-g3cm-qg2v-2hj5) (CVE-2024-24808) | MODERATE | pyLoad open redirect vulnerability due to improper validation of the is_safe_url function | introduced 0, fixed 0.5.0b3.dev79 | 0.5.0b3.dev79 | 2024-02-05 |
| [GHSA-pgpj-v85q-h5fm](https://github.com/advisories/GHSA-pgpj-v85q-h5fm) (CVE-2024-22416) | CRITICAL | Cross-Site Request Forgery on any API call in pyLoad may lead to admin privilege escalation | introduced 0, fixed 0.5.0b3.dev78 | 0.5.0b3.dev78 | 2024-01-19 |
| [GHSA-mqpq-2p68-46fv](https://github.com/advisories/GHSA-mqpq-2p68-46fv) (CVE-2024-21644) | HIGH | pyload Unauthenticated Flask Configuration Leakage vulnerability | introduced 0, fixed 0.5.0b3.dev77 | 0.5.0b3.dev77 | 2024-01-08 |
| [GHSA-ghmw-rwh8-6qmr](https://github.com/advisories/GHSA-ghmw-rwh8-6qmr) (CVE-2024-21645) | MODERATE | pyload Log Injection vulnerability | introduced 0, fixed 0.5.0b3.dev77 | 0.5.0b3.dev77 | 2024-01-08 |
| [GHSA-h73m-pcfw-25h2](https://github.com/advisories/GHSA-h73m-pcfw-25h2) (CVE-2023-47890) | HIGH | Download to arbitrary folder can lead to RCE | introduced 0, fixed 0.5.0b3.dev75 | 0.5.0b3.dev75 | 2023-11-21 |
| [GHSA-8v53-23mx-hcf9](https://github.com/advisories/GHSA-8v53-23mx-hcf9) (CVE-2023-0509) | HIGH | Improper Certificate Validation in pyload-ng | introduced 0, fixed 0.5.0b3.dev44 | 0.5.0b3.dev44 | 2023-01-27 |
| [GHSA-wcm6-wv95-7jw6](https://github.com/advisories/GHSA-wcm6-wv95-7jw6) (CVE-2023-0488) | MODERATE | Cross-site Scripting in pyload-ng | introduced 0, fixed 0.5.0b3.dev42 | 0.5.0b3.dev42 | 2023-01-27 |
| [GHSA-6jmx-pv77-wm5w](https://github.com/advisories/GHSA-6jmx-pv77-wm5w) (CVE-2023-0435) | CRITICAL | Excessive Attack Surface in pyload-ng | introduced 0, fixed 0.5.0b3.dev41 | 0.5.0b3.dev41 | 2023-01-23 |
| [GHSA-x9vc-5q77-m7x4](https://github.com/advisories/GHSA-x9vc-5q77-m7x4) (CVE-2023-0434) | MODERATE | Improper Input Validation in pyload-ng | introduced 0, fixed 0.5.0b3.dev40 | 0.5.0b3.dev40 | 2023-01-22 |
| [GHSA-pf38-5p22-x6h6](https://github.com/advisories/GHSA-pf38-5p22-x6h6) (CVE-2023-0297) | CRITICAL | Code Injection in pyload-ng | introduced 0, fixed 0.5.0b3.dev31 | 0.5.0b3.dev31 | 2023-01-14 |
| [GHSA-rv9x-wmw4-44qj](https://github.com/advisories/GHSA-rv9x-wmw4-44qj) (CVE-2023-0227) | MODERATE | Pyload Insufficient Session Expiration vulnerability | introduced 0, fixed 0.5.0b3.dev36 | 0.5.0b3.dev36 | 2023-01-12 |
| [GHSA-h8r9-467r-vjjf](https://github.com/advisories/GHSA-h8r9-467r-vjjf) (CVE-2023-0057) | MODERATE | pyLoad vulnerable to Improper Restriction of Rendered UI Layers or Frames | introduced 0, fixed 0.5.0b3.dev33 | 0.5.0b3.dev33 | 2023-01-05 |
| [GHSA-m3g7-wrrq-v5c8](https://github.com/advisories/GHSA-m3g7-wrrq-v5c8) (CVE-2023-0055) | MODERATE | Pyload contains Sensitive Cookie in HTTPS Session Without 'Secure' Attribute | introduced 0, fixed 0.5.0b3.dev32 | 0.5.0b3.dev32 | 2023-01-05 |
