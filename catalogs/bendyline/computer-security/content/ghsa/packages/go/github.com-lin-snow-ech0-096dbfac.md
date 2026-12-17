---
id: "ghsa-package-go-github.com-lin-snow-ech0-096dbfac"
title: "github.com/lin-snow/Ech0"
aliases:
  - "Go/github.com/lin-snow/Ech0"
  - "github.com/lin-snow/Ech0 (Go)"
  - "pkg:golang/github.com/lin-snow/Ech0"
  - "Ech0"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/lin-snow/Ech0"
  advisories: 4
  high: 1
  moderate: 3
  latest: "2026-05-07"
---

# github.com/lin-snow/Ech0

Security advisories reviewed by GitHub for the Go package github.com/lin-snow/Ech0: 4 advisories (1 high, 3 moderate), most recently published 2026-05-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flin-snow%2FEch0>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p64j-f4x9-wq66](https://github.com/advisories/GHSA-p64j-f4x9-wq66) | HIGH | Ech0's OAuth redirect URI validation ignores path component, enables exchange-code theft | introduced 0, fixed 1.4.8-0.20260503040728-a7e8b8e84bd1 | 1.4.8-0.20260503040728-a7e8b8e84bd1 | 2026-05-07 |
| [GHSA-pj6q-4vq4-r8cg](https://github.com/advisories/GHSA-pj6q-4vq4-r8cg) | MODERATE | Ech0 allows PUT /api/echo/like/\:id unauthenticated: anonymous callers to modify any echo's fav_count | introduced 0, fixed 1.4.8-0.20260503035905-cecc2c19b590 | 1.4.8-0.20260503035905-cecc2c19b590 | 2026-05-07 |
| [GHSA-3v85-fqvh-7rxf](https://github.com/advisories/GHSA-3v85-fqvh-7rxf) | MODERATE | Ech0's RSS feed renders unescaped tag names and raw-HTML markdown, stored XSS against subscribers | introduced 0, fixed 1.4.8-0.20260503035519-fd320fe3e902 | 1.4.8-0.20260503035519-fd320fe3e902 | 2026-05-07 |
| [GHSA-rj4g-rqgh-rx9h](https://github.com/advisories/GHSA-rj4g-rqgh-rx9h) | MODERATE | Ech0 comment model's Email field returned on public /api/comments endpoints | introduced 0, fixed 1.4.8-0.20260503034700-cb8d7a997dd8 | 1.4.8-0.20260503034700-cb8d7a997dd8 | 2026-05-07 |
