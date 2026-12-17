---
id: "ghsa-package-pypi-djangorestframework"
title: "djangorestframework"
aliases:
  - "PyPI/djangorestframework"
  - "djangorestframework (PyPI)"
  - "pkg:pypi/djangorestframework"
ghsaPackage:
  ecosystem: "PyPI"
  name: "djangorestframework"
  advisories: 8
  high: 3
  moderate: 4
  low: 1
  latest: "2026-10-22"
---

# djangorestframework

Security advisories reviewed by GitHub for the PyPI package djangorestframework: 8 advisories (3 high, 4 moderate, 1 low), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=djangorestframework>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xw6w-gcfp-cf8m](../../2026/10/GHSA-xw6w-gcfp-cf8m.md) (CVE-2026-114137) | HIGH | Django REST framework: TokenProxy.delete() reports success and revokes nothing | introduced 3.12.0, fixed 3.18.2 | 3.18.2 | 2026-10-22 |
| [GHSA-33wh-fxxf-88vv](../../2026/10/GHSA-33wh-fxxf-88vv.md) (CVE-2026-114138) | HIGH | Django REST framework: Accept header with many large quoted parameters burns \~19s of CPU per request in content negotiation | introduced 0, fixed 3.18.2 | 3.18.2 | 2026-10-22 |
| [GHSA-3547-9m27-7rxg](../../2026/10/GHSA-3547-9m27-7rxg.md) (CVE-2026-114136) | HIGH | Django REST framework: JSONParser applies an attacker-named codec to the request stream | introduced 3.6.4, fixed 3.18.2 | 3.18.2 | 2026-10-22 |
| [GHSA-2m8g-3cmr-wg3w](https://github.com/advisories/GHSA-2m8g-3cmr-wg3w) (CVE-2026-73228) | MODERATE | Django REST framework: Potential bypass of Django \`DATA_UPLOAD_MAX_MEMORY_SIZE\` when parsing oversized JSON and urlencoded request bodies via DRF \`request.data\` | introduced 0, fixed 3.17.2 | 3.17.2 | 2026-09-01 |
| [GHSA-g47c-3xmw-q6m2](https://github.com/advisories/GHSA-g47c-3xmw-q6m2) (CVE-2026-73229) | MODERATE | Django REST framework: AdminRenderer may disclose GET-protected data when rendering invalid write requests | introduced 0, fixed 3.17.2 | 3.17.2 | 2026-09-01 |
| [GHSA-gw84-84pc-xp82](https://github.com/advisories/GHSA-gw84-84pc-xp82) (CVE-2024-21520) | LOW | Cross-site Scripting in djangorestframework | introduced 0, fixed 3.15.2 | 3.15.2 | 2024-06-26 |
| [GHSA-fx83-3ph3-9j2q](https://github.com/advisories/GHSA-fx83-3ph3-9j2q) (CVE-2020-25626) | MODERATE | Cross-site Scripting (XSS) in Django REST Framework | introduced 0, fixed 3.11.2 | 3.11.2 | 2021-03-19 |
| [GHSA-57h7-r3q3-w57j](https://github.com/advisories/GHSA-57h7-r3q3-w57j) (withdrawn) | MODERATE | Cross-Site Scripting | introduced 0, fixed 3.9.1 | 3.9.1 | 2021-02-24 |
