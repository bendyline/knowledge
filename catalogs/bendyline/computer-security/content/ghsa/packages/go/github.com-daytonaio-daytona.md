---
id: "ghsa-package-go-github.com-daytonaio-daytona"
title: "github.com/daytonaio/daytona"
aliases:
  - "Go/github.com/daytonaio/daytona"
  - "github.com/daytonaio/daytona (Go)"
  - "pkg:golang/github.com/daytonaio/daytona"
  - "daytona"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/daytonaio/daytona"
  advisories: 4
  moderate: 2
  high: 2
  latest: "2026-06-18"
---

# github.com/daytonaio/daytona

Security advisories reviewed by GitHub for the Go package github.com/daytonaio/daytona: 4 advisories (2 high, 2 moderate), most recently published 2026-06-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdaytonaio%2Fdaytona>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fjv8-j4p5-cr9m](https://github.com/advisories/GHSA-fjv8-j4p5-cr9m) (CVE-2026-54319) | MODERATE | Daytona: Path traversal in sandbox volume id mounts arbitrary host paths into the sandbox — cross-tenant data access and host escape | introduced 0, fixed 0.186.0 | 0.186.0 | 2026-06-18 |
| [GHSA-qwxf-2m7m-2m3x](https://github.com/advisories/GHSA-qwxf-2m7m-2m3x) (CVE-2026-54324) | MODERATE | Daytona: Cross-tenant data leak in notification WebSocket gateway via unverified organizationId join | introduced 0, fixed 0.185.0 | 0.185.0 | 2026-06-17 |
| [GHSA-qxvm-pcfm-qc39](https://github.com/advisories/GHSA-qxvm-pcfm-qc39) (CVE-2026-54322) | HIGH | Daytona: Cross-org IDOR in organization role update/delete — any org owner can rewrite or destroy another org's roles | introduced 0, fixed 0.185.0 | 0.185.0 | 2026-06-16 |
| [GHSA-ww63-pv5x-vfc8](https://github.com/advisories/GHSA-ww63-pv5x-vfc8) (CVE-2026-54321) | HIGH | Daytona: Public sandbox previews remain accessible for up to one hour after being made private | introduced 0.101.0, fixed 0.184.0 | 0.184.0 | 2026-06-16 |
