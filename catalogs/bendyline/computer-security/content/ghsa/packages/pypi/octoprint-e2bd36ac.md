---
id: "ghsa-package-pypi-octoprint-e2bd36ac"
title: "OctoPrint"
aliases:
  - "PyPI/OctoPrint"
  - "OctoPrint (PyPI)"
  - "pkg:pypi/OctoPrint"
ghsaPackage:
  ecosystem: "PyPI"
  name: "OctoPrint"
  advisories: 25
  low: 3
  high: 8
  moderate: 14
  latest: "2026-11-10"
---

# OctoPrint

Security advisories reviewed by GitHub for the PyPI package OctoPrint: 25 advisories (8 high, 14 moderate, 3 low), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=OctoPrint>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p623-mxf7-qxjm](https://github.com/advisories/GHSA-p623-mxf7-qxjm) (CVE-2026-123364) | LOW | OctoPrint: Stored XSS via saved connection parameters | introduced 2.0.0rc1, fixed 2.0.0rc7 | 2.0.0rc7 | 2026-11-10 |
| [GHSA-j4h9-pm27-4rfw](https://github.com/advisories/GHSA-j4h9-pm27-4rfw) (CVE-2026-54134) | HIGH | OctoPrint has possible file exfiltration via query parameters on upload endpoints | introduced 0, fixed 1.11.8 | 1.11.8 | 2026-06-23 |
| [GHSA-j4h9-pm27-4rfw](https://github.com/advisories/GHSA-j4h9-pm27-4rfw) (CVE-2026-54134) | HIGH | OctoPrint has possible file exfiltration via query parameters on upload endpoints | introduced 2.0.0rc1, fixed 2.0.0rc3 | 2.0.0rc3 | 2026-06-23 |
| [GHSA-p6qx-ghxm-389h](https://github.com/advisories/GHSA-p6qx-ghxm-389h) (CVE-2026-35163) | MODERATE | OctoPrint has XSS in its Suppressed Command Notifications | introduced 0, fixed 1.11.8 | 1.11.8 | 2026-06-23 |
| [GHSA-p6qx-ghxm-389h](https://github.com/advisories/GHSA-p6qx-ghxm-389h) (CVE-2026-35163) | MODERATE | OctoPrint has XSS in its Suppressed Command Notifications | introduced 2.0.0rc1, fixed 2.0.0rc3 | 2.0.0rc3 | 2026-06-23 |
| [GHSA-xg4x-w2j3-57h6](https://github.com/advisories/GHSA-xg4x-w2j3-57h6) (CVE-2026-23892) | MODERATE | OctoPrint has Timing Side-Channel Vulnerability in API Key Authentication | introduced 0, fixed 1.11.6 | 1.11.6 | 2026-01-27 |
| [GHSA-9wj4-8h85-pgrw](https://github.com/advisories/GHSA-9wj4-8h85-pgrw) (CVE-2025-48879) | MODERATE | OctoPrint Vulnerable to Denial of Service through malformed HTTP request in OctoPrint | introduced 0, fixed 1.11.2 | 1.11.2 | 2025-06-10 |
| [GHSA-m9jh-jf9h-x3h2](https://github.com/advisories/GHSA-m9jh-jf9h-x3h2) (CVE-2025-48067) | MODERATE | OctoPrint vulnerable to possible file extraction via upload endpoints | introduced 0, fixed 1.11.2 | 1.11.2 | 2025-06-10 |
| [GHSA-qw93-h6pf-226x](https://github.com/advisories/GHSA-qw93-h6pf-226x) (CVE-2025-32788) | MODERATE | OctoPrint Authenticated Reverse Proxy Page Authentication Bypass | introduced 0, fixed 1.11.0 | 1.11.0 | 2025-04-22 |
| [GHSA-cc6x-8cc7-9953](https://github.com/advisories/GHSA-cc6x-8cc7-9953) (CVE-2024-51493) | MODERATE | OctoPrint has API key access in settings without reauthentication | introduced 0, fixed 1.10.3 | 1.10.3 | 2024-11-05 |
| [GHSA-xvxq-g8hw-fx4g](https://github.com/advisories/GHSA-xvxq-g8hw-fx4g) (CVE-2024-49377) | MODERATE | OctoPrint Vulnerable to Reflected XSS in Jinja2 Templates | introduced 0, fixed 1.10.3 | 1.10.3 | 2024-11-05 |
| [GHSA-2vjq-hg5w-5gm7](https://github.com/advisories/GHSA-2vjq-hg5w-5gm7) (CVE-2024-32977) | HIGH | OctoPrint has an Authentication Bypass via X-Forwarded-For Header when autologinLocal is enabled | introduced 0, fixed 1.10.1 | 1.10.1 | 2024-05-14 |
| [GHSA-x7mf-wrh9-r76c](https://github.com/advisories/GHSA-x7mf-wrh9-r76c) (CVE-2024-28237) | MODERATE | XSS via the "Snapshot Test" feature in Classic Webcam plugin settings | introduced 0, fixed 1.10.0rc3 | 1.10.0rc3 | 2024-03-18 |
| [GHSA-5626-pw9c-hmjr](https://github.com/advisories/GHSA-5626-pw9c-hmjr) (CVE-2024-23637) | MODERATE | OctoPrint Unverified Password Change via Access Control Settings | introduced 0, fixed 1.10.0rc1 | 1.10.0rc1 | 2024-01-31 |
| [GHSA-fwfg-vprh-97ph](https://github.com/advisories/GHSA-fwfg-vprh-97ph) (CVE-2023-41047) | HIGH | OctoPrint vulnerable to Improper Neutralization of Special Elements Used in a Template Engine | introduced 0, fixed 1.9.3 | 1.9.3 | 2023-10-10 |
| [GHSA-rj5f-vm79-5j84](https://github.com/advisories/GHSA-rj5f-vm79-5j84) (CVE-2022-3607) | MODERATE | OctoPrint vulnerable to Special Element Injection | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-10-19 |
| [GHSA-49wm-4fp6-h59c](https://github.com/advisories/GHSA-49wm-4fp6-h59c) (CVE-2022-2872) | LOW | OctoPrint vulnerable to Unrestricted Upload of File with Dangerous Type | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-09-22 |
| [GHSA-2p75-q37p-f852](https://github.com/advisories/GHSA-2p75-q37p-f852) (CVE-2022-3068) | HIGH | OctoPrint Improper Privilege Management vulnerability | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-09-22 |
| [GHSA-937f-qh3w-6g87](https://github.com/advisories/GHSA-937f-qh3w-6g87) (CVE-2022-2888) | MODERATE | OctoPrint vulnerable to Insufficient Session Expiration. | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-09-22 |
| [GHSA-39gf-864w-pxw4](https://github.com/advisories/GHSA-39gf-864w-pxw4) (CVE-2022-2930) | MODERATE | Unverified Password Change in OctoPrint | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-08-23 |
| [GHSA-5w5x-q9p5-9qg3](https://github.com/advisories/GHSA-5w5x-q9p5-9qg3) (CVE-2022-2822) | LOW | OctoPrint does not have rate limiting on the login page | introduced 0, last_affected 1.7.3 |  | 2022-08-16 |
| [GHSA-vcx4-fpmp-mvv6](https://github.com/advisories/GHSA-vcx4-fpmp-mvv6) (CVE-2021-32561) | MODERATE | OctoPrint API Error Messages vulnerable to XSS | introduced 0, fixed 1.6.0 | 1.6.0 | 2022-05-24 |
| [GHSA-x9rq-fjp5-qgm9](https://github.com/advisories/GHSA-x9rq-fjp5-qgm9) (CVE-2021-32560) | HIGH | OctoPrint Incorrect Access Control | introduced 0, fixed 1.6.0 | 1.6.0 | 2022-05-24 |
| [GHSA-x7r7-wmj8-vv5g](https://github.com/advisories/GHSA-x7r7-wmj8-vv5g) (CVE-2022-1430) | HIGH | Cross-site Scripting in OctoPrint | introduced 0, fixed 1.8.0 | 1.8.0 | 2022-05-19 |
| [GHSA-h8pc-j334-jjhm](https://github.com/advisories/GHSA-h8pc-j334-jjhm) (CVE-2022-1432) | HIGH | Cross-site Scripting in OctoPrint | introduced 0, fixed 1.8.0 | 1.8.0 | 2022-05-19 |
