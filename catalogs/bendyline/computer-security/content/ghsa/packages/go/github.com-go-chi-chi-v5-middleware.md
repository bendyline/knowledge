---
id: "ghsa-package-go-github.com-go-chi-chi-v5-middleware"
title: "github.com/go-chi/chi/v5/middleware"
aliases:
  - "Go/github.com/go-chi/chi/v5/middleware"
  - "github.com/go-chi/chi/v5/middleware (Go)"
  - "pkg:golang/github.com/go-chi/chi/v5/middleware"
  - "middleware"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/go-chi/chi/v5/middleware"
  advisories: 3
  moderate: 1
  high: 2
  latest: "2026-06-25"
---

# github.com/go-chi/chi/v5/middleware

Security advisories reviewed by GitHub for the Go package github.com/go-chi/chi/v5/middleware: 3 advisories (2 high, 1 moderate), most recently published 2026-06-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgo-chi%2Fchi%2Fv5%2Fmiddleware>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3fxj-6jh8-hvhx](https://github.com/advisories/GHSA-3fxj-6jh8-hvhx) | MODERATE | chi Has an IP Spoofing Vulnerability in \`middleware.RealIP\` | introduced 5.2.1, fixed 5.3.0 | 5.3.0 | 2026-06-25 |
| [GHSA-rjr7-jggh-pgcp](https://github.com/advisories/GHSA-rjr7-jggh-pgcp) | HIGH | chi's RealIP Middleware allows IP spoofing via unvalidated X-Forwarded-For header | introduced 0, fixed 5.3.0 | 5.3.0 | 2026-06-25 |
| [GHSA-9g5q-2w5x-hmxf](https://github.com/advisories/GHSA-9g5q-2w5x-hmxf) | HIGH | chi Middleware Vulnerable to Potential IP Spoofing via \`X-Forwarded-For\` Header in \`Request.RemoteAddr\` Resolution | introduced 0, fixed 5.3.0 | 5.3.0 | 2026-06-25 |
