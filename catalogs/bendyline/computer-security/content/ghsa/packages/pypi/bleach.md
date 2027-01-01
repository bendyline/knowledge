---
id: "ghsa-package-pypi-bleach"
title: "bleach"
aliases:
  - "PyPI/bleach"
  - "bleach (PyPI)"
  - "pkg:pypi/bleach"
ghsaPackage:
  ecosystem: "PyPI"
  name: "bleach"
  advisories: 8
  moderate: 5
  low: 1
  high: 1
  critical: 1
  latest: "2026-06-16"
---

# bleach

Security advisories reviewed by GitHub for the PyPI package bleach: 8 advisories (1 critical, 1 high, 5 moderate, 1 low), most recently published 2026-06-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=bleach>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gj48-438w-jh9v](https://github.com/advisories/GHSA-gj48-438w-jh9v) | MODERATE | Bleach clean() / Cleaner() fails to sanitize dangerous URI schemes in allowed formaction attributes | introduced 0, fixed 6.4.0 | 6.4.0 | 2026-06-16 |
| [GHSA-g75f-g53v-794x](https://github.com/advisories/GHSA-g75f-g53v-794x) | MODERATE | Bleach linkify(parse_email=True) CPU exhaustion via unbounded email regex scanning | introduced 6.3.0, last_affected 6.4.0 |  | 2026-06-16 |
| [GHSA-8rfp-98v4-mmr6](https://github.com/advisories/GHSA-8rfp-98v4-mmr6) | LOW | Bleach: URI sanitization allows disallowed URI schemes with Unicode \> U+00A0 in output | introduced 0, fixed 6.4.0 | 6.4.0 | 2026-06-16 |
| [GHSA-vv2x-vrpj-qqpq](https://github.com/advisories/GHSA-vv2x-vrpj-qqpq) (CVE-2021-23980) | MODERATE | Cross-site scripting in Bleach | introduced 0, fixed 3.3.0 | 3.3.0 | 2021-02-02 |
| [GHSA-vqhp-cxgc-6wmm](https://github.com/advisories/GHSA-vqhp-cxgc-6wmm) (CVE-2020-6817) | HIGH | regular expression denial-of-service (ReDoS) in Bleach | introduced 0, fixed 3.1.4 | 3.1.4 | 2020-03-30 |
| [GHSA-m6xf-fq7q-8743](https://github.com/advisories/GHSA-m6xf-fq7q-8743) (CVE-2020-6816) | MODERATE | Bleach vulnerable to mutation XSS via whitelisted math or svg and raw tag | introduced 0, fixed 3.1.2 | 3.1.2 | 2020-03-24 |
| [GHSA-q65m-pv3f-wr5r](https://github.com/advisories/GHSA-q65m-pv3f-wr5r) (CVE-2020-6802) | MODERATE | XSS in Bleach when noscript and raw tag whitelisted | introduced 0, fixed 3.1.1 | 3.1.1 | 2020-02-24 |
| [GHSA-m9mq-p2f9-cfqv](https://github.com/advisories/GHSA-m9mq-p2f9-cfqv) (CVE-2018-7753) | CRITICAL | Bleach URI Scheme Restriction Bypass | introduced 2.1.0, fixed 2.1.3 | 2.1.3 | 2019-01-04 |
