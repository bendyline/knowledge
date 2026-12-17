---
id: "ghsa-package-packagist-pterodactyl-panel"
title: "pterodactyl/panel"
aliases:
  - "Packagist/pterodactyl/panel"
  - "pterodactyl/panel (Packagist)"
  - "pkg:composer/pterodactyl/panel"
  - "panel"
ghsaPackage:
  ecosystem: "Packagist"
  name: "pterodactyl/panel"
  advisories: 20
  high: 6
  moderate: 9
  low: 3
  critical: 2
  latest: "2026-07-28"
---

# pterodactyl/panel

Security advisories reviewed by GitHub for the Packagist package pterodactyl/panel: 20 advisories (2 critical, 6 high, 9 moderate, 3 low), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=pterodactyl%2Fpanel>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8r6w-3qq5-4p4r](https://github.com/advisories/GHSA-8r6w-3qq5-4p4r) (CVE-2026-54593) | HIGH | Pterodactyl's improper JWT scoping allows subuser to upload files when not explicitly granted \`file.create\` permissions | introduced 0, fixed 1.12.3 | 1.12.3 | 2026-07-28 |
| [GHSA-xvc3-826v-xf47](https://github.com/advisories/GHSA-xvc3-826v-xf47) (CVE-2026-61609) | HIGH | Pterodactyl's shared global rate-limit key on login and 2FA checkpoint enables unauthenticated panel-wide authentication lockout (DoS) | introduced 1.7.0, fixed 1.13.0 | 1.13.0 | 2026-07-28 |
| [GHSA-j7f5-gfqm-pcx3](https://github.com/advisories/GHSA-j7f5-gfqm-pcx3) | MODERATE | Pterodactyl Panel: Client email change endpoint allows enumeration of accounts in system | introduced 0, fixed 1.12.3 | 1.12.3 | 2026-06-26 |
| [GHSA-fgmm-w5cx-vrfw](https://github.com/advisories/GHSA-fgmm-w5cx-vrfw) (CVE-2026-35202) | LOW | Pterodactyl has a database resource limit bypass via race condition in Client API | introduced 0, fixed 1.12.3 | 1.12.3 | 2026-05-26 |
| [GHSA-g7vw-f8p5-c728](https://github.com/advisories/GHSA-g7vw-f8p5-c728) (CVE-2026-26016) | CRITICAL | Pterodactyl Panel Allows Cross-Node Server Configuration Disclosure via Remote API Missing Authorization | introduced 0, fixed 1.12.1 | 1.12.1 | 2026-02-17 |
| [GHSA-hr7j-63v7-vj7g](https://github.com/advisories/GHSA-hr7j-63v7-vj7g) | HIGH | Pterodactyl Panel's SFTP sessions remain active after user account deletion or password change | introduced 0, fixed 1.12.1 | 1.12.1 | 2026-02-17 |
| [GHSA-jw2v-cq5x-q68g](https://github.com/advisories/GHSA-jw2v-cq5x-q68g) (CVE-2025-69198) | MODERATE | Pterodactyl improperly locks resources allowing raced queries to create more resources than alloted | introduced 0, fixed 1.12.0 | 1.12.0 | 2026-01-20 |
| [GHSA-rgmp-4873-r683](https://github.com/advisories/GHSA-rgmp-4873-r683) (CVE-2025-69197) | MODERATE | Pterodactyl TOTPs can be reused during validity window | introduced 0, fixed 1.12.0 | 1.12.0 | 2026-01-06 |
| [GHSA-8c39-xppg-479c](https://github.com/advisories/GHSA-8c39-xppg-479c) (CVE-2025-68954) | HIGH | Pterodactyl does not revoke SFTP access when server is deleted or permissions reduced | introduced 0, fixed 1.12.0 | 1.12.0 | 2026-01-06 |
| [GHSA-mgr9-6c2j-jxrq](https://github.com/advisories/GHSA-mgr9-6c2j-jxrq) | LOW | Pterodactyl has a Reflected XSS vulnerability in “Create New Database Host” | introduced 0, fixed 1.12.0 | 1.12.0 | 2025-12-30 |
| [GHSA-24wv-6c99-f843](https://github.com/advisories/GHSA-24wv-6c99-f843) (CVE-2025-49132) | CRITICAL | Pterodactyl Panel Allows Unauthenticated Arbitrary Remote Code Execution | introduced 0, fixed 1.11.11 | 1.11.11 | 2025-06-19 |
| [GHSA-c479-wq8g-57hr](https://github.com/advisories/GHSA-c479-wq8g-57hr) (CVE-2024-49762) | MODERATE | Pterodactyl Panel has plain-text logging of user passwords when two-factor authentication is disabled | introduced 0, fixed 1.11.8 | 1.11.8 | 2024-10-24 |
| [GHSA-384w-wffr-x63q](https://github.com/advisories/GHSA-384w-wffr-x63q) (CVE-2024-34067) | MODERATE | Pterodactyl panel's admin area vulnerable to Cross-site Scripting | introduced 0, fixed 1.11.6 | 1.11.6 | 2024-05-03 |
| [GHSA-fg52-xjfc-9rh8](https://github.com/advisories/GHSA-fg52-xjfc-9rh8) (CVE-2019-1020002) | HIGH | Pterodactyl vulnerable to 2FA Sniffing | introduced 0, fixed 0.7.14 | 0.7.14 | 2022-05-24 |
| [GHSA-7v3x-h7r2-34jv](https://github.com/advisories/GHSA-7v3x-h7r2-34jv) | MODERATE | Insufficient Session Expiration in Pterodactyl API | introduced 0, fixed 1.7.0 | 1.7.0 | 2022-01-21 |
| [GHSA-wwgq-9jhf-qgw6](https://github.com/advisories/GHSA-wwgq-9jhf-qgw6) (CVE-2021-41273) | MODERATE | Cross-Site Request Forgery allowing sending of test emails and generation of node auto-deployment keys | introduced 0, fixed 1.6.6 | 1.6.6 | 2021-11-18 |
| [GHSA-m49f-hcxp-6hm6](https://github.com/advisories/GHSA-m49f-hcxp-6hm6) (CVE-2021-41176) | LOW | pterodactyl/panel CSRF allowing an external page to trigger a user logout event | introduced 1.0.0, fixed 1.6.3 | 1.6.3 | 2021-10-25 |
| [GHSA-5vfx-8w6m-h3v4](https://github.com/advisories/GHSA-5vfx-8w6m-h3v4) (CVE-2021-41129) | HIGH | Pterodactyl Panel vulnerable to authentication bypass due to improper user-provided security token verification | introduced 1.0.0, fixed 1.6.2 | 1.6.2 | 2021-10-04 |
| [GHSA-5822-pw57-vv37](https://github.com/advisories/GHSA-5822-pw57-vv37) | MODERATE | XSS vulnerability when listing users on add & modify server pages. | introduced 0, fixed 0.7.19 | 0.7.19 | 2020-10-08 |
| [GHSA-5822-pw57-vv37](https://github.com/advisories/GHSA-5822-pw57-vv37) | MODERATE | XSS vulnerability when listing users on add & modify server pages. | introduced 1.0.0-rc.0, fixed 1.0.0-rc.7 | 1.0.0-rc.7 | 2020-10-08 |
