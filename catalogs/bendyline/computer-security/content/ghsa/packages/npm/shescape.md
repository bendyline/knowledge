---
id: "ghsa-package-npm-shescape"
title: "shescape"
aliases:
  - "npm/shescape"
  - "shescape (npm)"
  - "pkg:npm/shescape"
ghsaPackage:
  ecosystem: "npm"
  name: "shescape"
  advisories: 18
  high: 6
  moderate: 6
  critical: 3
  low: 3
  latest: "2026-07-24"
---

# shescape

Security advisories reviewed by GitHub for the npm package shescape: 18 advisories (3 critical, 6 high, 6 moderate, 3 low), most recently published 2026-07-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=shescape>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gm3r-q2wp-hw87](https://github.com/advisories/GHSA-gm3r-q2wp-hw87) (CVE-2026-73413) | HIGH | Shescape: Quadratic-time denial of service in the flag-protection | introduced 2.1.11, fixed 2.1.14 | 2.1.14 | 2026-07-24 |
| [GHSA-gm3r-q2wp-hw87](https://github.com/advisories/GHSA-gm3r-q2wp-hw87) (CVE-2026-73413) | HIGH | Shescape: Quadratic-time denial of service in the flag-protection | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2026-07-24 |
| [GHSA-q53c-4prm-w95q](https://github.com/advisories/GHSA-q53c-4prm-w95q) (CVE-2026-73411) | MODERATE | Shescape: Home-directory disclosure in assignment context on Unix with Dash | introduced 0, fixed 2.1.14 | 2.1.14 | 2026-07-24 |
| [GHSA-q53c-4prm-w95q](https://github.com/advisories/GHSA-q53c-4prm-w95q) (CVE-2026-73411) | MODERATE | Shescape: Home-directory disclosure in assignment context on Unix with Dash | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2026-07-24 |
| [GHSA-w4hw-qcx7-56pr](https://github.com/advisories/GHSA-w4hw-qcx7-56pr) (CVE-2026-73414) | CRITICAL | Shescape: Shell injection via unescaped parentheses on Windows with CMD | introduced 0, fixed 2.1.14 | 2.1.14 | 2026-07-24 |
| [GHSA-w4hw-qcx7-56pr](https://github.com/advisories/GHSA-w4hw-qcx7-56pr) (CVE-2026-73414) | CRITICAL | Shescape: Shell injection via unescaped parentheses on Windows with CMD | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2026-07-24 |
| [GHSA-6v4m-fw66-8r4x](https://github.com/advisories/GHSA-6v4m-fw66-8r4x) (CVE-2026-73412) | MODERATE | Shescape: Path disclosure on Unix with Zsh | introduced 0, fixed 2.1.14 | 2.1.14 | 2026-07-24 |
| [GHSA-6v4m-fw66-8r4x](https://github.com/advisories/GHSA-6v4m-fw66-8r4x) (CVE-2026-73412) | MODERATE | Shescape: Path disclosure on Unix with Zsh | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2026-07-24 |
| [GHSA-9jfh-9xrq-4vwm](https://github.com/advisories/GHSA-9jfh-9xrq-4vwm) (CVE-2026-32094) | MODERATE | Shescape escape() leaves bracket glob expansion active on Bash, BusyBox, and Dash | introduced 0, fixed 2.1.10 | 2.1.10 | 2026-03-11 |
| [GHSA-6f6w-6j58-rq76](https://github.com/advisories/GHSA-6f6w-6j58-rq76) (CVE-2026-30916) (withdrawn) | LOW | Withdrawn Advisory: Shescape has possible misidentification of shell due to link chains | introduced 0, fixed 2.1.9 | 2.1.9 | 2026-03-07 |
| [GHSA-66pp-5p9w-q87j](https://github.com/advisories/GHSA-66pp-5p9w-q87j) (CVE-2025-30222) | LOW | Shescape has potential environment variable exposure on Windows with CMD | introduced 1.7.2, fixed 2.1.2 | 2.1.2 | 2025-03-26 |
| [GHSA-j55r-787p-m549](https://github.com/advisories/GHSA-j55r-787p-m549) (CVE-2023-40185) | HIGH | Shescape on Windows escaping may be bypassed in threaded context | introduced 0, fixed 1.7.4 | 1.7.4 | 2023-08-22 |
| [GHSA-3g7p-8qhx-mc8r](https://github.com/advisories/GHSA-3g7p-8qhx-mc8r) (CVE-2023-35931) | LOW | Shescape potential environment variable exposure on Windows with CMD | introduced 0, fixed 1.7.1 | 1.7.1 | 2023-06-22 |
| [GHSA-cr84-xvw4-qx3c](https://github.com/advisories/GHSA-cr84-xvw4-qx3c) (CVE-2022-25918) | HIGH | Inefficient Regular Expression Complexity in shescape | introduced 1.5.10, fixed 1.6.1 | 1.6.1 | 2022-10-25 |
| [GHSA-44vr-rwwj-p88h](https://github.com/advisories/GHSA-44vr-rwwj-p88h) (CVE-2022-31180) | CRITICAL | Shescape vulnerable to insufficient escaping of whitespace | introduced 1.4.0, fixed 1.5.8 | 1.5.8 | 2022-07-15 |
| [GHSA-jjc5-fp7p-6f8w](https://github.com/advisories/GHSA-jjc5-fp7p-6f8w) (CVE-2022-31179) | HIGH | Shescape prior to 1.5.8 vulnerable to insufficient escaping of line feeds for CMD | introduced 0, fixed 1.5.8 | 1.5.8 | 2022-07-15 |
| [GHSA-446w-rrm4-r47f](https://github.com/advisories/GHSA-446w-rrm4-r47f) (CVE-2022-24725) | MODERATE | Exposure of home directory through shescape on Unix with Bash | introduced 1.4.0, fixed 1.5.1 | 1.5.1 | 2022-03-03 |
| [GHSA-f2rp-38vg-j3gh](https://github.com/advisories/GHSA-f2rp-38vg-j3gh) (CVE-2021-21384) | HIGH | Null characters not escaped | introduced 0, fixed 1.1.3 | 1.1.3 | 2021-03-18 |
