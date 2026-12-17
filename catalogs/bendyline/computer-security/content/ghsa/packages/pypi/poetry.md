---
id: "ghsa-package-pypi-poetry"
title: "poetry"
aliases:
  - "PyPI/poetry"
  - "poetry (PyPI)"
  - "pkg:pypi/poetry"
ghsaPackage:
  ecosystem: "PyPI"
  name: "poetry"
  advisories: 5
  low: 1
  high: 3
  critical: 1
  latest: "2026-04-22"
---

# poetry

Security advisories reviewed by GitHub for the PyPI package poetry: 5 advisories (1 critical, 3 high, 1 low), most recently published 2026-04-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=poetry>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-73h3-mf4w-8647](https://github.com/advisories/GHSA-73h3-mf4w-8647) (CVE-2026-41140) | LOW | Poetry has Path Traversal in tar extraction on Python 3.10.0 - 3.10.12 and 3.11.0 - 3.11.4 | introduced 0, fixed 2.3.4 | 2.3.4 | 2026-04-22 |
| [GHSA-2599-h6xx-hpxp](https://github.com/advisories/GHSA-2599-h6xx-hpxp) (CVE-2026-34591) | HIGH | Poetry Has Wheel Path Traversal Which Can Lead to Arbitrary File Write | introduced 1.4.0, fixed 2.3.3 | 2.3.3 | 2026-04-01 |
| [GHSA-j4j9-7hg9-97g6](https://github.com/advisories/GHSA-j4j9-7hg9-97g6) (CVE-2022-36070) | HIGH | Poetry vulnerable to Untrusted Search Path leading to Local Code Execution on Windows | introduced 0, fixed 1.1.9 | 1.1.9 | 2022-10-11 |
| [GHSA-9xgj-fcgf-x6mw](https://github.com/advisories/GHSA-9xgj-fcgf-x6mw) (CVE-2022-36069) | HIGH | Poetry Argument Injection can lead to Local Code Execution | introduced 0, fixed 1.1.9 | 1.1.9 | 2022-09-16 |
| [GHSA-xr2c-5w89-63pv](https://github.com/advisories/GHSA-xr2c-5w89-63pv) (CVE-2022-26184) | CRITICAL | Poetry before v1.1.9 contains Untrusted Search Path | introduced 0, fixed 1.1.9 | 1.1.9 | 2022-03-23 |
