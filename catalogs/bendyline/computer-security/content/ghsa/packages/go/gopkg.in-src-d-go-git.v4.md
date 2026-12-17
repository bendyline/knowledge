---
id: "ghsa-package-go-gopkg.in-src-d-go-git.v4"
title: "gopkg.in/src-d/go-git.v4"
aliases:
  - "Go/gopkg.in/src-d/go-git.v4"
  - "gopkg.in/src-d/go-git.v4 (Go)"
  - "pkg:golang/gopkg.in/src-d/go-git.v4"
  - "go-git.v4"
ghsaPackage:
  ecosystem: "Go"
  name: "gopkg.in/src-d/go-git.v4"
  advisories: 4
  high: 2
  critical: 2
  latest: "2025-01-06"
---

# gopkg.in/src-d/go-git.v4

Security advisories reviewed by GitHub for the Go package gopkg.in/src-d/go-git.v4: 4 advisories (2 critical, 2 high), most recently published 2025-01-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=gopkg.in%2Fsrc-d%2Fgo-git.v4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r9px-m959-cxf4](https://github.com/advisories/GHSA-r9px-m959-cxf4) (CVE-2025-21614) | HIGH | go-git clients vulnerable to DoS via maliciously crafted Git server replies | introduced 4.0.0, last_affected 4.13.1 |  | 2025-01-06 |
| [GHSA-v725-9546-7q7m](https://github.com/advisories/GHSA-v725-9546-7q7m) (CVE-2025-21613) | CRITICAL | go-git has an Argument Injection via the URL field | introduced 4.0.0, last_affected 4.13.1 |  | 2025-01-06 |
| [GHSA-449p-3h89-pw88](https://github.com/advisories/GHSA-449p-3h89-pw88) (CVE-2023-49569) | CRITICAL | Maliciously crafted Git server replies can lead to path traversal and RCE on go-git clients | introduced 4.0.0, last_affected 4.13.1 |  | 2024-01-10 |
| [GHSA-mw99-9chc-xw7r](https://github.com/advisories/GHSA-mw99-9chc-xw7r) (CVE-2023-49568) | HIGH | Maliciously crafted Git server replies can cause DoS on go-git clients | introduced 4.7.1, last_affected 4.13.1 |  | 2023-12-27 |
