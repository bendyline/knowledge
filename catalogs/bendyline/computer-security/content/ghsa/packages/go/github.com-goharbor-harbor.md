---
id: "ghsa-package-go-github.com-goharbor-harbor"
title: "github.com/goharbor/harbor"
aliases:
  - "Go/github.com/goharbor/harbor"
  - "github.com/goharbor/harbor (Go)"
  - "pkg:golang/github.com/goharbor/harbor"
  - "harbor"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/goharbor/harbor"
  advisories: 53
  moderate: 34
  critical: 1
  high: 14
  low: 4
  latest: "2026-03-26"
---

# github.com/goharbor/harbor

Security advisories reviewed by GitHub for the Go package github.com/goharbor/harbor: 53 advisories (1 critical, 14 high, 34 moderate, 4 low), most recently published 2026-03-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgoharbor%2Fharbor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-prh4-vhfh-24mj](https://github.com/advisories/GHSA-prh4-vhfh-24mj) | MODERATE | Harbor: LDAP password and OIDC secret are not redacted in the audit log | introduced 2.13.0, fixed 2.13.5 | 2.13.5 | 2026-03-26 |
| [GHSA-prh4-vhfh-24mj](https://github.com/advisories/GHSA-prh4-vhfh-24mj) | MODERATE | Harbor: LDAP password and OIDC secret are not redacted in the audit log | introduced 2.14.0, fixed 2.14.3 | 2.14.3 | 2026-03-26 |
| [GHSA-hj7x-hmf2-hc2p](https://github.com/advisories/GHSA-hj7x-hmf2-hc2p) (CVE-2026-4404) | CRITICAL | Harbor allows the use of the default password for web UI login | introduced 0, last_affected 2.15.0 |  | 2026-03-23 |
| [GHSA-h27m-3qw8-3pw8](https://github.com/advisories/GHSA-h27m-3qw8-3pw8) (CVE-2025-30086) | MODERATE | Possible ORM Leak Vulnerability in the Harbor | introduced 2.13.0, fixed 2.13.1; versions 2.13.0 | 2.13.1 | 2025-07-23 |
| [GHSA-h27m-3qw8-3pw8](https://github.com/advisories/GHSA-h27m-3qw8-3pw8) (CVE-2025-30086) | MODERATE | Possible ORM Leak Vulnerability in the Harbor | introduced 2.4.0-rc1.1, fixed 2.12.4 | 2.12.4 | 2025-07-23 |
| [GHSA-h27m-3qw8-3pw8](https://github.com/advisories/GHSA-h27m-3qw8-3pw8) (CVE-2025-30086) | MODERATE | Possible ORM Leak Vulnerability in the Harbor | introduced 0, fixed 2.4.0-rc1.0.20250331071157-dce7d9f5cffb | 2.4.0-rc1.0.20250331071157-dce7d9f5cffb | 2025-07-23 |
| [GHSA-f9vc-vf3r-pqqq](https://github.com/advisories/GHSA-f9vc-vf3r-pqqq) (CVE-2025-32019) | MODERATE | Harbor repository description page has Cross-site Scripting vulnerability | introduced 2.12.0-rc1, fixed 2.12.4-rc1 | 2.12.4-rc1 | 2025-07-23 |
| [GHSA-f9vc-vf3r-pqqq](https://github.com/advisories/GHSA-f9vc-vf3r-pqqq) (CVE-2025-32019) | MODERATE | Harbor repository description page has Cross-site Scripting vulnerability | introduced 2.13.0-rc1, fixed 2.13.1-rc1 | 2.13.1-rc1 | 2025-07-23 |
| [GHSA-f9vc-vf3r-pqqq](https://github.com/advisories/GHSA-f9vc-vf3r-pqqq) (CVE-2025-32019) | MODERATE | Harbor repository description page has Cross-site Scripting vulnerability | introduced 2.4.0-rc1.1, last_affected 2.11.2 |  | 2025-07-23 |
| [GHSA-f9vc-vf3r-pqqq](https://github.com/advisories/GHSA-f9vc-vf3r-pqqq) (CVE-2025-32019) | MODERATE | Harbor repository description page has Cross-site Scripting vulnerability | introduced 0, fixed 2.4.0-rc1.0.20250421072404-a13a16383a41 | 2.4.0-rc1.0.20250421072404-a13a16383a41 | 2025-07-23 |
| [GHSA-r864-28pw-8682](https://github.com/advisories/GHSA-r864-28pw-8682) (CVE-2022-31668) | HIGH | Harbor fails to validate the user permissions when updating p2p preheat policies | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2024-11-14 |
| [GHSA-r864-28pw-8682](https://github.com/advisories/GHSA-r864-28pw-8682) (CVE-2022-31668) | HIGH | Harbor fails to validate the user permissions when updating p2p preheat policies | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2024-11-14 |
| [GHSA-hw28-333w-qxp3](https://github.com/advisories/GHSA-hw28-333w-qxp3) (CVE-2024-22278) | HIGH | Harbor fails to validate the user permissions when updating project configurations | introduced 0, fixed 2.9.5 | 2.9.5 | 2024-07-31 |
| [GHSA-hw28-333w-qxp3](https://github.com/advisories/GHSA-hw28-333w-qxp3) (CVE-2024-22278) | HIGH | Harbor fails to validate the user permissions when updating project configurations | introduced 2.10.0, fixed 2.10.3 | 2.10.3 | 2024-07-31 |
| [GHSA-vw63-824v-qf2j](https://github.com/advisories/GHSA-vw63-824v-qf2j) (CVE-2024-22261) | LOW | SQL Injection in Harbor scan log API | introduced 0, fixed 2.8.6 | 2.8.6 | 2024-06-02 |
| [GHSA-vw63-824v-qf2j](https://github.com/advisories/GHSA-vw63-824v-qf2j) (CVE-2024-22261) | LOW | SQL Injection in Harbor scan log API | introduced 2.9.0, fixed 2.9.4 | 2.9.4 | 2024-06-02 |
| [GHSA-vw63-824v-qf2j](https://github.com/advisories/GHSA-vw63-824v-qf2j) (CVE-2024-22261) | LOW | SQL Injection in Harbor scan log API | introduced 2.10.0, fixed 2.10.2 | 2.10.2 | 2024-06-02 |
| [GHSA-5757-v49g-f6r7](https://github.com/advisories/GHSA-5757-v49g-f6r7) (CVE-2024-22244) | MODERATE | Open Redirect URL in Harbor | introduced 0, fixed 2.8.5 | 2.8.5 | 2024-06-02 |
| [GHSA-5757-v49g-f6r7](https://github.com/advisories/GHSA-5757-v49g-f6r7) (CVE-2024-22244) | MODERATE | Open Redirect URL in Harbor | introduced 2.9.0, fixed 2.9.3 | 2.9.3 | 2024-06-02 |
| [GHSA-5757-v49g-f6r7](https://github.com/advisories/GHSA-5757-v49g-f6r7) (CVE-2024-22244) | MODERATE | Open Redirect URL in Harbor | introduced 2.10.0, fixed 2.10.1 | 2.10.1 | 2024-06-02 |
| [GHSA-mq6f-5xh5-hgcf](https://github.com/advisories/GHSA-mq6f-5xh5-hgcf) (CVE-2023-20902) | MODERATE | Harbor timing attack risk | introduced 0, fixed 1.10.18 | 1.10.18 | 2023-10-10 |
| [GHSA-mq6f-5xh5-hgcf](https://github.com/advisories/GHSA-mq6f-5xh5-hgcf) (CVE-2023-20902) | MODERATE | Harbor timing attack risk | introduced 2.0.0, fixed 2.7.3 | 2.7.3 | 2023-10-10 |
| [GHSA-mq6f-5xh5-hgcf](https://github.com/advisories/GHSA-mq6f-5xh5-hgcf) (CVE-2023-20902) | MODERATE | Harbor timing attack risk | introduced 2.8.0, fixed 2.8.3 | 2.8.3 | 2023-10-10 |
| [GHSA-xx9w-464f-7h6f](https://github.com/advisories/GHSA-xx9w-464f-7h6f) (CVE-2022-31667) | MODERATE | Harbor fails to validate the user permissions when updating a robot account | introduced 1.0.0, fixed 1.10.13 | 1.10.13 | 2022-09-16 |
| [GHSA-xx9w-464f-7h6f](https://github.com/advisories/GHSA-xx9w-464f-7h6f) (CVE-2022-31667) | MODERATE | Harbor fails to validate the user permissions when updating a robot account | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2022-09-16 |
| [GHSA-xx9w-464f-7h6f](https://github.com/advisories/GHSA-xx9w-464f-7h6f) (CVE-2022-31667) | MODERATE | Harbor fails to validate the user permissions when updating a robot account | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2022-09-16 |
| [GHSA-8c6p-v837-77f6](https://github.com/advisories/GHSA-8c6p-v837-77f6) (CVE-2022-31669) | MODERATE | Harbor fails to validate the user permissions when updating tag immutability policies | introduced 1.0.0, fixed 1.10.13 | 1.10.13 | 2022-09-16 |
| [GHSA-8c6p-v837-77f6](https://github.com/advisories/GHSA-8c6p-v837-77f6) (CVE-2022-31669) | MODERATE | Harbor fails to validate the user permissions when updating tag immutability policies | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2022-09-16 |
| [GHSA-8c6p-v837-77f6](https://github.com/advisories/GHSA-8c6p-v837-77f6) (CVE-2022-31669) | MODERATE | Harbor fails to validate the user permissions when updating tag immutability policies | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2022-09-16 |
| [GHSA-jf8p-3vjh-pq94](https://github.com/advisories/GHSA-jf8p-3vjh-pq94) (CVE-2022-31666) | HIGH | Harbor fails to validate the user permissions when viewing Webhook policies | introduced 1.0.0, fixed 1.10.13 | 1.10.13 | 2022-09-16 |
| [GHSA-jf8p-3vjh-pq94](https://github.com/advisories/GHSA-jf8p-3vjh-pq94) (CVE-2022-31666) | HIGH | Harbor fails to validate the user permissions when viewing Webhook policies | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2022-09-16 |
| [GHSA-jf8p-3vjh-pq94](https://github.com/advisories/GHSA-jf8p-3vjh-pq94) (CVE-2022-31666) | HIGH | Harbor fails to validate the user permissions when viewing Webhook policies | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2022-09-16 |
| [GHSA-3637-v6vq-xqqw](https://github.com/advisories/GHSA-3637-v6vq-xqqw) (CVE-2022-31670) | HIGH | Harbor fails to validate the user permissions when updating tag retention policies | introduced 1.0.0, fixed 1.10.13 | 1.10.13 | 2022-09-16 |
| [GHSA-3637-v6vq-xqqw](https://github.com/advisories/GHSA-3637-v6vq-xqqw) (CVE-2022-31670) | HIGH | Harbor fails to validate the user permissions when updating tag retention policies | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2022-09-16 |
| [GHSA-3637-v6vq-xqqw](https://github.com/advisories/GHSA-3637-v6vq-xqqw) (CVE-2022-31670) | HIGH | Harbor fails to validate the user permissions when updating tag retention policies | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2022-09-16 |
| [GHSA-q76q-q8hw-hmpw](https://github.com/advisories/GHSA-q76q-q8hw-hmpw) (CVE-2022-31671) | MODERATE | Harbor fails to validate the user permissions when reading job execution logs through the P2P preheat execution logs | introduced 1.0.0, fixed 1.10.13 | 1.10.13 | 2022-09-09 |
| [GHSA-q76q-q8hw-hmpw](https://github.com/advisories/GHSA-q76q-q8hw-hmpw) (CVE-2022-31671) | MODERATE | Harbor fails to validate the user permissions when reading job execution logs through the P2P preheat execution logs | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2022-09-09 |
| [GHSA-q76q-q8hw-hmpw](https://github.com/advisories/GHSA-q76q-q8hw-hmpw) (CVE-2022-31671) | MODERATE | Harbor fails to validate the user permissions when reading job execution logs through the P2P preheat execution logs | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2022-09-09 |
| [GHSA-9wvh-ff5f-xjpj](https://github.com/advisories/GHSA-9wvh-ff5f-xjpj) (CVE-2019-16097) | MODERATE | Missing Authorization in Harbor | introduced 1.7.0, fixed 1.9.0-rc1 | 1.9.0-rc1 | 2022-02-15 |
| [GHSA-38r5-34mr-mvm7](https://github.com/advisories/GHSA-38r5-34mr-mvm7) (CVE-2020-29662) | MODERATE | "catalog's registry v2 api exposed on unauthenticated path in Harbor" | introduced 0, fixed 2.0.5 | 2.0.5 | 2022-02-12 |
| [GHSA-38r5-34mr-mvm7](https://github.com/advisories/GHSA-38r5-34mr-mvm7) (CVE-2020-29662) | MODERATE | "catalog's registry v2 api exposed on unauthenticated path in Harbor" | introduced 2.1.0, fixed 2.1.2 | 2.1.2 | 2022-02-12 |
| [GHSA-q9x4-q76f-5h5j](https://github.com/advisories/GHSA-q9x4-q76f-5h5j) (CVE-2019-19030) | MODERATE | Unauthenticated users can exploit an enumeration vulnerability in Harbor (CVE-2019-19030) | introduced 1.7.0, fixed 1.10.3 | 1.10.3 | 2022-02-11 |
| [GHSA-q9x4-q76f-5h5j](https://github.com/advisories/GHSA-q9x4-q76f-5h5j) (CVE-2019-19030) | MODERATE | Unauthenticated users can exploit an enumeration vulnerability in Harbor (CVE-2019-19030) | introduced 2.0.0, fixed 2.0.1 | 2.0.1 | 2022-02-11 |
| [GHSA-33p6-fx42-7rf5](https://github.com/advisories/GHSA-33p6-fx42-7rf5) (CVE-2020-13788) | LOW | Harbor is vulnerable to a limited Server-Side Request Forgery (SSRF) (CVE-2020-13788) | introduced 1.8.0, fixed 2.0.1 | 2.0.1 | 2022-02-11 |
| [GHSA-q9p8-33wc-h432](https://github.com/advisories/GHSA-q9p8-33wc-h432) (CVE-2020-13794) | MODERATE | Authenticated users can exploit an enumeration vulnerability in Harbor | introduced 0, fixed 2.0.3 | 2.0.3 | 2021-05-24 |
| [GHSA-rffr-c932-cpxv](https://github.com/advisories/GHSA-rffr-c932-cpxv) (CVE-2019-19025) | HIGH | Cross-site Request Forgery (CSRF) in Cloud Native Computing Foundation Harbor | introduced 1.7.0, fixed 1.8.6 | 1.8.6 | 2021-05-18 |
| [GHSA-rffr-c932-cpxv](https://github.com/advisories/GHSA-rffr-c932-cpxv) (CVE-2019-19025) | HIGH | Cross-site Request Forgery (CSRF) in Cloud Native Computing Foundation Harbor | introduced 1.9.0, fixed 1.9.3 | 1.9.3 | 2021-05-18 |
| [GHSA-w4x5-jqq4-qc8x](https://github.com/advisories/GHSA-w4x5-jqq4-qc8x) (CVE-2019-19026) | MODERATE | SQL Injection in Cloud Native Computing Foundation Harbor | introduced 1.7.0, fixed 1.8.6 | 1.8.6 | 2021-05-18 |
| [GHSA-w4x5-jqq4-qc8x](https://github.com/advisories/GHSA-w4x5-jqq4-qc8x) (CVE-2019-19026) | MODERATE | SQL Injection in Cloud Native Computing Foundation Harbor | introduced 1.9.0, fixed 1.9.3 | 1.9.3 | 2021-05-18 |
| [GHSA-jr34-mff8-pc6f](https://github.com/advisories/GHSA-jr34-mff8-pc6f) (CVE-2019-19029) | HIGH | SQL Injection in Cloud Native Computing Foundation Harbor | introduced 1.7.0, fixed 1.8.6 | 1.8.6 | 2021-05-18 |
| [GHSA-jr34-mff8-pc6f](https://github.com/advisories/GHSA-jr34-mff8-pc6f) (CVE-2019-19029) | HIGH | SQL Injection in Cloud Native Computing Foundation Harbor | introduced 1.9.0, fixed 1.9.3 | 1.9.3 | 2021-05-18 |
| [GHSA-q6cj-6jvq-jwmh](https://github.com/advisories/GHSA-q6cj-6jvq-jwmh) (CVE-2019-19023) | MODERATE | Privilege Escalation in Cloud Native Computing Foundation Harbor | introduced 1.7.0, fixed 1.8.6 | 1.8.6 | 2021-05-18 |
| [GHSA-q6cj-6jvq-jwmh](https://github.com/advisories/GHSA-q6cj-6jvq-jwmh) (CVE-2019-19023) | MODERATE | Privilege Escalation in Cloud Native Computing Foundation Harbor | introduced 1.9.0, fixed 1.9.3 | 1.9.3 | 2021-05-18 |
