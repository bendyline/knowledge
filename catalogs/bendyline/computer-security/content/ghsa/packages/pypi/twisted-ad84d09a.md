---
id: "ghsa-package-pypi-twisted-ad84d09a"
title: "Twisted"
aliases:
  - "PyPI/Twisted"
  - "Twisted (PyPI)"
  - "pkg:pypi/Twisted"
ghsaPackage:
  ecosystem: "PyPI"
  name: "Twisted"
  advisories: 18
  high: 7
  low: 1
  moderate: 6
  critical: 4
  latest: "2026-10-29"
---

# Twisted

Security advisories reviewed by GitHub for the PyPI package Twisted: 18 advisories (4 critical, 7 high, 6 moderate, 1 low), most recently published 2026-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=Twisted>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vpp8-g58w-m8mp](../../2026/10/GHSA-vpp8-g58w-m8mp.md) | HIGH | Twisted: Unauthenticated Remote Denial of Service in the Twisted HTTP/2 Server via Rapid Stream Reset | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-29 |
| [GHSA-jj36-9pvh-vj5r](https://github.com/advisories/GHSA-jj36-9pvh-vj5r) (CVE-2026-83813) | LOW | Twisted: DNS Response Spoofing in twisted.names Due to Missing Source Address Validation | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-27 |
| [GHSA-2qrf-pqgx-qh9v](https://github.com/advisories/GHSA-2qrf-pqgx-qh9v) (CVE-2026-115774) | MODERATE | Twisted: Denial of Service in the Twisted IMAP4 Server via a Negative Literal Size in SEARCH | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-23 |
| [GHSA-53xc-49m8-p798](../../2026/10/GHSA-53xc-49m8-p798.md) (CVE-2026-115776) | HIGH | Twisted: Unauthenticated Remote Denial of Service in the Twisted IRC Server via an Unbounded Line Buffer | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-23 |
| [GHSA-cwm5-jh59-mwxr](../../2026/10/GHSA-cwm5-jh59-mwxr.md) (CVE-2026-115778) | HIGH | Twisted: Unauthenticated Remote Denial of Service in the Twisted conch Telnet Transport via an Unbounded Subnegotiation Buffer | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-23 |
| [GHSA-3476-c5c2-fr73](../../2026/10/GHSA-3476-c5c2-fr73.md) (CVE-2026-115775) | HIGH | Twisted: Unauthenticated Remote Denial of Service in the Twisted words domish XML Element Stream via an Unbounded Element Tree | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-23 |
| [GHSA-q7qq-6mhp-9rc4](https://github.com/advisories/GHSA-q7qq-6mhp-9rc4) (CVE-2026-115877) | MODERATE | Twisted: HTTP Request Smuggling in twisted.web via a Bare CR or LF in a Header Value | introduced 0, fixed 26.10.0rc1 | 26.10.0rc1 | 2026-10-23 |
| [GHSA-8pqf-f4m5-798g](https://github.com/advisories/GHSA-8pqf-f4m5-798g) (CVE-2026-106454) | MODERATE | Twisted: IMAP wildcardToRegexp() ReDoS | introduced 0, last_affected 26.4.0 |  | 2026-10-07 |
| [GHSA-grgv-6hw6-v9g4](https://github.com/advisories/GHSA-grgv-6hw6-v9g4) (CVE-2026-42304) | HIGH | Twisted has a Denial of Service (DoS) in twisted.names via Crafted DNS Compression Pointer Chains | introduced 0, fixed 26.4.0rc2 | 26.4.0rc2 | 2026-05-05 |
| [GHSA-xc8x-vp79-p3wm](https://github.com/advisories/GHSA-xc8x-vp79-p3wm) (CVE-2023-46137) | MODERATE | twisted.web has disordered HTTP pipeline response | introduced 0, fixed 23.10.0rc1 | 23.10.0rc1 | 2023-10-25 |
| [GHSA-vg46-2rrj-3647](https://github.com/advisories/GHSA-vg46-2rrj-3647) (CVE-2022-39348) | MODERATE | Twisted vulnerable to NameVirtualHost Host header injection | introduced 0.9.4, fixed 22.10.0rc1 | 22.10.0rc1 | 2022-10-26 |
| [GHSA-c2jg-hw38-jrqq](https://github.com/advisories/GHSA-c2jg-hw38-jrqq) (CVE-2022-24801) | CRITICAL | Inconsistent Interpretation of HTTP Requests in twisted.web | introduced 0, fixed 22.4.0 | 22.4.0 | 2022-04-04 |
| [GHSA-92x2-jw7w-xvvx](https://github.com/advisories/GHSA-92x2-jw7w-xvvx) (CVE-2022-21712) | HIGH | Cookie and header exposure in twisted | introduced 11.1.0, fixed 22.1.0 | 22.1.0 | 2022-02-07 |
| [GHSA-3gqj-cmxr-p4x2](https://github.com/advisories/GHSA-3gqj-cmxr-p4x2) (CVE-2016-1000111) | MODERATE | Forced Browsing in Twisted | introduced 0, fixed 16.3.1 | 16.3.1 | 2021-04-30 |
| [GHSA-h96w-mmrf-2h6v](https://github.com/advisories/GHSA-h96w-mmrf-2h6v) (CVE-2020-10108) | CRITICAL | Improper Input Validation in Twisted | introduced 0, fixed 20.3.0 | 20.3.0 | 2020-03-31 |
| [GHSA-p5xh-vx83-mxcj](https://github.com/advisories/GHSA-p5xh-vx83-mxcj) (CVE-2020-10109) | CRITICAL | HTTP Request Smuggling in Twisted | introduced 0, fixed 20.3.0 | 20.3.0 | 2020-03-31 |
| [GHSA-3c45-wgjp-7v9r](https://github.com/advisories/GHSA-3c45-wgjp-7v9r) (CVE-2014-7143) | HIGH | Python Twisted trustRoot is not respected in HTTP client | introduced 14.0.0, fixed 14.0.1; versions 14.0.0 | 14.0.1 | 2019-12-17 |
| [GHSA-65rm-h285-5cc5](https://github.com/advisories/GHSA-65rm-h285-5cc5) (CVE-2019-12855) | CRITICAL | Improper Certificate Validation in Twisted | introduced 0, fixed 19.7.0rc1 | 19.7.0rc1 | 2019-08-16 |
