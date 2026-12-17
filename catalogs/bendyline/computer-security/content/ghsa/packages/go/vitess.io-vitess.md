---
id: "ghsa-package-go-vitess.io-vitess"
title: "vitess.io/vitess"
aliases:
  - "Go/vitess.io/vitess"
  - "vitess.io/vitess (Go)"
  - "pkg:golang/vitess.io/vitess"
  - "vitess"
ghsaPackage:
  ecosystem: "Go"
  name: "vitess.io/vitess"
  advisories: 15
  critical: 4
  moderate: 10
  high: 1
  latest: "2026-10-15"
---

# vitess.io/vitess

Security advisories reviewed by GitHub for the Go package vitess.io/vitess: 15 advisories (4 critical, 1 high, 10 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=vitess.io%2Fvitess>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-v75v-6fpf-gvw8](../../2026/10/GHSA-v75v-6fpf-gvw8.md) (CVE-2026-104252) | CRITICAL | Vitess vttablet /twopcz reflected XSS | introduced 0, fixed 0.23.5 | 0.23.5 | 2026-10-15 |
| [GHSA-v75v-6fpf-gvw8](../../2026/10/GHSA-v75v-6fpf-gvw8.md) (CVE-2026-104252) | CRITICAL | Vitess vttablet /twopcz reflected XSS | introduced 0.24.0, fixed 0.24.2 | 0.24.2 | 2026-10-15 |
| [GHSA-mhc4-g3wh-cw7m](https://github.com/advisories/GHSA-mhc4-g3wh-cw7m) (CVE-2026-65959) | MODERATE | Vitess: Missing authorization on vttablet /debug/vrlog exposes live VReplication SQL data | introduced 0.24.0-rc1, last_affected 0.24.2 |  | 2026-08-18 |
| [GHSA-mhc4-g3wh-cw7m](https://github.com/advisories/GHSA-mhc4-g3wh-cw7m) (CVE-2026-65959) | MODERATE | Vitess: Missing authorization on vttablet /debug/vrlog exposes live VReplication SQL data | introduced 0, last_affected 0.23.6 |  | 2026-08-18 |
| [GHSA-r492-hjgh-c9gw](https://github.com/advisories/GHSA-r492-hjgh-c9gw) (CVE-2026-27969) | CRITICAL | Vitess users with backup storage access can write to arbitrary file paths on restore | introduced 0.23.0-rc1, fixed 0.23.3 | 0.23.3 | 2026-02-27 |
| [GHSA-r492-hjgh-c9gw](https://github.com/advisories/GHSA-r492-hjgh-c9gw) (CVE-2026-27969) | CRITICAL | Vitess users with backup storage access can write to arbitrary file paths on restore | introduced 0, fixed 0.22.4 | 0.22.4 | 2026-02-27 |
| [GHSA-8g8j-r87h-p36x](https://github.com/advisories/GHSA-8g8j-r87h-p36x) (CVE-2026-27965) | HIGH | Vitess users with backup storage access can gain unauthorized access to production deployment environments | introduced 0, last_affected 0.23.2 |  | 2026-02-26 |
| [GHSA-7mwh-q3xm-qh6p](https://github.com/advisories/GHSA-7mwh-q3xm-qh6p) (CVE-2024-53257) | MODERATE | Vitess allows HTML injection in /debug/querylogz & /debug/env | introduced 0.21.0-rc1, fixed 0.21.1 | 0.21.1 | 2024-12-03 |
| [GHSA-7mwh-q3xm-qh6p](https://github.com/advisories/GHSA-7mwh-q3xm-qh6p) (CVE-2024-53257) | MODERATE | Vitess allows HTML injection in /debug/querylogz & /debug/env | introduced 0.20.0-rc1, fixed 0.20.4 | 0.20.4 | 2024-12-03 |
| [GHSA-7mwh-q3xm-qh6p](https://github.com/advisories/GHSA-7mwh-q3xm-qh6p) (CVE-2024-53257) | MODERATE | Vitess allows HTML injection in /debug/querylogz & /debug/env | introduced 0, fixed 0.19.8 | 0.19.8 | 2024-12-03 |
| [GHSA-649x-hxfx-57j2](https://github.com/advisories/GHSA-649x-hxfx-57j2) (CVE-2024-32886) | MODERATE | Vitess vulnerable to infinite memory consumption and vtgate crash | introduced 0, fixed 0.17.7 | 0.17.7 | 2024-05-08 |
| [GHSA-649x-hxfx-57j2](https://github.com/advisories/GHSA-649x-hxfx-57j2) (CVE-2024-32886) | MODERATE | Vitess vulnerable to infinite memory consumption and vtgate crash | introduced 0.18.0, fixed 0.18.5 | 0.18.5 | 2024-05-08 |
| [GHSA-649x-hxfx-57j2](https://github.com/advisories/GHSA-649x-hxfx-57j2) (CVE-2024-32886) | MODERATE | Vitess vulnerable to infinite memory consumption and vtgate crash | introduced 0.19.0, fixed 0.19.4 | 0.19.4 | 2024-05-08 |
| [GHSA-pqj7-jx24-wj7w](https://github.com/advisories/GHSA-pqj7-jx24-wj7w) (CVE-2023-29195) | MODERATE | VTAdmin users that can create shards can deny access to other functions | introduced 0, fixed 0.16.2 | 0.16.2 | 2023-05-11 |
| [GHSA-735r-hv67-g38f](https://github.com/advisories/GHSA-735r-hv67-g38f) (CVE-2023-29194) | MODERATE | vitess allows users to create keyspaces that can deny access to already existing keyspaces | introduced 0, fixed 0.16.1 | 0.16.1 | 2023-04-11 |
