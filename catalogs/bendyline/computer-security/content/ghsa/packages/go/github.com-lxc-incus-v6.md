---
id: "ghsa-package-go-github.com-lxc-incus-v6"
title: "github.com/lxc/incus/v6"
aliases:
  - "Go/github.com/lxc/incus/v6"
  - "github.com/lxc/incus/v6 (Go)"
  - "pkg:golang/github.com/lxc/incus/v6"
  - "incus"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/lxc/incus/v6"
  advisories: 9
  high: 4
  critical: 2
  moderate: 2
  low: 1
  latest: "2026-08-28"
---

# github.com/lxc/incus/v6

Security advisories reviewed by GitHub for the Go package github.com/lxc/incus/v6: 9 advisories (2 critical, 4 high, 2 moderate, 1 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flxc%2Fincus%2Fv6>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-64f3-v33m-w89f](https://github.com/advisories/GHSA-64f3-v33m-w89f) (CVE-2026-55621) | HIGH | Incus has a project restriction bypass for custom volume copy across projects | introduced 0, last_affected 6.23.0 |  | 2026-08-28 |
| [GHSA-q4q8-7f2j-9h9f](https://github.com/advisories/GHSA-q4q8-7f2j-9h9f) (CVE-2026-33945) | CRITICAL | Incus has an abitrary file write through its systemd-creds options | introduced 0, fixed 6.23.0 | 6.23.0 | 2026-03-27 |
| [GHSA-83xr-5xxr-mh92](https://github.com/advisories/GHSA-83xr-5xxr-mh92) (CVE-2026-33897) | CRITICAL | Incus vulnerable to arbitrary file read and write through pongo templates | introduced 0, fixed 6.23.0 | 6.23.0 | 2026-03-27 |
| [GHSA-vg76-xmhg-j5x3](https://github.com/advisories/GHSA-vg76-xmhg-j5x3) (CVE-2026-33743) | MODERATE | Incus vulnerable to denial of source through crafted bucket backup file | introduced 0, fixed 6.23.0 | 6.23.0 | 2026-03-27 |
| [GHSA-q9vp-3wcg-8p4x](https://github.com/advisories/GHSA-q9vp-3wcg-8p4x) (CVE-2026-33711) | MODERATE | Incus vulnerable to local privilege escalation through VM screenshot path | introduced 0, fixed 6.23.0 | 6.23.0 | 2026-03-27 |
| [GHSA-x6jc-phwx-hp32](https://github.com/advisories/GHSA-x6jc-phwx-hp32) (CVE-2026-23953) | HIGH | Incus container environment configuration newline injection | introduced 0, fixed 6.21.0 | 6.21.0 | 2026-01-22 |
| [GHSA-56mx-8g9f-5crf](https://github.com/advisories/GHSA-56mx-8g9f-5crf) (CVE-2025-64507) | HIGH | Incus vulnerable to local privilege escalation through custom storage volumes | introduced 0, fixed 6.19.0 | 6.19.0 | 2025-11-13 |
| [GHSA-p7fw-vjjm-2rwp](https://github.com/advisories/GHSA-p7fw-vjjm-2rwp) (CVE-2025-52890) | HIGH | Incus creates nftables rules that partially bypass security options | introduced 6.12.0, fixed 6.14.0 | 6.14.0 | 2025-06-26 |
| [GHSA-9q7c-qmhm-jv86](https://github.com/advisories/GHSA-9q7c-qmhm-jv86) (CVE-2025-52889) | LOW | Incus Allocation of Resources Without Limits allows firewall rule bypass on managed bridge networks | introduced 0, fixed 6.14.0 | 6.14.0 | 2025-06-26 |
