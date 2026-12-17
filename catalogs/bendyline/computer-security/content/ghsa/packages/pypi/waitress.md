---
id: "ghsa-package-pypi-waitress"
title: "waitress"
aliases:
  - "PyPI/waitress"
  - "waitress (PyPI)"
  - "pkg:pypi/waitress"
ghsaPackage:
  ecosystem: "PyPI"
  name: "waitress"
  advisories: 11
  critical: 2
  high: 5
  moderate: 4
  latest: "2024-10-29"
---

# waitress

Security advisories reviewed by GitHub for the PyPI package waitress: 11 advisories (2 critical, 5 high, 4 moderate), most recently published 2024-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=waitress>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9298-4cf8-g4wj](https://github.com/advisories/GHSA-9298-4cf8-g4wj) (CVE-2024-49768) | CRITICAL | Waitress has request processing race condition in HTTP pipelining with invalid first request | introduced 2.0.0, fixed 3.0.1 | 3.0.1 | 2024-10-29 |
| [GHSA-3f84-rpwh-47g6](https://github.com/advisories/GHSA-3f84-rpwh-47g6) (CVE-2024-49769) | HIGH | Waitress vulnerable to DoS leading to high CPU usage/resource exhaustion | introduced 0, fixed 3.0.1 | 3.0.1 | 2024-10-29 |
| [GHSA-f5x9-8jwc-25rw](https://github.com/advisories/GHSA-f5x9-8jwc-25rw) (CVE-2022-31015) | HIGH | Uncaught Exception (due to a data race) leads to process termination in Waitress | introduced 2.1.0, fixed 2.1.2 | 2.1.2 | 2022-06-02 |
| [GHSA-j7j6-7hfx-5522](https://github.com/advisories/GHSA-j7j6-7hfx-5522) (withdrawn) | HIGH | Duplicate Advisory: Inconsistent Interpretation of HTTP Requests in Waitress | introduced 0, fixed 1.4.0 | 1.4.0 | 2022-05-24 |
| [GHSA-4f7p-27jc-3c36](https://github.com/advisories/GHSA-4f7p-27jc-3c36) (CVE-2022-24761) | HIGH | HTTP Request Smuggling in waitress | introduced 0, fixed 2.1.1 | 2.1.1 | 2022-03-18 |
| [GHSA-73m2-3pwg-5fgc](https://github.com/advisories/GHSA-73m2-3pwg-5fgc) (CVE-2020-5236) | MODERATE | Catastrophic backtracking in regex allows Denial of Service in Waitress | introduced 1.4.2, fixed 1.4.3; versions 1.4.2 | 1.4.3 | 2020-02-04 |
| [GHSA-968f-66r5-5v74](https://github.com/advisories/GHSA-968f-66r5-5v74) (CVE-2019-16789) | MODERATE | HTTP Request Smuggling in Waitress: Invalid whitespace characters in headers (Follow-up) | introduced 0, fixed 1.4.2 | 1.4.2 | 2020-01-06 |
| [GHSA-m5ff-3wj3-8ph4](https://github.com/advisories/GHSA-m5ff-3wj3-8ph4) | HIGH | HTTP Request Smuggling: Invalid whitespace characters in headers in Waitress | introduced 0, fixed 1.4.1 | 1.4.1 | 2019-12-26 |
| [GHSA-4ppp-gpcr-7qf6](https://github.com/advisories/GHSA-4ppp-gpcr-7qf6) (CVE-2019-16792) | CRITICAL | HTTP Request Smuggling: Content-Length Sent Twice in Waitress | introduced 0, fixed 1.4.0 | 1.4.0 | 2019-12-20 |
| [GHSA-g2xc-35jw-c63p](https://github.com/advisories/GHSA-g2xc-35jw-c63p) (CVE-2019-16786) | MODERATE | HTTP Request Smuggling: Invalid Transfer-Encoding in Waitress | introduced 0, fixed 1.4.0 | 1.4.0 | 2019-12-20 |
| [GHSA-pg36-wpm5-g57p](https://github.com/advisories/GHSA-pg36-wpm5-g57p) (CVE-2019-16785) | MODERATE | HTTP Request Smuggling: LF vs CRLF handling in Waitress | introduced 0, fixed 1.4.0 | 1.4.0 | 2019-12-20 |
