---
id: "ghsa-package-pypi-nautobot"
title: "nautobot"
aliases:
  - "PyPI/nautobot"
  - "nautobot (PyPI)"
  - "pkg:pypi/nautobot"
ghsaPackage:
  ecosystem: "PyPI"
  name: "nautobot"
  advisories: 35
  moderate: 13
  high: 14
  low: 8
  latest: "2026-09-22"
---

# nautobot

Security advisories reviewed by GitHub for the PyPI package nautobot: 35 advisories (14 high, 13 moderate, 8 low), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=nautobot>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q4c5-2j6f-r476](https://github.com/advisories/GHSA-q4c5-2j6f-r476) (CVE-2026-83805) | MODERATE | Nautobot: Authorization bypass in approval workflow REST API allows self-approval and unauthorized activation of scheduled jobs | introduced 3.0.0, fixed 3.1.8 | 3.1.8 | 2026-09-22 |
| [GHSA-56v6-2fhr-wxgq](https://github.com/advisories/GHSA-56v6-2fhr-wxgq) (CVE-2026-83801) | MODERATE | Nautobot: Stored cross-site scripting (XSS) in object create/edit form help text | introduced 0, fixed 2.4.37 | 2.4.37 | 2026-09-22 |
| [GHSA-56v6-2fhr-wxgq](https://github.com/advisories/GHSA-56v6-2fhr-wxgq) (CVE-2026-83801) | MODERATE | Nautobot: Stored cross-site scripting (XSS) in object create/edit form help text | introduced 3.0.0, fixed 3.1.8 | 3.1.8 | 2026-09-22 |
| [GHSA-p3hx-pwf3-j8wr](https://github.com/advisories/GHSA-p3hx-pwf3-j8wr) (CVE-2026-44798) | HIGH | Nautobot: GitRepository.current_head field should not be writable through REST API | introduced 3.0.0a2, fixed 3.1.2 | 3.1.2 | 2026-05-13 |
| [GHSA-p3hx-pwf3-j8wr](https://github.com/advisories/GHSA-p3hx-pwf3-j8wr) (CVE-2026-44798) | HIGH | Nautobot: GitRepository.current_head field should not be writable through REST API | introduced 0, fixed 2.4.33 | 2.4.33 | 2026-05-13 |
| [GHSA-c35q-vxrp-ph26](https://github.com/advisories/GHSA-c35q-vxrp-ph26) (CVE-2026-44797) | HIGH | Nautobot: Webhook definitions could be used for server-side request forgery (SSRF) | introduced 3.0.0a2, fixed 3.1.2 | 3.1.2 | 2026-05-13 |
| [GHSA-c35q-vxrp-ph26](https://github.com/advisories/GHSA-c35q-vxrp-ph26) (CVE-2026-44797) | HIGH | Nautobot: Webhook definitions could be used for server-side request forgery (SSRF) | introduced 0, fixed 2.4.33 | 2.4.33 | 2026-05-13 |
| [GHSA-qrpw-gjvh-x5gm](https://github.com/advisories/GHSA-qrpw-gjvh-x5gm) (CVE-2026-44796) | MODERATE | Nautobot: Object bulk rename UI actions vulnerable to denial of service by crafted regular expression (REDoS) | introduced 3.0.0a2, fixed 3.1.2 | 3.1.2 | 2026-05-13 |
| [GHSA-qrpw-gjvh-x5gm](https://github.com/advisories/GHSA-qrpw-gjvh-x5gm) (CVE-2026-44796) | MODERATE | Nautobot: Object bulk rename UI actions vulnerable to denial of service by crafted regular expression (REDoS) | introduced 0, fixed 2.4.33 | 2.4.33 | 2026-05-13 |
| [GHSA-wpxj-44w3-2j6x](https://github.com/advisories/GHSA-wpxj-44w3-2j6x) (CVE-2026-44794) | MODERATE | Nautobot: REST API permits creation of GenericForeignKey references to objects that the user should not be able to reference | introduced 3.0.0a2, fixed 3.1.2 | 3.1.2 | 2026-05-13 |
| [GHSA-wpxj-44w3-2j6x](https://github.com/advisories/GHSA-wpxj-44w3-2j6x) (CVE-2026-44794) | MODERATE | Nautobot: REST API permits creation of GenericForeignKey references to objects that the user should not be able to reference | introduced 0, fixed 2.4.33 | 2.4.33 | 2026-05-13 |
| [GHSA-xmpv-j7p2-j873](https://github.com/advisories/GHSA-xmpv-j7p2-j873) (CVE-2026-34203) | LOW | Nautobot: Management of users via REST API does not apply configured password validators | introduced 0, fixed 2.4.30 | 2.4.30 | 2026-03-31 |
| [GHSA-xmpv-j7p2-j873](https://github.com/advisories/GHSA-xmpv-j7p2-j873) (CVE-2026-34203) | LOW | Nautobot: Management of users via REST API does not apply configured password validators | introduced 3.0.0, fixed 3.0.10 | 3.0.10 | 2026-03-31 |
| [GHSA-rh67-4c8j-hjjh](https://github.com/advisories/GHSA-rh67-4c8j-hjjh) (CVE-2025-49143) | MODERATE | Nautobot may allows uploaded media files to be accessible without authentication | introduced 0, fixed 1.6.32 | 1.6.32 | 2025-06-10 |
| [GHSA-rh67-4c8j-hjjh](https://github.com/advisories/GHSA-rh67-4c8j-hjjh) (CVE-2025-49143) | MODERATE | Nautobot may allows uploaded media files to be accessible without authentication | introduced 2.0.0, fixed 2.4.10 | 2.4.10 | 2025-06-10 |
| [GHSA-wjw6-95h5-4jpx](https://github.com/advisories/GHSA-wjw6-95h5-4jpx) (CVE-2025-49142) | MODERATE | Nautobot vulnerable to secrets exposure and data manipulation through Jinja2 templating | introduced 0, fixed 1.6.32 | 1.6.32 | 2025-06-10 |
| [GHSA-wjw6-95h5-4jpx](https://github.com/advisories/GHSA-wjw6-95h5-4jpx) (CVE-2025-49142) | MODERATE | Nautobot vulnerable to secrets exposure and data manipulation through Jinja2 templating | introduced 2.0.0, fixed 2.4.10 | 2.4.10 | 2025-06-10 |
| [GHSA-qmjf-wc2h-6x3q](https://github.com/advisories/GHSA-qmjf-wc2h-6x3q) (CVE-2024-36112) | MODERATE | Nautobot dynamic-group-members doesn't enforce permission restrictions on member objects | introduced 1.3.0, fixed 1.6.23 | 1.6.23 | 2024-05-29 |
| [GHSA-qmjf-wc2h-6x3q](https://github.com/advisories/GHSA-qmjf-wc2h-6x3q) (CVE-2024-36112) | MODERATE | Nautobot dynamic-group-members doesn't enforce permission restrictions on member objects | introduced 2.0.0, fixed 2.2.5 | 2.2.5 | 2024-05-29 |
| [GHSA-r2hr-4v48-fjv3](https://github.com/advisories/GHSA-r2hr-4v48-fjv3) (CVE-2024-34707) | HIGH | Nautobot's BANNER\_\* configuration can be used to inject arbitrary HTML content into Nautobot pages | introduced 0, fixed 1.6.22 | 1.6.22 | 2024-05-13 |
| [GHSA-r2hr-4v48-fjv3](https://github.com/advisories/GHSA-r2hr-4v48-fjv3) (CVE-2024-34707) | HIGH | Nautobot's BANNER\_\* configuration can be used to inject arbitrary HTML content into Nautobot pages | introduced 2.0.0, fixed 2.2.4 | 2.2.4 | 2024-05-13 |
| [GHSA-jxgr-gcj5-cqqg](https://github.com/advisories/GHSA-jxgr-gcj5-cqqg) (CVE-2024-32979) | HIGH | nautobot has reflected Cross-site Scripting potential in all object list views | introduced 1.5.0, fixed 1.6.20 | 1.6.20 | 2024-05-01 |
| [GHSA-jxgr-gcj5-cqqg](https://github.com/advisories/GHSA-jxgr-gcj5-cqqg) (CVE-2024-32979) | HIGH | nautobot has reflected Cross-site Scripting potential in all object list views | introduced 2.0.0, fixed 2.2.3 | 2.2.3 | 2024-05-01 |
| [GHSA-m732-wvh2-7cq4](https://github.com/advisories/GHSA-m732-wvh2-7cq4) (CVE-2024-29199) | LOW | Unauthenticated views may expose information to anonymous users | introduced 0, fixed 1.6.16 | 1.6.16 | 2024-03-26 |
| [GHSA-m732-wvh2-7cq4](https://github.com/advisories/GHSA-m732-wvh2-7cq4) (CVE-2024-29199) | LOW | Unauthenticated views may expose information to anonymous users | introduced 2.0.0, fixed 2.1.9 | 2.1.9 | 2024-03-26 |
| [GHSA-v4xv-795h-rv4h](https://github.com/advisories/GHSA-v4xv-795h-rv4h) (CVE-2024-23345) | HIGH | XSS potential in rendered Markdown fields (comments, description, notes, etc.) | introduced 2.0.0, fixed 2.1.2 | 2.1.2 | 2024-01-23 |
| [GHSA-v4xv-795h-rv4h](https://github.com/advisories/GHSA-v4xv-795h-rv4h) (CVE-2024-23345) | HIGH | XSS potential in rendered Markdown fields (comments, description, notes, etc.) | introduced 0, fixed 1.6.10 | 1.6.10 | 2024-01-23 |
| [GHSA-vf5m-xrhm-v999](https://github.com/advisories/GHSA-vf5m-xrhm-v999) (CVE-2023-51649) | LOW | Nautobot missing object-level permissions enforcement when running Job Buttons | introduced 1.5.14, fixed 1.6.8 | 1.6.8 | 2023-12-22 |
| [GHSA-vf5m-xrhm-v999](https://github.com/advisories/GHSA-vf5m-xrhm-v999) (CVE-2023-51649) | LOW | Nautobot missing object-level permissions enforcement when running Job Buttons | introduced 2.0.0, fixed 2.1.0 | 2.1.0 | 2023-12-22 |
| [GHSA-75mc-3pjc-727q](https://github.com/advisories/GHSA-75mc-3pjc-727q) (CVE-2023-50263) | LOW | Unauthenticated db-file-storage views | introduced 1.1.0, fixed 1.6.7 | 1.6.7 | 2023-12-13 |
| [GHSA-75mc-3pjc-727q](https://github.com/advisories/GHSA-75mc-3pjc-727q) (CVE-2023-50263) | LOW | Unauthenticated db-file-storage views | introduced 2.0.0, fixed 2.0.6 | 2.0.6 | 2023-12-13 |
| [GHSA-cf9f-wmhp-v4pr](https://github.com/advisories/GHSA-cf9f-wmhp-v4pr) (CVE-2023-48705) | HIGH | Cross-site Scripting potential in custom links, job buttons, and computed fields | introduced 0, fixed 1.6.6 | 1.6.6 | 2023-11-22 |
| [GHSA-cf9f-wmhp-v4pr](https://github.com/advisories/GHSA-cf9f-wmhp-v4pr) (CVE-2023-48705) | HIGH | Cross-site Scripting potential in custom links, job buttons, and computed fields | introduced 2.0.0, fixed 2.0.5 | 2.0.5 | 2023-11-22 |
| [GHSA-r2hw-74xv-4gqp](https://github.com/advisories/GHSA-r2hw-74xv-4gqp) (CVE-2023-46128) | HIGH | Nautobot vulnerable to exposure of hashed user passwords via REST API | introduced 2.0.0, fixed 2.0.3 | 2.0.3 | 2023-10-24 |
| [GHSA-8mfq-f5wj-vw5m](https://github.com/advisories/GHSA-8mfq-f5wj-vw5m) (CVE-2023-25657) | HIGH | Nautobot vulnerable to remote code execution via Jinja2 template rendering | introduced 0, fixed 1.5.7 | 1.5.7 | 2023-02-22 |
