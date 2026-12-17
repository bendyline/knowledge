---
id: "ghsa-package-go-github.com-go-git-go-git-v6"
title: "github.com/go-git/go-git/v6"
aliases:
  - "Go/github.com/go-git/go-git/v6"
  - "github.com/go-git/go-git/v6 (Go)"
  - "pkg:golang/github.com/go-git/go-git/v6"
  - "go-git"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/go-git/go-git/v6"
  advisories: 7
  moderate: 4
  high: 2
  low: 1
  latest: "2026-08-07"
---

# github.com/go-git/go-git/v6

Security advisories reviewed by GitHub for the Go package github.com/go-git/go-git/v6: 7 advisories (2 high, 4 moderate, 1 low), most recently published 2026-08-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgo-git%2Fgo-git%2Fv6>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qgq7-7hm3-q39j](https://github.com/advisories/GHSA-qgq7-7hm3-q39j) (CVE-2026-71557) | MODERATE | go-git: Malicious reference names may modify files outside the reference storage | introduced 0, fixed 6.0.0-alpha.5 | 6.0.0-alpha.5 | 2026-08-07 |
| [GHSA-hc8v-wwc9-vgxm](https://github.com/advisories/GHSA-hc8v-wwc9-vgxm) (CVE-2026-71556) | HIGH | go-git: Worktree operations may follow symlinks | introduced 0, fixed 6.0.0-alpha.5 | 6.0.0-alpha.5 | 2026-08-07 |
| [GHSA-w5pp-99ch-qj29](https://github.com/advisories/GHSA-w5pp-99ch-qj29) | MODERATE | go-git: Malformed Git object data may cause panics or resource exhaustion | introduced 0, fixed 6.0.0-alpha.4 | 6.0.0-alpha.4 | 2026-05-29 |
| [GHSA-crhj-59gh-8x96](https://github.com/advisories/GHSA-crhj-59gh-8x96) (CVE-2026-45571) | MODERATE | go-git: Crafted repositories may modify main and submodule .git directories | introduced 0, fixed 6.0.0-alpha.4 | 6.0.0-alpha.4 | 2026-05-19 |
| [GHSA-m7cr-m3pv-hgrp](https://github.com/advisories/GHSA-m7cr-m3pv-hgrp) (CVE-2026-45570) | LOW | go-git: Improper single-quote escaping in go-git SSH transport | introduced 0, fixed 6.0.0-alpha.4 | 6.0.0-alpha.4 | 2026-05-19 |
| [GHSA-389r-gv7p-r3rp](https://github.com/advisories/GHSA-389r-gv7p-r3rp) (CVE-2026-45022) | HIGH | go-git's improper parsing of specially crafted objects may lead to inconsistent interpretation compared to upstream Git | introduced 6.0.0-alpha.1, fixed 6.0.0-alpha.3 | 6.0.0-alpha.3 | 2026-05-11 |
| [GHSA-3xc5-wrhm-f963](https://github.com/advisories/GHSA-3xc5-wrhm-f963) (CVE-2026-41506) | MODERATE | go-git: Credential leak via cross-host redirect in smart HTTP transport | introduced 0, fixed 6.0.0-alpha.2 | 6.0.0-alpha.2 | 2026-04-17 |
