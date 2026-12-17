---
id: "ghsa-package-pypi-wger"
title: "wger"
aliases:
  - "PyPI/wger"
  - "wger (PyPI)"
  - "pkg:pypi/wger"
ghsaPackage:
  ecosystem: "PyPI"
  name: "wger"
  advisories: 20
  moderate: 9
  high: 8
  critical: 2
  low: 1
  latest: "2026-10-07"
---

# wger

Security advisories reviewed by GitHub for the PyPI package wger: 20 advisories (2 critical, 8 high, 9 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=wger>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rjpf-7pf5-q54x](https://github.com/advisories/GHSA-rjpf-7pf5-q54x) (CVE-2026-46438) | MODERATE | wger: Cross-User Data Corruption via Missing Ownership Check on WorkoutLog.slot_entry | introduced 0, last_affected 2.1 |  | 2026-10-07 |
| [GHSA-x249-cx55-2h87](../../2026/10/GHSA-x249-cx55-2h87.md) (CVE-2026-46434) | HIGH | wger: Trainer Privilege Escalation - Improper Privilege Management | introduced 0, last_affected 2.1 |  | 2026-10-07 |
| [GHSA-v3x9-6gg8-c2c9](https://github.com/advisories/GHSA-v3x9-6gg8-c2c9) (CVE-2026-46437) | MODERATE | wger: API credentials remain valid after logout/password change | introduced 0, last_affected 2.1 |  | 2026-10-07 |
| [GHSA-xf64-4pmc-h8qf](https://github.com/advisories/GHSA-xf64-4pmc-h8qf) (CVE-2026-45161) | MODERATE | wger: trainer_login accepts GET - CSRF bypass enables forced session rebinding | introduced 0, last_affected 2.1 |  | 2026-10-07 |
| [GHSA-c72h-82w6-rqfp](../../2026/10/GHSA-c72h-82w6-rqfp.md) (CVE-2026-43976) | HIGH | wger: cross-tenant admin notes/contracts leak via gym=None bypass (5 views) | introduced 0, last_affected 2.1 |  | 2026-10-07 |
| [GHSA-mw8f-w6p8-xrf4](https://github.com/advisories/GHSA-mw8f-w6p8-xrf4) | HIGH | wger: cross-tenant account deletion / deactivation / activation by gym.manage_gym + gym=None | introduced 0, last_affected 2.5 |  | 2026-05-20 |
| [GHSA-9qpr-vc49-hqg2](https://github.com/advisories/GHSA-9qpr-vc49-hqg2) (CVE-2026-43978) | HIGH | wger: Privilege escalation via trainer-login session chaining allows gym trainer to impersonate gym manager | introduced 0, last_affected 2.5 |  | 2026-05-14 |
| [GHSA-cj9g-27ph-4cgv](https://github.com/advisories/GHSA-cj9g-27ph-4cgv) (CVE-2026-43977) | HIGH | wger Vulnerable to IDOR: Authenticated Users Can Read Any User's Private Workout Session Data via Template Routine API | introduced 0, last_affected 2.5 |  | 2026-05-14 |
| [GHSA-v25j-wqcw-fvhj](https://github.com/advisories/GHSA-v25j-wqcw-fvhj) | MODERATE | wger has an Uncontrolled Resource Consumption issue | introduced 0, last_affected 2.5 |  | 2026-05-13 |
| [GHSA-vqv8-j3mj-wjxj](https://github.com/advisories/GHSA-vqv8-j3mj-wjxj) | MODERATE | wger: trainer_login open redirect - ?next= parameter not validated against host | introduced 0, fixed 2.6 | 2.6 | 2026-05-06 |
| [GHSA-mhc8-p3jx-84mm](https://github.com/advisories/GHSA-mhc8-p3jx-84mm) (CVE-2026-43948) | CRITICAL | wger: cross-tenant password reset and plaintext disclosure via gym=None bypass | introduced 0, fixed 2.6 | 2.6 | 2026-05-06 |
| [GHSA-xq9m-hmp9-fw87](https://github.com/advisories/GHSA-xq9m-hmp9-fw87) | HIGH | wger: CSV/TSV formula injection in gym member export (first_name/last_name) | introduced 0, fixed 2.6 | 2.6 | 2026-05-06 |
| [GHSA-6f54-qjvm-wwq3](https://github.com/advisories/GHSA-6f54-qjvm-wwq3) (CVE-2026-40353) | MODERATE | wger has Stored XSS via Unescaped License Attribution Fields | introduced 0, last_affected 2.4 |  | 2026-04-16 |
| [GHSA-xppv-4jrx-qf8m](https://github.com/advisories/GHSA-xppv-4jrx-qf8m) (CVE-2026-40474) | HIGH | wger has Broken Access Control in Global Gym Configuration Update Endpoint | introduced 0, last_affected 2.1 |  | 2026-04-16 |
| [GHSA-g8gc-6c4h-jg86](https://github.com/advisories/GHSA-g8gc-6c4h-jg86) (CVE-2026-27839) | MODERATE | wger: IDOR in nutritional_values endpoints exposes private dietary data via direct ORM lookup | introduced 0, last_affected 2.1 |  | 2026-02-26 |
| [GHSA-42cr-w2gr-m54q](https://github.com/advisories/GHSA-42cr-w2gr-m54q) (CVE-2026-27838) | LOW | wger: IDOR via user-unscoped cache keys on routine API actions exposes workout data | introduced 0, last_affected 2.1 |  | 2026-02-26 |
| [GHSA-xf68-8hjw-7mpm](https://github.com/advisories/GHSA-xf68-8hjw-7mpm) (CVE-2026-27835) | MODERATE | wger: IDOR in RepetitionsConfig and MaxRepetitionsConfig API leak other users' workout data | introduced 0, last_affected 2.1 |  | 2026-02-26 |
| [GHSA-8m9p-3926-gffr](https://github.com/advisories/GHSA-8m9p-3926-gffr) (CVE-2023-38758) | MODERATE | wger Workout Manager Cross-site Scripting vulnerability | introduced 0, last_affected 2.2.0a3 |  | 2023-08-08 |
| [GHSA-wrw3-qmqw-4x9w](https://github.com/advisories/GHSA-wrw3-qmqw-4x9w) (CVE-2023-38759) | HIGH | wger Workout Manager Cross-Site Request Forgery vulnerability | introduced 0, last_affected 2.2.0a3 |  | 2023-08-08 |
| [GHSA-gr58-76rp-mmg4](https://github.com/advisories/GHSA-gr58-76rp-mmg4) (CVE-2022-2650) | CRITICAL | wger vulnerable to brute force attempts | introduced 0, fixed 2.2 | 2.2 | 2022-11-24 |
