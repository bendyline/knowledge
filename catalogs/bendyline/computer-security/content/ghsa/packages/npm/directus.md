---
id: "ghsa-package-npm-directus"
title: "directus"
aliases:
  - "npm/directus"
  - "directus (npm)"
  - "pkg:npm/directus"
ghsaPackage:
  ecosystem: "npm"
  name: "directus"
  advisories: 64
  moderate: 39
  high: 20
  critical: 2
  low: 3
  latest: "2026-11-16"
---

# directus

Security advisories reviewed by GitHub for the npm package directus: 64 advisories (2 critical, 20 high, 39 moderate, 3 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=directus>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7h45-q5jx-7r87](https://github.com/advisories/GHSA-7h45-q5jx-7r87) (CVE-2026-129239) | MODERATE | Directus: Share update allows reassigning user_created and role | introduced 0, fixed 12.3.1 | 12.3.1 | 2026-11-16 |
| [GHSA-c6w9-5g5j-jh2p](https://github.com/advisories/GHSA-c6w9-5g5j-jh2p) (CVE-2026-61836) | HIGH | Directus: Authorization-dependent response served from unsegmented cache key | introduced 0, fixed 12.0.0 | 12.0.0 | 2026-07-20 |
| [GHSA-j5h6-vqc3-phqh](https://github.com/advisories/GHSA-j5h6-vqc3-phqh) (CVE-2026-61835) | HIGH | Directus: SSRF Protection Bypass via 0.0.0.0 in File Import | introduced 0, fixed 12.0.0 | 12.0.0 | 2026-07-20 |
| [GHSA-38hg-ww64-rrwc](https://github.com/advisories/GHSA-38hg-ww64-rrwc) (CVE-2026-35442) | HIGH | Directus: Authenticated Users Can Extract Concealed Fields via Aggregate Queries | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-6q22-g298-grjh](https://github.com/advisories/GHSA-6q22-g298-grjh) | HIGH | Directus: Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-ph52-67fq-75wj](https://github.com/advisories/GHSA-ph52-67fq-75wj) (CVE-2026-35441) | MODERATE | Directus: GraphQL Alias Amplification Denial of Service Due to Missing Query Cost/Complexity Limits | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-mvv8-v4jj-g47j](https://github.com/advisories/GHSA-mvv8-v4jj-g47j) (CVE-2026-39943) | MODERATE | Directus: Sensitive fields exposed in revision history | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-qqmv-5p3g-px89](https://github.com/advisories/GHSA-qqmv-5p3g-px89) (CVE-2026-35412) | HIGH | Directus: TUS Upload Authorization Bypass Allows Arbitrary File Overwrite | introduced 0, fixed 11.16.1 | 11.16.1 | 2026-04-04 |
| [GHSA-wv3h-5fx7-966h](https://github.com/advisories/GHSA-wv3h-5fx7-966h) (CVE-2026-35409) | HIGH | Directus: SSRF Protection Bypass via IPv4-Mapped IPv6 Addresses in File Import | introduced 0, fixed 11.16.0 | 11.16.0 | 2026-04-04 |
| [GHSA-wxwm-3fxv-mrvx](https://github.com/advisories/GHSA-wxwm-3fxv-mrvx) (CVE-2026-35413) | MODERATE | Directus: GraphQL Schema SDL Disclosure Setting | introduced 0, fixed 11.16.1 | 11.16.1 | 2026-04-04 |
| [GHSA-cf45-hxwj-4cfj](https://github.com/advisories/GHSA-cf45-hxwj-4cfj) (CVE-2026-35410) | MODERATE | Directus: Open Redirect via Parser Bypass in OAuth2/SAML Authentication Flow | introduced 0, fixed 11.16.1 | 11.16.1 | 2026-04-04 |
| [GHSA-q75c-4gmv-mg9x](https://github.com/advisories/GHSA-q75c-4gmv-mg9x) (CVE-2026-35411) | MODERATE | Directus: Open Redirect in Admin 2FA Setup Page | introduced 0, fixed 11.16.1 | 11.16.1 | 2026-04-04 |
| [GHSA-393c-p46r-7c95](https://github.com/advisories/GHSA-393c-p46r-7c95) (CVE-2026-39942) | HIGH | Directus: Path Traversal and Broken Access Control in File Management API | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-8m32-p958-jg99](https://github.com/advisories/GHSA-8m32-p958-jg99) (CVE-2026-35408) | HIGH | Directus: Missing Cross-Origin Opener Policy | introduced 0, fixed 11.17.0 | 11.17.0 | 2026-04-04 |
| [GHSA-jr94-gj3h-c8rf](https://github.com/advisories/GHSA-jr94-gj3h-c8rf) (CVE-2026-26185) | MODERATE | Directus Vulnerable to User Enumeration via Password Reset Timing Attack | introduced 0, fixed 11.14.1 | 11.14.1 | 2026-02-12 |
| [GHSA-3573-4c68-g8cc](https://github.com/advisories/GHSA-3573-4c68-g8cc) (CVE-2026-22032) | MODERATE | Directus has open redirect in SAML | introduced 0, fixed 11.14.0 | 11.14.0 | 2026-01-06 |
| [GHSA-vv2v-pw69-8crf](https://github.com/advisories/GHSA-vv2v-pw69-8crf) (CVE-2025-64747) | MODERATE | Directus is Vulnerable to Stored Cross-site Scripting | introduced 0, fixed 11.13.0 | 11.13.0 | 2025-11-14 |
| [GHSA-9x5g-62gj-wqf2](https://github.com/advisories/GHSA-9x5g-62gj-wqf2) (CVE-2025-64746) | MODERATE | Directus has Improper Permission Handling on Deleted Fields | introduced 0, fixed 11.13.0 | 11.13.0 | 2025-11-14 |
| [GHSA-cph6-524f-3hgr](https://github.com/advisories/GHSA-cph6-524f-3hgr) (CVE-2025-64749) | MODERATE | Directus Vulnerable to Information Leakage in Existing Collections | introduced 0, fixed 11.13.0 | 11.13.0 | 2025-11-13 |
| [GHSA-8jpw-gpr4-8cmh](https://github.com/advisories/GHSA-8jpw-gpr4-8cmh) (CVE-2025-64748) | MODERATE | Directus's conceal fields are searchable if read permissions enabled | introduced 0, fixed 11.13.0 | 11.13.0 | 2025-11-13 |
| [GHSA-mv33-9f6j-pfmc](https://github.com/advisories/GHSA-mv33-9f6j-pfmc) (CVE-2025-55746) | CRITICAL | Directus allows unauthenticated file upload and file modification due to lacking input sanitization | introduced 10.8.0, fixed 11.9.3 | 11.9.3 | 2025-08-20 |
| [GHSA-7cvf-pxgp-42fc](https://github.com/advisories/GHSA-7cvf-pxgp-42fc) (CVE-2025-53889) | MODERATE | Directus' insufficient permission checks can enable unauthenticated users to manually trigger Flows | introduced 0, fixed 11.9.0 | 11.9.0 | 2025-07-15 |
| [GHSA-rmjh-cf9q-pv7q](https://github.com/advisories/GHSA-rmjh-cf9q-pv7q) (CVE-2025-53887) | MODERATE | Directus' exact version number is exposed by the OpenAPI Spec | introduced 0, fixed 11.9.0 | 11.9.0 | 2025-07-15 |
| [GHSA-f24x-rm6g-3w5v](https://github.com/advisories/GHSA-f24x-rm6g-3w5v) (CVE-2025-53886) | MODERATE | Directus tokens are not redacted in flow logs, exposing session credentials to all admin | introduced 0, fixed 11.9.0 | 11.9.0 | 2025-07-15 |
| [GHSA-x3vm-88hf-gpxp](https://github.com/advisories/GHSA-x3vm-88hf-gpxp) (CVE-2025-53885) | MODERATE | Directus is vulnerable to sensitive data exposure as user data is not being redacted when logged | introduced 9.0.0, fixed 11.9.0 | 11.9.0 | 2025-07-15 |
| [GHSA-fm3h-p9wm-h74h](https://github.com/advisories/GHSA-fm3h-p9wm-h74h) (CVE-2025-30353) | HIGH | Directus's webhook trigger flows can leak sensitive data | introduced 9.12.0, fixed 11.5.0 | 11.5.0 | 2025-03-26 |
| [GHSA-7wq3-jr35-275c](https://github.com/advisories/GHSA-7wq3-jr35-275c) (CVE-2025-30352) | MODERATE | Directus \`search\` query parameter allows enumeration of non permitted fields | introduced 9.0.0-alpha.4, fixed 11.5.0 | 11.5.0 | 2025-03-26 |
| [GHSA-56p6-qw3c-fq2g](https://github.com/advisories/GHSA-56p6-qw3c-fq2g) (CVE-2025-30351) | LOW | Suspended Directus user can continue to use session token to access API | introduced 10.10.0, fixed 11.5.0 | 11.5.0 | 2025-03-26 |
| [GHSA-rv78-qqrq-73m5](https://github.com/advisories/GHSA-rv78-qqrq-73m5) (CVE-2025-30350) | MODERATE | Directus's S3 assets become unavailable after a burst of HEAD requests | introduced 9.22, fixed 11.5.0 | 11.5.0 | 2025-03-26 |
| [GHSA-j8xj-7jff-46mx](https://github.com/advisories/GHSA-j8xj-7jff-46mx) (CVE-2025-30225) | MODERATE | Directus's S3 assets become unavailable after a burst of malformed transformations | introduced 9.22.0, fixed 11.5.0 | 11.5.0 | 2025-03-26 |
| [GHSA-99vm-5v2h-h6r6](https://github.com/advisories/GHSA-99vm-5v2h-h6r6) (CVE-2025-27089) | MODERATE | Directus allows updates to non-allowed fields due to overlapping policies | introduced 11.0.0, fixed 11.1.2 | 11.1.2 | 2025-02-19 |
| [GHSA-9qrm-48qf-r2rw](https://github.com/advisories/GHSA-9qrm-48qf-r2rw) (CVE-2024-6533) | LOW | Directus has a DOM-Based cross-site scripting (XSS) via layout_options | introduced 0, fixed 11.3.3 | 11.3.3 | 2025-01-23 |
| [GHSA-pmf4-v838-29hg](https://github.com/advisories/GHSA-pmf4-v838-29hg) (CVE-2025-24353) | MODERATE | Directus allows privilege escalation using Share feature | introduced 0, fixed 11.2.0 | 11.2.0 | 2025-01-23 |
| [GHSA-849r-qrwj-8rv4](https://github.com/advisories/GHSA-849r-qrwj-8rv4) (CVE-2024-54151) | HIGH | Directus allows unauthenticated access to WebSocket events and operations | introduced 11.0.0, fixed 11.3.0 | 11.3.0 | 2024-12-09 |
| [GHSA-r6wx-627v-gh2f](https://github.com/advisories/GHSA-r6wx-627v-gh2f) (CVE-2024-54128) | MODERATE | Directus has an HTML Injection in Comment | introduced 10.10.0, fixed 10.13.4 | 10.13.4 | 2024-12-05 |
| [GHSA-r6wx-627v-gh2f](https://github.com/advisories/GHSA-r6wx-627v-gh2f) (CVE-2024-54128) | MODERATE | Directus has an HTML Injection in Comment | introduced 11.0.0-rc.1, fixed 11.2.2 | 11.2.2 | 2024-12-05 |
| [GHSA-68g8-c275-xf2m](https://github.com/advisories/GHSA-68g8-c275-xf2m) (CVE-2024-46990) | MODERATE | Directus vulnerable to SSRF Loopback IP filter bypass | introduced 0, fixed 10.13.3 | 10.13.3 | 2024-09-18 |
| [GHSA-68g8-c275-xf2m](https://github.com/advisories/GHSA-68g8-c275-xf2m) (CVE-2024-46990) | MODERATE | Directus vulnerable to SSRF Loopback IP filter bypass | introduced 11.0.0, fixed 11.1.0 | 11.1.0 | 2024-09-18 |
| [GHSA-cff8-x7jv-4fm8](https://github.com/advisories/GHSA-cff8-x7jv-4fm8) (CVE-2024-45596) | HIGH | Session is cached for OpenID and OAuth2 if \`redirect\` is not used | introduced 0, fixed 10.13.3 | 10.13.3 | 2024-09-10 |
| [GHSA-cff8-x7jv-4fm8](https://github.com/advisories/GHSA-cff8-x7jv-4fm8) (CVE-2024-45596) | HIGH | Session is cached for OpenID and OAuth2 if \`redirect\` is not used | introduced 11.0.0-rc.1, fixed 11.1.0 | 11.1.0 | 2024-09-10 |
| [GHSA-3fff-gqw3-vj86](https://github.com/advisories/GHSA-3fff-gqw3-vj86) (CVE-2024-6534) | MODERATE | Directus has an insecure object reference via PATH presets | introduced 0, fixed 10.13.2 | 10.13.2 | 2024-08-27 |
| [GHSA-q83v-hq3j-4pq3](https://github.com/advisories/GHSA-q83v-hq3j-4pq3) (withdrawn) | MODERATE | Duplicate Advisory: Improper access control in Directus | introduced 0, last_affected 10.13.0 |  | 2024-08-15 |
| [GHSA-qf6h-p3mr-vmh5](https://github.com/advisories/GHSA-qf6h-p3mr-vmh5) (withdrawn) | MODERATE | Duplicate Advisory: Code injection in Directus | introduced 0, last_affected 10.13.0 |  | 2024-08-15 |
| [GHSA-jgf4-vwc3-r46v](https://github.com/advisories/GHSA-jgf4-vwc3-r46v) (CVE-2024-39896) | HIGH | Directus Allows Single Sign-On User Enumeration | introduced 9.11, fixed 10.13.0 | 10.13.0 | 2024-07-08 |
| [GHSA-hxgm-ghmv-xjjm](https://github.com/advisories/GHSA-hxgm-ghmv-xjjm) (CVE-2024-39701) | HIGH | Directus incorrectly handles \`\_in\` filter | introduced 9.23.0, fixed 10.6.0 | 10.6.0 | 2024-07-08 |
| [GHSA-632p-p495-25m5](https://github.com/advisories/GHSA-632p-p495-25m5) (CVE-2024-36128) | HIGH | Directus is soft-locked by providing a string value to random string util | introduced 0, fixed 10.11.2 | 10.11.2 | 2024-06-04 |
| [GHSA-g65h-35f3-x2w3](https://github.com/advisories/GHSA-g65h-35f3-x2w3) (CVE-2024-34709) | MODERATE | Directus Lacks Session Tokens Invalidation | introduced 10.10.0, fixed 10.11.0 | 10.11.0 | 2024-05-13 |
| [GHSA-p8v3-m643-4xqx](https://github.com/advisories/GHSA-p8v3-m643-4xqx) (CVE-2024-34708) | MODERATE | Directus allows redacted data extraction on the API through "alias" | introduced 0, fixed 10.11.0 | 10.11.0 | 2024-05-13 |
| [GHSA-fr3w-2p22-6w7p](https://github.com/advisories/GHSA-fr3w-2p22-6w7p) (CVE-2024-28239) | MODERATE | URL Redirection to Untrusted Site in OAuth2/OpenID in directus | introduced 0, fixed 10.10.0 | 10.10.0 | 2024-03-12 |
| [GHSA-2ccr-g2rv-h677](https://github.com/advisories/GHSA-2ccr-g2rv-h677) (CVE-2024-28238) | LOW | Session Token in URL in directus | introduced 0, fixed 10.10.0 | 10.10.0 | 2024-03-12 |
| [GHSA-5mhg-wv8w-p59j](https://github.com/advisories/GHSA-5mhg-wv8w-p59j) (CVE-2024-27296) | MODERATE | Directus version number disclosure | introduced 0, fixed 10.8.3 | 10.8.3 | 2024-03-01 |
| [GHSA-qw9g-7549-7wg5](https://github.com/advisories/GHSA-qw9g-7549-7wg5) (CVE-2024-27295) | HIGH | Directus has MySQL accent insensitive email matching | introduced 0, fixed 10.8.3 | 10.8.3 | 2024-03-01 |
| [GHSA-hmgw-9jrg-hf2m](https://github.com/advisories/GHSA-hmgw-9jrg-hf2m) (CVE-2023-45820) | HIGH | Directus crashes on invalid WebSocket message | introduced 10.4.0, fixed 10.6.2 | 10.6.2 | 2023-10-19 |
| [GHSA-22rr-f3p8-5gf8](https://github.com/advisories/GHSA-22rr-f3p8-5gf8) | HIGH | Directus affected by VM2 sandbox escape vulnerability | introduced 0, fixed 10.6.0 | 10.6.0 | 2023-09-15 |
| [GHSA-gggm-66rh-pp98](https://github.com/advisories/GHSA-gggm-66rh-pp98) (CVE-2023-38503) | MODERATE | Incorrect Permission Checking for GraphQL Subscriptions | introduced 10.3.0, fixed 10.5.0 | 10.5.0 | 2023-07-25 |
| [GHSA-3gvp-54v2-2jrp](https://github.com/advisories/GHSA-3gvp-54v2-2jrp) (CVE-2020-19850) | MODERATE | Directus API vulnerable to denial of service | introduced 2.2.0, fixed 2.2.1; versions 2.2.0 | 2.2.1 | 2023-04-04 |
| [GHSA-8vg2-wf3q-mwv7](https://github.com/advisories/GHSA-8vg2-wf3q-mwv7) (CVE-2023-28443) | MODERATE | directus vulnerable to Insertion of Sensitive Information into Log File | introduced 0, fixed 9.23.3 | 9.23.3 | 2023-03-23 |
| [GHSA-m5q3-8wgf-x8xf](https://github.com/advisories/GHSA-m5q3-8wgf-x8xf) (CVE-2023-27481) | MODERATE | Directus vulnerable to extraction of password hashes through export querying | introduced 0, fixed 9.16.0 | 9.16.0 | 2023-03-08 |
| [GHSA-4hmq-ggrm-qfc6](https://github.com/advisories/GHSA-4hmq-ggrm-qfc6) (CVE-2023-27474) | HIGH | directus vulnerable to HTML Injection in Password Reset email to custom Reset URL | introduced 0, fixed 9.23.0 | 9.23.0 | 2023-03-07 |
| [GHSA-j3rg-3rgm-537h](https://github.com/advisories/GHSA-j3rg-3rgm-537h) (CVE-2023-26492) | MODERATE | Directus vulnerable to Server-Side Request Forgery On File Import | introduced 0, fixed 9.23.0 | 9.23.0 | 2023-03-03 |
| [GHSA-77qm-wvqq-fg79](https://github.com/advisories/GHSA-77qm-wvqq-fg79) (CVE-2022-36031) | MODERATE | Directus vulnerable to unhandled exception on illegal filename_disk value | introduced 0, fixed 9.15.0 | 9.15.0 | 2022-08-30 |
| [GHSA-5h75-pvq4-82c9](https://github.com/advisories/GHSA-5h75-pvq4-82c9) (CVE-2022-23080) | MODERATE | Server-Side Request Forgery in Directus | introduced 9.0.0-beta.2, fixed 9.7.0 | 9.7.0 | 2022-06-23 |
| [GHSA-g27j-74fp-xfpr](https://github.com/advisories/GHSA-g27j-74fp-xfpr) (CVE-2022-26969) | CRITICAL | Insecure default value for CORS configuration | introduced 0, fixed 9.7.0 | 9.7.0 | 2022-04-05 |
| [GHSA-xmjj-3c76-5w84](https://github.com/advisories/GHSA-xmjj-3c76-5w84) (CVE-2022-24814) | HIGH | Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') in directus | introduced 0, fixed 9.7.0 | 9.7.0 | 2022-04-05 |
