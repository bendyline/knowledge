---
id: "ghsa-package-pypi-pip"
title: "pip"
aliases:
  - "PyPI/pip"
  - "pip (PyPI)"
  - "pkg:pypi/pip"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pip"
  advisories: 13
  moderate: 8
  low: 1
  high: 4
  latest: "2026-07-29"
---

# pip

Security advisories reviewed by GitHub for the PyPI package pip: 13 advisories (4 high, 8 moderate, 1 low), most recently published 2026-07-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pip>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qwm4-qh6w-59xr](https://github.com/advisories/GHSA-qwm4-qh6w-59xr) (CVE-2026-13346) | MODERATE | pip would incorrectly handle doubly-encoded package URLs from indexes | introduced 0, fixed 26.2.0 | 26.2.0 | 2026-07-29 |
| [GHSA-wf93-45jw-7689](https://github.com/advisories/GHSA-wf93-45jw-7689) (CVE-2026-8643) | MODERATE | pip: Path traversal in console_scripts/gui_scripts entry point names allows installing scripts outside of target directory | introduced 0, fixed 26.1.2 | 26.1.2 | 2026-06-01 |
| [GHSA-jp4c-xjxw-mgf9](https://github.com/advisories/GHSA-jp4c-xjxw-mgf9) (CVE-2026-6357) | MODERATE | pip Vulnerable to Inclusion of Functionality from Untrusted Control Sphere | introduced 0, fixed 26.1 | 26.1 | 2026-04-27 |
| [GHSA-58qw-9mgm-455v](https://github.com/advisories/GHSA-58qw-9mgm-455v) (CVE-2026-3219) | MODERATE | pip has an interpretation conflict due to handling both concatenated tar and ZIP files as ZIP files | introduced 0, fixed 26.1 | 26.1 | 2026-04-20 |
| [GHSA-6vgw-5pg2-w6jp](https://github.com/advisories/GHSA-6vgw-5pg2-w6jp) (CVE-2026-1703) | LOW | pip Path Traversal vulnerability | introduced 0, fixed 26.0 | 26.0 | 2026-02-02 |
| [GHSA-4xh5-x5gv-qwph](https://github.com/advisories/GHSA-4xh5-x5gv-qwph) (CVE-2025-8869) | MODERATE | pip's fallback tar extraction doesn't check symbolic links point to extraction directory | introduced 0, fixed 25.3 | 25.3 | 2025-09-24 |
| [GHSA-mq26-g339-26xf](https://github.com/advisories/GHSA-mq26-g339-26xf) (CVE-2023-5752) | MODERATE | Command Injection in pip when used with Mercurial | introduced 0, fixed 23.3 | 23.3 | 2023-10-25 |
| [GHSA-c5h8-cq4v-cvfm](https://github.com/advisories/GHSA-c5h8-cq4v-cvfm) (CVE-2013-5123) | HIGH | Improper Authentication in pip | introduced 0, fixed 1.5 | 1.5 | 2022-05-24 |
| [GHSA-4gv5-qhvr-36vv](https://github.com/advisories/GHSA-4gv5-qhvr-36vv) (CVE-2013-1888) | MODERATE | Improper Link Resolution Before File Access in pip | introduced 0, fixed 1.3 | 1.3 | 2022-05-13 |
| [GHSA-53mr-44pp-crf4](https://github.com/advisories/GHSA-53mr-44pp-crf4) (CVE-2014-8991) | MODERATE | pip lack of randomness in build directory | introduced 1.3, fixed 6.0 | 6.0 | 2022-05-13 |
| [GHSA-g3p5-fjj9-h8gj](https://github.com/advisories/GHSA-g3p5-fjj9-h8gj) (CVE-2013-1629) | HIGH | Improper Input Validation in pip | introduced 0, fixed 1.3 | 1.3 | 2022-05-13 |
| [GHSA-5xp3-jfq3-5q8x](https://github.com/advisories/GHSA-5xp3-jfq3-5q8x) (CVE-2021-3572) | HIGH | Improper Input Validation in pip | introduced 0, fixed 21.1 | 21.1 | 2021-11-15 |
| [GHSA-gpvv-69j7-gwj8](https://github.com/advisories/GHSA-gpvv-69j7-gwj8) (CVE-2019-20916) | HIGH | Path Traversal in pip | introduced 0, fixed 19.2 | 19.2 | 2021-06-09 |
