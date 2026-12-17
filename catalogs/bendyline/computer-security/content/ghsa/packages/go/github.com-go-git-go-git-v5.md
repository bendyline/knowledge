---
id: "ghsa-package-go-github.com-go-git-go-git-v5"
title: "github.com/go-git/go-git/v5"
aliases:
  - "Go/github.com/go-git/go-git/v5"
  - "github.com/go-git/go-git/v5 (Go)"
  - "pkg:golang/github.com/go-git/go-git/v5"
  - "go-git"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/go-git/go-git/v5"
  advisories: 14
  moderate: 6
  high: 4
  low: 2
  critical: 2
  latest: "2026-08-07"
---

# github.com/go-git/go-git/v5

Security advisories reviewed by GitHub for the Go package github.com/go-git/go-git/v5: 14 advisories (2 critical, 4 high, 6 moderate, 2 low), most recently published 2026-08-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgo-git%2Fgo-git%2Fv5>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qgq7-7hm3-q39j](https://github.com/advisories/GHSA-qgq7-7hm3-q39j) (CVE-2026-71557) | MODERATE | go-git: Malicious reference names may modify files outside the reference storage | introduced 0, fixed 5.19.2 | 5.19.2 | 2026-08-07 |
| [GHSA-hc8v-wwc9-vgxm](https://github.com/advisories/GHSA-hc8v-wwc9-vgxm) (CVE-2026-71556) | HIGH | go-git: Worktree operations may follow symlinks | introduced 0, fixed 5.19.2 | 5.19.2 | 2026-08-07 |
| [GHSA-w5pp-99ch-qj29](https://github.com/advisories/GHSA-w5pp-99ch-qj29) | MODERATE | go-git: Malformed Git object data may cause panics or resource exhaustion | introduced 0, fixed 5.19.1 | 5.19.1 | 2026-05-29 |
| [GHSA-crhj-59gh-8x96](https://github.com/advisories/GHSA-crhj-59gh-8x96) (CVE-2026-45571) | MODERATE | go-git: Crafted repositories may modify main and submodule .git directories | introduced 0, fixed 5.19.1 | 5.19.1 | 2026-05-19 |
| [GHSA-m7cr-m3pv-hgrp](https://github.com/advisories/GHSA-m7cr-m3pv-hgrp) (CVE-2026-45570) | LOW | go-git: Improper single-quote escaping in go-git SSH transport | introduced 0, fixed 5.19.1 | 5.19.1 | 2026-05-19 |
| [GHSA-389r-gv7p-r3rp](https://github.com/advisories/GHSA-389r-gv7p-r3rp) (CVE-2026-45022) | HIGH | go-git's improper parsing of specially crafted objects may lead to inconsistent interpretation compared to upstream Git | introduced 0, fixed 5.19.0 | 5.19.0 | 2026-05-11 |
| [GHSA-3xc5-wrhm-f963](https://github.com/advisories/GHSA-3xc5-wrhm-f963) (CVE-2026-41506) | MODERATE | go-git: Credential leak via cross-host redirect in smart HTTP transport | introduced 0, fixed 5.18.0 | 5.18.0 | 2026-04-17 |
| [GHSA-jhf3-xxhw-2wpp](https://github.com/advisories/GHSA-jhf3-xxhw-2wpp) (CVE-2026-34165) | MODERATE | go-git: Maliciously crafted idx file can cause asymmetric memory consumption | introduced 5.0.0, fixed 5.17.1 | 5.17.1 | 2026-03-30 |
| [GHSA-gm2x-2g9h-ccm8](https://github.com/advisories/GHSA-gm2x-2g9h-ccm8) (CVE-2026-33762) | LOW | go-git missing validation decoding Index v4 files leads to panic | introduced 0, fixed 5.17.1 | 5.17.1 | 2026-03-30 |
| [GHSA-37cx-329c-33x3](https://github.com/advisories/GHSA-37cx-329c-33x3) (CVE-2026-25934) | MODERATE | go-git improperly verifies data integrity values for .idx and .pack files | introduced 0, fixed 5.16.5 | 5.16.5 | 2026-02-10 |
| [GHSA-r9px-m959-cxf4](https://github.com/advisories/GHSA-r9px-m959-cxf4) (CVE-2025-21614) | HIGH | go-git clients vulnerable to DoS via maliciously crafted Git server replies | introduced 0, fixed 5.13.0 | 5.13.0 | 2025-01-06 |
| [GHSA-v725-9546-7q7m](https://github.com/advisories/GHSA-v725-9546-7q7m) (CVE-2025-21613) | CRITICAL | go-git has an Argument Injection via the URL field | introduced 0, fixed 5.13.0 | 5.13.0 | 2025-01-06 |
| [GHSA-449p-3h89-pw88](https://github.com/advisories/GHSA-449p-3h89-pw88) (CVE-2023-49569) | CRITICAL | Maliciously crafted Git server replies can lead to path traversal and RCE on go-git clients | introduced 5.0.0, fixed 5.11.0 | 5.11.0 | 2024-01-10 |
| [GHSA-mw99-9chc-xw7r](https://github.com/advisories/GHSA-mw99-9chc-xw7r) (CVE-2023-49568) | HIGH | Maliciously crafted Git server replies can cause DoS on go-git clients | introduced 0, fixed 5.11.0 | 5.11.0 | 2023-12-27 |
