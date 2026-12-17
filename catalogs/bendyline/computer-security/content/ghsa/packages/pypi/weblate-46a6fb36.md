---
id: "ghsa-package-pypi-weblate-46a6fb36"
title: "Weblate"
aliases:
  - "PyPI/Weblate"
  - "Weblate (PyPI)"
  - "pkg:pypi/Weblate"
ghsaPackage:
  ecosystem: "PyPI"
  name: "Weblate"
  advisories: 18
  high: 6
  moderate: 8
  critical: 1
  low: 3
  latest: "2026-08-28"
---

# Weblate

Security advisories reviewed by GitHub for the PyPI package Weblate: 18 advisories (1 critical, 6 high, 8 moderate, 3 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=Weblate>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2q2q-jr9g-v9rf](https://github.com/advisories/GHSA-2q2q-jr9g-v9rf) (CVE-2026-55228) | HIGH | Weblate has IDOR in GroupViewSet that allows authenticated project manager to gain unauthorized read access to any private project | introduced 0, fixed 2026.7 | 2026.7 | 2026-08-28 |
| [GHSA-hfpv-mc5v-p9mm](https://github.com/advisories/GHSA-hfpv-mc5v-p9mm) (CVE-2025-66407) | MODERATE | Weblate has a Server-Side Request Forgery issue | introduced 0, fixed 5.15 | 5.15 | 2026-05-26 |
| [GHSA-f8hv-g549-hwg2](https://github.com/advisories/GHSA-f8hv-g549-hwg2) (CVE-2026-39845) | MODERATE | Weblate: SSRF via the webhook add-on using unprotected fetch_url() | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-3382-gw9x-477v](https://github.com/advisories/GHSA-3382-gw9x-477v) (CVE-2026-34393) | HIGH | Weblate: Privilege escalation in the user API endpoint | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-558g-h753-6m33](https://github.com/advisories/GHSA-558g-h753-6m33) (CVE-2026-33435) | HIGH | Weblate: Remote code execution during backup restoration | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-mqph-7h49-hqfm](https://github.com/advisories/GHSA-mqph-7h49-hqfm) (CVE-2026-33220) | MODERATE | Weblate: JavaScript localization CDN add-on allows arbitrary local file read outside the repository | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-mpf5-3vph-q75r](https://github.com/advisories/GHSA-mpf5-3vph-q75r) (CVE-2026-33214) | MODERATE | Weblate: Improper access control for the translation memory in API | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-33fm-6gp7-4p47](https://github.com/advisories/GHSA-33fm-6gp7-4p47) (CVE-2026-24126) | MODERATE | Weblate has an argument injection in management console | introduced 0, fixed 5.16.0 | 5.16.0 | 2026-02-17 |
| [GHSA-8vcg-cfxj-p5m3](https://github.com/advisories/GHSA-8vcg-cfxj-p5m3) (CVE-2025-68398) | CRITICAL | Weblate is vulnerable to RCE through Git config file overwrite | introduced 0, fixed 5.15.1 | 5.15.1 | 2025-12-18 |
| [GHSA-g925-f788-4jh7](https://github.com/advisories/GHSA-g925-f788-4jh7) (CVE-2025-68279) | HIGH | Weblate has an arbitrary file read via symbolic links | introduced 0, fixed 5.15.1 | 5.15.1 | 2025-12-18 |
| [GHSA-3pmh-24wp-xpf4](https://github.com/advisories/GHSA-3pmh-24wp-xpf4) (CVE-2025-67715) | MODERATE | Weblate has Systematic User and Project Enumeration via Broken Authorization in REST API (IDOR) | introduced 0, fixed 5.15 | 5.15 | 2025-12-15 |
| [GHSA-pj86-258h-qrvf](https://github.com/advisories/GHSA-pj86-258h-qrvf) (CVE-2025-67492) | MODERATE | Weblate's over‑permissive webhook endpoint enables mass repository updates and component enumeration | introduced 0, fixed 5.15 | 5.15 | 2025-12-15 |
| [GHSA-m6hq-f4w9-qrjj](https://github.com/advisories/GHSA-m6hq-f4w9-qrjj) (CVE-2025-64725) | LOW | Weblate has improper validation upon invitation acceptance | introduced 0, fixed 5.15 | 5.15 | 2025-12-15 |
| [GHSA-377j-wj38-4728](https://github.com/advisories/GHSA-377j-wj38-4728) (CVE-2025-58352) | LOW | Weblate has a long session expiry when verifying second factor | introduced 0, fixed 5.13.1 | 5.13.1 | 2025-09-04 |
| [GHSA-jfgp-674x-6q4p](https://github.com/advisories/GHSA-jfgp-674x-6q4p) (CVE-2024-39303) | LOW | Weblate vulnerable to improper sanitization of project backups | introduced 4.14, fixed 5.6.2 | 5.6.2 | 2024-07-01 |
| [GHSA-h2g5-2rhx-ffgj](https://github.com/advisories/GHSA-h2g5-2rhx-ffgj) (CVE-2022-24727) (withdrawn) | HIGH | Duplicate Advisory: Command injection in Weblate | introduced 0, fixed 4.11.1 | 4.11.1 | 2022-03-05 |
| [GHSA-3872-f48p-pxqj](https://github.com/advisories/GHSA-3872-f48p-pxqj) (CVE-2022-23915) | HIGH | Improper Neutralization of Special Elements used in a Command ('Command Injection') in Weblate | introduced 0, fixed 4.11.1 | 4.11.1 | 2022-03-04 |
| [GHSA-6jp6-9rf9-gc66](https://github.com/advisories/GHSA-6jp6-9rf9-gc66) (CVE-2022-24710) | MODERATE | Cross-site Scripting in Weblate | introduced 0, fixed 4.11 | 4.11 | 2022-02-25 |
