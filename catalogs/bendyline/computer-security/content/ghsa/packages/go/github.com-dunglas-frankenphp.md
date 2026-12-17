---
id: "ghsa-package-go-github.com-dunglas-frankenphp"
title: "github.com/dunglas/frankenphp"
aliases:
  - "Go/github.com/dunglas/frankenphp"
  - "github.com/dunglas/frankenphp (Go)"
  - "pkg:golang/github.com/dunglas/frankenphp"
  - "frankenphp"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/dunglas/frankenphp"
  advisories: 5
  high: 4
  critical: 1
  latest: "2026-10-15"
---

# github.com/dunglas/frankenphp

Security advisories reviewed by GitHub for the Go package github.com/dunglas/frankenphp: 5 advisories (1 critical, 4 high), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdunglas%2Ffrankenphp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-v3ph-cgqh-r8p5](../../2026/10/GHSA-v3ph-cgqh-r8p5.md) (CVE-2026-82416) | HIGH | FrankenPHP: Cross-request PHP session ID leak in worker mode when the session extension is a shared module | introduced 0, fixed 1.12.5 | 1.12.5 | 2026-10-15 |
| [GHSA-3g8v-8r37-cgjm](https://github.com/advisories/GHSA-3g8v-8r37-cgjm) (CVE-2026-45062) | HIGH | FrankenPHP: Unsafe Unicode Handling in CGI Path Splitting Allows Execution of Non-PHP Files | introduced 1.11.2, fixed 1.12.3 | 1.12.3 | 2026-05-15 |
| [GHSA-g966-83w7-6w38](https://github.com/advisories/GHSA-g966-83w7-6w38) (CVE-2026-24895) | HIGH | FrankenPHP's unicode case-folding length expansion causes incorrect split_path index (SCRIPT_NAME/PATH_INFO confusion) in FrankenPHP | introduced 0, fixed 1.11.2 | 1.11.2 | 2026-02-12 |
| [GHSA-r3xh-3r3w-47gp](https://github.com/advisories/GHSA-r3xh-3r3w-47gp) (CVE-2026-24894) | HIGH | FrankenPHP leaks session data between requests in worker mode | introduced 0, fixed 1.11.2 | 1.11.2 | 2026-02-12 |
| [GHSA-x9p2-77v6-6vhf](https://github.com/advisories/GHSA-x9p2-77v6-6vhf) | CRITICAL | FrankenPHP has delayed propagation of security fixes in upstream base images | introduced 0, fixed 1.1.11 | 1.1.11 | 2026-02-05 |
