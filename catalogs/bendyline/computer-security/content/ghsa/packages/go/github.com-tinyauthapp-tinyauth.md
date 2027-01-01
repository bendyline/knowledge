---
id: "ghsa-package-go-github.com-tinyauthapp-tinyauth"
title: "github.com/tinyauthapp/tinyauth"
aliases:
  - "Go/github.com/tinyauthapp/tinyauth"
  - "github.com/tinyauthapp/tinyauth (Go)"
  - "pkg:golang/github.com/tinyauthapp/tinyauth"
  - "tinyauth"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/tinyauthapp/tinyauth"
  advisories: 3
  critical: 1
  high: 1
  moderate: 1
  latest: "2026-11-30"
---

# github.com/tinyauthapp/tinyauth

Security advisories reviewed by GitHub for the Go package github.com/tinyauthapp/tinyauth: 3 advisories (1 critical, 1 high, 1 moderate), most recently published 2026-11-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ftinyauthapp%2Ftinyauth>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vx8c-f5hh-c8pf](../../2026/11/GHSA-vx8c-f5hh-c8pf.md) (CVE-2026-137182) | CRITICAL | Tinyauth: Nginx authentication bypass via spoofed X-Original-URL header | introduced 1.0.1-0.20260314175615-dc3fa58d2187, fixed 1.0.1-0.20260825140756-847d8325c70b | 1.0.1-0.20260825140756-847d8325c70b | 2026-11-30 |
| [GHSA-328g-jx67-v94g](https://github.com/advisories/GHSA-328g-jx67-v94g) (CVE-2026-77560) | HIGH | Tinyauth: forward-auth per-app ACL is matched case-sensitively against the (case-insensitive) hostname, letting an authenticated user reach apps they are not on the allowlist for | introduced 0, fixed 1.0.1-0.20260720133915-80bc87188ec3 | 1.0.1-0.20260720133915-80bc87188ec3 | 2026-09-22 |
| [GHSA-456h-ww26-f758](https://github.com/advisories/GHSA-456h-ww26-f758) (CVE-2026-77582) | MODERATE | Tinyauth: User enumeration attack by timing oracle | introduced 0, fixed 1.0.1-0.20260714134959-c22925c2fba9 | 1.0.1-0.20260714134959-c22925c2fba9 | 2026-09-22 |
