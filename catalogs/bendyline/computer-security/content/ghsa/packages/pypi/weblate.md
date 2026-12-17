---
id: "ghsa-package-pypi-weblate"
title: "weblate"
aliases:
  - "PyPI/weblate"
  - "weblate (PyPI)"
  - "pkg:pypi/weblate"
ghsaPackage:
  ecosystem: "PyPI"
  name: "weblate"
  advisories: 19
  moderate: 13
  high: 1
  low: 5
  latest: "2026-08-28"
---

# weblate

Security advisories reviewed by GitHub for the PyPI package weblate: 19 advisories (1 high, 13 moderate, 5 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=weblate>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2p9g-x3cv-5hh4](https://github.com/advisories/GHSA-2p9g-x3cv-5hh4) (CVE-2026-55227) | MODERATE | Private Weblate projects vulnerable to observable object existence disclosure via globally scoped object lookups | introduced 0, fixed 2026.7 | 2026.7 | 2026-08-28 |
| [GHSA-vmfc-9982-2m45](https://github.com/advisories/GHSA-vmfc-9982-2m45) (CVE-2026-50127) | MODERATE | Weblate SSRF: outbound URL guard misses some private ranges | introduced 5.15, fixed 2026.6 | 2026.6 | 2026-07-07 |
| [GHSA-6wxc-8mgq-w26m](https://github.com/advisories/GHSA-6wxc-8mgq-w26m) (CVE-2026-45106) | MODERATE | Weblate: Stored HTML injection in editor search preview | introduced 0, fixed 2026.5 | 2026.5 | 2026-05-15 |
| [GHSA-5cmv-3rc4-7279](https://github.com/advisories/GHSA-5cmv-3rc4-7279) (CVE-2026-44264) | MODERATE | Weblate vulnerable to XSS via crafted Markdown | introduced 0, fixed 5.17.1 | 5.17.1 | 2026-05-07 |
| [GHSA-gcg5-86jr-f7jg](https://github.com/advisories/GHSA-gcg5-86jr-f7jg) (CVE-2026-44263) | MODERATE | Weblate Vulnerable to Private Translation Enumeration via Screenshot API | introduced 0, fixed 5.17.1 | 5.17.1 | 2026-05-07 |
| [GHSA-cwcx-382v-8m9g](https://github.com/advisories/GHSA-cwcx-382v-8m9g) (CVE-2026-41654) | MODERATE | Weblate Vulnerable to Authenticated SSRF via Project Backup Import bypassing validate_repo_url | introduced 0, fixed 5.17.1 | 5.17.1 | 2026-04-30 |
| [GHSA-6j8j-4qp3-36p2](https://github.com/advisories/GHSA-6j8j-4qp3-36p2) (CVE-2026-41519) | MODERATE | Weblate Doesn't Invalidate API Token on Password Change | introduced 0, fixed 5.17.1 | 5.17.1 | 2026-04-30 |
| [GHSA-ffgh-3jrf-8wvh](https://github.com/advisories/GHSA-ffgh-3jrf-8wvh) (CVE-2026-40256) | MODERATE | Weblate: Prefix-Based Repository Boundary Check Bypass via Symlink/Junction Path Prefix Collision | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-xrwr-fcw6-fmq8](https://github.com/advisories/GHSA-xrwr-fcw6-fmq8) (CVE-2026-34244) | MODERATE | Weblate: SSRF via Project-Level Machinery Configuration | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-hv99-mxm5-q397](https://github.com/advisories/GHSA-hv99-mxm5-q397) (CVE-2026-34242) | HIGH | Weblate: Arbitrary File Read via Symlink | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-5fhx-9jwj-867m](https://github.com/advisories/GHSA-5fhx-9jwj-867m) (CVE-2026-33440) | MODERATE | Weblate: Authenticated SSRF via redirect bypass of ALLOWED_ASSET_DOMAINS in screenshot URL uploads | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-vj45-x3pj-f4w4](https://github.com/advisories/GHSA-vj45-x3pj-f4w4) (CVE-2026-33212) | LOW | Weblate: Improper access control for pending tasks in API | introduced 0, fixed 5.17 | 5.17 | 2026-04-16 |
| [GHSA-wppc-7cq7-cgfv](https://github.com/advisories/GHSA-wppc-7cq7-cgfv) (CVE-2026-27457) | MODERATE | Weblate: Missing access control for the AddonViewSet API exposes all addon configurations | introduced 0, fixed 5.16.1 | 5.16.1 | 2026-02-26 |
| [GHSA-3g2f-4rjg-9385](https://github.com/advisories/GHSA-3g2f-4rjg-9385) (CVE-2026-21889) | LOW | Weblate leaks information via screenshots | introduced 0, fixed 5.15.2 | 5.15.2 | 2026-01-14 |
| [GHSA-gr35-vpx2-qxhc](https://github.com/advisories/GHSA-gr35-vpx2-qxhc) (CVE-2025-64326) | LOW | Weblate leaks the IP of project member inviting user to be reviewer in Audit log | introduced 0, fixed 5.14.1 | 5.14.1 | 2025-11-05 |
| [GHSA-4qqf-9m5c-w2c5](https://github.com/advisories/GHSA-4qqf-9m5c-w2c5) (CVE-2025-49134) | LOW | Weblate exposes personal IP address via e-mail | introduced 0, fixed 5.12 | 5.12 | 2025-06-16 |
| [GHSA-57jg-m997-cx3q](https://github.com/advisories/GHSA-57jg-m997-cx3q) (CVE-2025-47951) | MODERATE | Weblate lacks rate limiting when verifying second factor | introduced 0, fixed 5.12 | 5.12 | 2025-06-16 |
| [GHSA-m67m-3p5g-cw9j](https://github.com/advisories/GHSA-m67m-3p5g-cw9j) (CVE-2025-32021) | LOW | VCS credentials included in URL parameters are potentially logged and saved into browser history as plaintext | introduced 0, fixed 5.11 | 5.11 | 2025-04-15 |
| [GHSA-j24g-gm76-j829](https://github.com/advisories/GHSA-j24g-gm76-j829) (CVE-2017-5537) | MODERATE | Weblate user account enumeration via reset password form | introduced 0, fixed 2.10.1 | 2.10.1 | 2022-05-17 |
