---
id: "ghsa-package-go-github.com-daptin-daptin"
title: "github.com/daptin/daptin"
aliases:
  - "Go/github.com/daptin/daptin"
  - "github.com/daptin/daptin (Go)"
  - "pkg:golang/github.com/daptin/daptin"
  - "daptin"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/daptin/daptin"
  advisories: 7
  critical: 3
  high: 3
  moderate: 1
  latest: "2026-11-20"
---

# github.com/daptin/daptin

Security advisories reviewed by GitHub for the Go package github.com/daptin/daptin: 7 advisories (3 critical, 3 high, 1 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdaptin%2Fdaptin>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wj7x-58c2-5793](../../2026/11/GHSA-wj7x-58c2-5793.md) (CVE-2026-77369) | CRITICAL | Daptin: Broken Access Control (IDOR) in the generic YJS collaboration endpoint | introduced 0.11.4, fixed 0.12.30 | 0.12.30 | 2026-11-20 |
| [GHSA-hq2p-f2vj-v3cm](../../2026/11/GHSA-hq2p-f2vj-v3cm.md) (CVE-2026-77367) | CRITICAL | Daptin: Unauthenticated SQL Injection via the \`sort\` query parameter on every entity list endpoint | introduced 0, fixed 0.12.30 | 0.12.30 | 2026-11-20 |
| [GHSA-rhj7-vh3v-mcq6](../../2026/10/GHSA-rhj7-vh3v-mcq6.md) (CVE-2026-62160) | HIGH | Daptin: ParseAcceptLanguage \`\_\` separator bypass enables \>250x CPU amplification via Accept-Language header in LanguageMiddleware | introduced 0, last_affected 0.12.15 |  | 2026-10-29 |
| [GHSA-258c-965c-p3hc](https://github.com/advisories/GHSA-258c-965c-p3hc) | MODERATE | Daptin's Session Management Vulnerability Leads to Insufficient Session Expiration After Password Change | introduced 0, fixed 0.11.8 | 0.11.8 | 2026-05-07 |
| [GHSA-pwqg-q8pg-pp6r](https://github.com/advisories/GHSA-pwqg-q8pg-pp6r) (CVE-2026-44349) | HIGH | Daptin fuzzy search injects unvalidated column name into raw SQL | introduced 0, fixed 0.11.5 | 0.11.5 | 2026-05-06 |
| [GHSA-rw2c-8rfq-gwfv](https://github.com/advisories/GHSA-rw2c-8rfq-gwfv) (CVE-2026-41422) | HIGH | Daptin: SQL injection via unvalidated goqu.L() calls in aggregate API | introduced 0, fixed 0.11.4 | 0.11.4 | 2026-04-22 |
| [GHSA-9cp7-j3f8-p5jx](https://github.com/advisories/GHSA-9cp7-j3f8-p5jx) | CRITICAL | Daptin has Unauthenticated Path Traversal and Zip Slip | introduced 0, fixed 0.12.0 | 0.12.0 | 2026-04-10 |
