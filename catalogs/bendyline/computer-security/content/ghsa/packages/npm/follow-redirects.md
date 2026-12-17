---
id: "ghsa-package-npm-follow-redirects"
title: "follow-redirects"
aliases:
  - "npm/follow-redirects"
  - "follow-redirects (npm)"
  - "pkg:npm/follow-redirects"
ghsaPackage:
  ecosystem: "npm"
  name: "follow-redirects"
  advisories: 8
  high: 4
  moderate: 4
  latest: "2026-10-30"
---

# follow-redirects

Security advisories reviewed by GitHub for the npm package follow-redirects: 8 advisories (4 high, 4 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=follow-redirects>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mrwp-f3q8-3g9p](../../2026/10/GHSA-mrwp-f3q8-3g9p.md) (CVE-2026-116689) | HIGH | follow-redirects: Cross-realm sensitiveHeaders arrays are discarded and custom credentials can follow redirects | introduced 1.16.0, fixed 1.16.2 | 1.16.2 | 2026-10-30 |
| [GHSA-q3jh-wrc6-jgq8](../../2026/10/GHSA-q3jh-wrc6-jgq8.md) (CVE-2026-111756) | HIGH | follow-redirects array-form headers bypass cross-origin credential stripping | introduced 1.16.0, fixed 1.16.1 | 1.16.1 | 2026-10-20 |
| [GHSA-8r9p-f939-6h3c](../../2026/10/GHSA-8r9p-f939-6h3c.md) (CVE-2026-111755) | HIGH | follow-redirects sensitiveHeaders regex escaping can expose credential headers | introduced 1.16.0, fixed 1.16.1 | 1.16.1 | 2026-10-20 |
| [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653) (CVE-2026-40895) | MODERATE | follow-redirects leaks Custom Authentication Headers to Cross-Domain Redirect Targets | introduced 0, fixed 1.16.0 | 1.16.0 | 2026-04-14 |
| [GHSA-cxjh-pqwp-8mfp](https://github.com/advisories/GHSA-cxjh-pqwp-8mfp) (CVE-2024-28849) | MODERATE | follow-redirects' Proxy-Authorization header kept across hosts | introduced 0, fixed 1.15.6 | 1.15.6 | 2024-03-14 |
| [GHSA-jchw-25xp-jwwc](https://github.com/advisories/GHSA-jchw-25xp-jwwc) (CVE-2023-26159) | MODERATE | Follow Redirects improperly handles URLs in the url.parse() function | introduced 0, fixed 1.15.4 | 1.15.4 | 2024-01-02 |
| [GHSA-pw2r-vq6v-hr8c](https://github.com/advisories/GHSA-pw2r-vq6v-hr8c) (CVE-2022-0536) | MODERATE | Exposure of Sensitive Information to an Unauthorized Actor in follow-redirects | introduced 0, fixed 1.14.8 | 1.14.8 | 2022-02-10 |
| [GHSA-74fj-2j2h-c42q](https://github.com/advisories/GHSA-74fj-2j2h-c42q) (CVE-2022-0155) | HIGH | Exposure of sensitive information in follow-redirects | introduced 0, fixed 1.14.7 | 1.14.7 | 2022-01-12 |
