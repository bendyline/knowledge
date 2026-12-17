---
id: "ghsa-package-go-github.com-gofiber-fiber"
title: "github.com/gofiber/fiber"
aliases:
  - "Go/github.com/gofiber/fiber"
  - "github.com/gofiber/fiber (Go)"
  - "pkg:golang/github.com/gofiber/fiber"
  - "fiber"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gofiber/fiber"
  advisories: 4
  moderate: 3
  critical: 1
  latest: "2026-07-06"
---

# github.com/gofiber/fiber

Security advisories reviewed by GitHub for the Go package github.com/gofiber/fiber: 4 advisories (1 critical, 3 moderate), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgofiber%2Ffiber>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gv83-gqw6-9j2c](https://github.com/advisories/GHSA-gv83-gqw6-9j2c) (CVE-2026-53624) | MODERATE | GoFiber never set HSTS header in helmet middleware due to incorrect protocol check | introduced 0, fixed 3.4.0 | 3.4.0 | 2026-07-06 |
| [GHSA-98j2-3j3p-fw2v](https://github.com/advisories/GHSA-98j2-3j3p-fw2v) (CVE-2024-38513) | CRITICAL | Session Middleware Token Injection Vulnerability | introduced 0, fixed 2.52.5 | 2.52.5 | 2024-07-01 |
| [GHSA-3q5p-3558-364f](https://github.com/advisories/GHSA-3q5p-3558-364f) (CVE-2023-41338) | MODERATE | Fiber unauthorized access vulnerability in \`ctx.IsFromLocal()\` | introduced 0, last_affected 1.14.6 |  | 2023-09-08 |
| [GHSA-9cx9-x2gp-9qvh](https://github.com/advisories/GHSA-9cx9-x2gp-9qvh) (CVE-2020-15111) | MODERATE | CRLF vulnerability in Fiber | introduced 0, fixed 1.12.6 | 1.12.6 | 2021-06-29 |
