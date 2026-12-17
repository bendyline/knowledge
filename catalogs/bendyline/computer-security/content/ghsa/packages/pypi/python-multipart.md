---
id: "ghsa-package-pypi-python-multipart"
title: "python-multipart"
aliases:
  - "PyPI/python-multipart"
  - "python-multipart (PyPI)"
  - "pkg:pypi/python-multipart"
ghsaPackage:
  ecosystem: "PyPI"
  name: "python-multipart"
  advisories: 9
  high: 5
  low: 3
  moderate: 1
  latest: "2026-06-15"
---

# python-multipart

Security advisories reviewed by GitHub for the PyPI package python-multipart: 9 advisories (5 high, 1 moderate, 3 low), most recently published 2026-06-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=python-multipart>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5rvq-cxj2-64vf](https://github.com/advisories/GHSA-5rvq-cxj2-64vf) (CVE-2026-53539) | HIGH | python-multipart: Quadratic-time querystring parsing with semicolon separators causes CPU denial of service | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-15 |
| [GHSA-v9pg-7xvm-68hf](https://github.com/advisories/GHSA-v9pg-7xvm-68hf) (CVE-2026-53540) | LOW | python-multipart: Negative Content-Length in parse_form buffers the entire body in memory | introduced 0, fixed 0.0.31 | 0.0.31 | 2026-06-15 |
| [GHSA-6jv3-5f52-599m](https://github.com/advisories/GHSA-6jv3-5f52-599m) (CVE-2026-53538) | LOW | python-multipart: Semicolon treated as querystring field separator enables parameter smuggling | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-15 |
| [GHSA-vffw-93wf-4j4q](https://github.com/advisories/GHSA-vffw-93wf-4j4q) (CVE-2026-53537) | LOW | python-multipart: Content-Disposition parameter smuggling via RFC 2231/5987 extended parameters | introduced 0, fixed 0.0.30 | 0.0.30 | 2026-06-15 |
| [GHSA-pp6c-gr5w-3c5g](https://github.com/advisories/GHSA-pp6c-gr5w-3c5g) (CVE-2026-42561) | HIGH | python-multipart has Denial of Service via unbounded multipart part headers | introduced 0, fixed 0.0.27 | 0.0.27 | 2026-05-06 |
| [GHSA-mj87-hwqh-73pj](https://github.com/advisories/GHSA-mj87-hwqh-73pj) (CVE-2026-40347) | MODERATE | python-multipart affected by Denial of Service via large multipart preamble or epilogue data | introduced 0, fixed 0.0.26 | 0.0.26 | 2026-04-15 |
| [GHSA-wp53-j4wj-2cfg](https://github.com/advisories/GHSA-wp53-j4wj-2cfg) (CVE-2026-24486) | HIGH | Python-Multipart has Arbitrary File Write via Non-Default Configuration | introduced 0, fixed 0.0.22 | 0.0.22 | 2026-01-26 |
| [GHSA-59g5-xgcq-4qw3](https://github.com/advisories/GHSA-59g5-xgcq-4qw3) (CVE-2024-53981) | HIGH | Denial of service (DoS) via deformation \`multipart/form-data\` boundary | introduced 0, fixed 0.0.18 | 0.0.18 | 2024-12-02 |
| [GHSA-2jv5-9r88-3w3p](https://github.com/advisories/GHSA-2jv5-9r88-3w3p) (CVE-2024-24762) | HIGH | python-multipart vulnerable to Content-Type Header ReDoS | introduced 0, fixed 0.0.7 | 0.0.7 | 2024-02-12 |
