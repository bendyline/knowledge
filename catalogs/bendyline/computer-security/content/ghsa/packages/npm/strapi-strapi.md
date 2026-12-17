---
id: "ghsa-package-npm-strapi-strapi"
title: "@strapi/strapi"
aliases:
  - "npm/@strapi/strapi"
  - "@strapi/strapi (npm)"
  - "pkg:npm/@strapi/strapi"
ghsaPackage:
  ecosystem: "npm"
  name: "@strapi/strapi"
  advisories: 11
  critical: 1
  moderate: 3
  high: 7
  latest: "2026-05-14"
---

# @strapi/strapi

Security advisories reviewed by GitHub for the npm package @strapi/strapi: 11 advisories (1 critical, 7 high, 3 moderate), most recently published 2026-05-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40strapi%2Fstrapi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rjg2-95x7-8qmx](https://github.com/advisories/GHSA-rjg2-95x7-8qmx) (CVE-2026-27886) | CRITICAL | Strapi may leak sensitive data via relational filtering due to lack of query sanitization | introduced 4.0.0, fixed 5.37.0 | 5.37.0 | 2026-05-14 |
| [GHSA-4r8w-3jww-m2rp](https://github.com/advisories/GHSA-4r8w-3jww-m2rp) (CVE-2025-3930) | MODERATE | Strapi is vulnerable to Insufficient Session Expiration | introduced 0, fixed 5.24.1 | 5.24.1 | 2025-10-16 |
| [GHSA-p9ff-j98v-p435](https://github.com/advisories/GHSA-p9ff-j98v-p435) (CVE-2024-37818) | HIGH | Strapi Server-Side Request Forgery (SSRF) | versions 4.24.4 |  | 2024-06-20 |
| [GHSA-gc7p-j5xm-xxh2](https://github.com/advisories/GHSA-gc7p-j5xm-xxh2) (CVE-2023-39345) | HIGH | Unauthorized Access to Private Fields in User Registration API | introduced 4.0.0, fixed 4.13.1 | 4.13.1 | 2023-11-03 |
| [GHSA-chmr-rg2f-9jmf](https://github.com/advisories/GHSA-chmr-rg2f-9jmf) (CVE-2023-34093) | MODERATE | Making all attributes on a content-type public without noticing it | introduced 0, fixed 4.10.8 | 4.10.8 | 2023-07-25 |
| [GHSA-jjqf-j4w7-92w8](https://github.com/advisories/GHSA-jjqf-j4w7-92w8) (CVE-2023-22894) (known exploited: [CVE-2023-22894](../../../kev/2026/CVE-2023-22894.md)) | HIGH | Strapi leaking sensitive user information by filtering on private fields | introduced 3.2.1, fixed 4.8.0 | 4.8.0 | 2023-04-19 |
| [GHSA-4phg-hpqm-c3j4](https://github.com/advisories/GHSA-4phg-hpqm-c3j4) (CVE-2022-31367) | HIGH | Strapi mishandles hidden attributes within admin API responses | introduced 4.0.0-next.0, fixed 4.1.10 | 4.1.10 | 2022-09-28 |
| [GHSA-4vm8-j95f-j6v5](https://github.com/advisories/GHSA-4vm8-j95f-j6v5) (CVE-2022-32114) | MODERATE | Strapi 4.1.12 Cross-site Scripting via crafted file | introduced 0, last_affected 4.1.12 |  | 2022-07-14 |
| [GHSA-f6fm-r26q-p747](https://github.com/advisories/GHSA-f6fm-r26q-p747) (CVE-2022-30617) | HIGH | Improper Removal of Sensitive Information Before Storage or Transfer in Strapi | introduced 0, fixed 4.0.0-beta.15 | 4.0.0-beta.15 | 2022-05-20 |
| [GHSA-vgj7-895j-gpr6](https://github.com/advisories/GHSA-vgj7-895j-gpr6) (CVE-2022-30618) | HIGH | Improper Removal of Sensitive Information Before Storage or Transfer in Strapi | introduced 0, fixed 4.1.9 | 4.1.9 | 2022-05-20 |
| [GHSA-85vg-grr5-pw42](https://github.com/advisories/GHSA-85vg-grr5-pw42) (CVE-2021-46440) | HIGH | Insecure password handling vulnerability in Strapi | introduced 4.0.0, fixed 4.1.5 | 4.1.5 | 2022-05-04 |
