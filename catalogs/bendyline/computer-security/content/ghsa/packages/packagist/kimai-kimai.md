---
id: "ghsa-package-packagist-kimai-kimai"
title: "kimai/kimai"
aliases:
  - "Packagist/kimai/kimai"
  - "kimai/kimai (Packagist)"
  - "pkg:composer/kimai/kimai"
  - "kimai"
ghsaPackage:
  ecosystem: "Packagist"
  name: "kimai/kimai"
  advisories: 34
  moderate: 21
  high: 4
  critical: 2
  low: 7
  latest: "2026-12-07"
---

# kimai/kimai

Security advisories reviewed by GitHub for the Packagist package kimai/kimai: 34 advisories (2 critical, 4 high, 21 moderate, 7 low), most recently published 2026-12-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=kimai%2Fkimai>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9cxw-hp3c-637x](https://github.com/advisories/GHSA-9cxw-hp3c-637x) (CVE-2026-63008) | MODERATE | Kimai: DQL Injection via unsanitized search term meta-field name in SearchHelper | introduced 0, fixed 2.60.0 | 2.60.0 | 2026-12-07 |
| [GHSA-rw46-qg69-vg6h](https://github.com/advisories/GHSA-rw46-qg69-vg6h) (CVE-2026-52828) | MODERATE | Kimai: ExportTemplate CRUD Missing Authorization Check Allows Unauthorized TEAMLEAD Access | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-14 |
| [GHSA-v8hx-4vx8-wc96](https://github.com/advisories/GHSA-v8hx-4vx8-wc96) (CVE-2026-52827) | HIGH | Kimai: Pre-2FA KIMAI_SESSION cookie grants full authenticated REST API access, bypassing TOTP | introduced 0, fixed 2.59.0 | 2.59.0 | 2026-07-14 |
| [GHSA-2xgg-2x8h-8xw4](https://github.com/advisories/GHSA-2xgg-2x8h-8xw4) (CVE-2026-52826) | MODERATE | Kimai: Improper Authorization in Project, Customer, and Activity Rate Edit Endpoints Allows Cross-Scope Rate Manipulation | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-07-14 |
| [GHSA-xv4r-4885-gwpg](https://github.com/advisories/GHSA-xv4r-4885-gwpg) (CVE-2026-52825) | MODERATE | Kimai has Improper Authorization in Team Member and Team Activity Assignment APIs Which Allows Expansion of Team Scope Beyond Authorized Visibility | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-14 |
| [GHSA-jr9p-4h4j-6c58](https://github.com/advisories/GHSA-jr9p-4h4j-6c58) (CVE-2026-52824) | CRITICAL | Kimai: Default APP_SECRET in Docker Image Enables Cookie Forgery and Account Takeover | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-14 |
| [GHSA-r8vr-m544-qh4h](https://github.com/advisories/GHSA-r8vr-m544-qh4h) (CVE-2026-52823) | MODERATE | Kimai: Login CSRF in the Timesheet Stop and Restart API Endpoints Allows Unauthorized State Changes | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-14 |
| [GHSA-c6w6-57jj-62vh](https://github.com/advisories/GHSA-c6w6-57jj-62vh) (CVE-2026-52822) | MODERATE | Improper Authorization in Kimai Timesheet Restart and Duplicate Allows New Timesheets After Project Access Revocation | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-14 |
| [GHSA-3q6q-26vg-v97x](https://github.com/advisories/GHSA-3q6q-26vg-v97x) (CVE-2026-52821) | MODERATE | Kimai: Improper Authorization Through Activity Creation with Preset Project Allows Creation Under Unauthorized Projects | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-07-14 |
| [GHSA-vrr2-g9gh-c3jc](https://github.com/advisories/GHSA-vrr2-g9gh-c3jc) (CVE-2026-52820) | MODERATE | Kimai: Timesheet PATCH/POST allows assigning to project outside user's team via query_builder OR-bypass | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-07-13 |
| [GHSA-4m8q-55qv-9pwp](https://github.com/advisories/GHSA-4m8q-55qv-9pwp) (CVE-2026-52819) | MODERATE | Kimai: Teamlead authorization bypass in GET /api/timesheets allows reading other users' timesheet records without being teamlead of the target | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-07-13 |
| [GHSA-pgcc-vfmc-7cw5](https://github.com/advisories/GHSA-pgcc-vfmc-7cw5) (CVE-2026-49992) | MODERATE | Kimai: Login CSRF in Default Team Creation Endpoints Allows Unauthorized Team and Permission Structure Changes | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-13 |
| [GHSA-pj8j-p4g4-4vw8](https://github.com/advisories/GHSA-pj8j-p4g4-4vw8) (CVE-2026-49865) | MODERATE | Kimai has Server-Side Request Forgery in Invoice PDF Rendering via Markdown Image URLs | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-10 |
| [GHSA-j5mc-p8qg-39j7](https://github.com/advisories/GHSA-j5mc-p8qg-39j7) | LOW | Kimai Favorite Timesheet Add and Remove Endpoints Allows Cross-User Bookmark Manipulation | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-07-02 |
| [GHSA-m492-gv72-xvxj](https://github.com/advisories/GHSA-m492-gv72-xvxj) | LOW | Kimai Password Reset Link Remains Valid After Password Change | introduced 0, fixed 2.58.0 | 2.58.0 | 2026-07-01 |
| [GHSA-h5fh-7hwr-97mw](https://github.com/advisories/GHSA-h5fh-7hwr-97mw) (CVE-2026-44298) | MODERATE | Kimai has an arbitrary file read in its invoice PDF renderer (admin) | introduced 2.32.0, fixed 2.56 | 2.56 | 2026-05-08 |
| [GHSA-vrqv-52x7-rm4v](https://github.com/advisories/GHSA-vrqv-52x7-rm4v) | MODERATE | Kimai's Twig function config() leaks server-wide secrets (LDAP bind password, SAML SP private key) via invoice/export templates | introduced 0, fixed 2.56.0 | 2.56.0 | 2026-05-06 |
| [GHSA-9g2q-w3w2-vf7q](https://github.com/advisories/GHSA-9g2q-w3w2-vf7q) | MODERATE | Kimai has Missing Voter Check that Allows Cross-Team Timesheet Manipulation | introduced 0, fixed 2.56.0 | 2.56.0 | 2026-05-06 |
| [GHSA-3xc2-h5r3-wv3r](https://github.com/advisories/GHSA-3xc2-h5r3-wv3r) (CVE-2026-42267) | MODERATE | Kimai vulnerable to formula Injection via tag names in XLSX export | introduced 2.27.0, fixed 2.54.0 | 2.54.0 | 2026-05-05 |
| [GHSA-jv9x-w4gm-hwcm](https://github.com/advisories/GHSA-jv9x-w4gm-hwcm) (CVE-2026-41498) | LOW | Kimai has Missing Object-Level Authorization in the Team API | introduced 0, fixed 2.54.0 | 2.54.0 | 2026-04-24 |
| [GHSA-jrc6-fmhw-fpq2](https://github.com/advisories/GHSA-jrc6-fmhw-fpq2) | LOW | Kimai: Username enumeration via timing on X-AUTH-USER | introduced 0, fixed 2.54.0 | 2.54.0 | 2026-04-17 |
| [GHSA-qh43-xrjm-4ggp](https://github.com/advisories/GHSA-qh43-xrjm-4ggp) (CVE-2026-40486) | MODERATE | Kimai's User Preferences API allows standard users to modify restricted attributes: hourly_rate, internal_rate | introduced 0, fixed 2.53.0 | 2.53.0 | 2026-04-15 |
| [GHSA-g82g-m9vx-vhjg](https://github.com/advisories/GHSA-g82g-m9vx-vhjg) (CVE-2026-40479) | MODERATE | Kimai has Stored XSS via Incomplete HTML Attribute Escaping in Team Member Widget | introduced 0, fixed 2.53.0 | 2.53.0 | 2026-04-15 |
| [GHSA-rh42-6rj2-xwmc](https://github.com/advisories/GHSA-rh42-6rj2-xwmc) | LOW | Kimai leaks API Token Hash via Invoice Twig Template | introduced 0, fixed 2.53.0 | 2.53.0 | 2026-04-14 |
| [GHSA-3jp4-mhh4-gcgr](https://github.com/advisories/GHSA-3jp4-mhh4-gcgr) | LOW | Kimai has an Open Redirect via Unvalidated RelayState in SAML ACS Handler | introduced 0, fixed 2.53.0 | 2.53.0 | 2026-04-14 |
| [GHSA-v33r-r6h2-8wr7](https://github.com/advisories/GHSA-v33r-r6h2-8wr7) (CVE-2026-28685) | MODERATE | Kimai's API invoice endpoint missing customer-level access control (IDOR) | introduced 0, fixed 2.51.0 | 2.51.0 | 2026-03-04 |
| [GHSA-9278-6hcj-2p4j](https://github.com/advisories/GHSA-9278-6hcj-2p4j) (CVE-2019-25317) | MODERATE | Kimai 2 vulnerable to persistent cross-site scripting in the timesheet descriptions | introduced 0, fixed 1.1 | 1.1 | 2026-02-11 |
| [GHSA-jg2j-2w24-54cg](https://github.com/advisories/GHSA-jg2j-2w24-54cg) (CVE-2026-23626) | MODERATE | Kimai has an Authenticated Server-Side Template Injection (SSTI) | introduced 0, fixed 2.46.0 | 2.46.0 | 2026-01-20 |
| [GHSA-cv8h-r7r5-vwj9](https://github.com/advisories/GHSA-cv8h-r7r5-vwj9) (CVE-2023-53957) | HIGH | Kimai contains a SameSite cookie vulnerability | introduced 0, last_affected 1.30.10 |  | 2025-12-19 |
| [GHSA-534c-hcr7-67jg](https://github.com/advisories/GHSA-534c-hcr7-67jg) | HIGH | Kimai has an XXE Leading to Local File Read | introduced 0, fixed 2.21.0 | 2.21.0 | 2024-09-17 |
| [GHSA-6f3v-2r2j-2rpr](https://github.com/advisories/GHSA-6f3v-2r2j-2rpr) (CVE-2024-4596) | LOW | Kimai information disclosure vulnerability | introduced 0, fixed 2.16.0 | 2.16.0 | 2024-05-07 |
| [GHSA-cj3c-5xpm-cx94](https://github.com/advisories/GHSA-cj3c-5xpm-cx94) (CVE-2024-29200) | MODERATE | Kimai API returns timesheet entries a user should not be authorized to view | introduced 0, fixed 2.13.0 | 2.13.0 | 2024-03-29 |
| [GHSA-fjhg-96cp-6fcw](https://github.com/advisories/GHSA-fjhg-96cp-6fcw) (CVE-2023-46245) | HIGH | Kimai (Authenticated) SSTI to RCE by Uploading a Malicious Twig File | introduced 0, fixed 2.1.0 | 2.1.0 | 2023-10-30 |
| [GHSA-r58m-v5pr-jhhq](https://github.com/advisories/GHSA-r58m-v5pr-jhhq) (CVE-2020-19825) | CRITICAL | Cross-site Scripting in kimai/kimai | introduced 0, fixed 1.1 | 1.1 | 2023-02-16 |
