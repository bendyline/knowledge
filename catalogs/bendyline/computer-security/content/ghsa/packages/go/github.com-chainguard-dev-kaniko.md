---
id: "ghsa-package-go-github.com-chainguard-dev-kaniko"
title: "github.com/chainguard-dev/kaniko"
aliases:
  - "Go/github.com/chainguard-dev/kaniko"
  - "github.com/chainguard-dev/kaniko (Go)"
  - "pkg:golang/github.com/chainguard-dev/kaniko"
  - "kaniko"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/chainguard-dev/kaniko"
  advisories: 2
  critical: 1
  high: 1
  latest: "2026-11-05"
---

# github.com/chainguard-dev/kaniko

Security advisories reviewed by GitHub for the Go package github.com/chainguard-dev/kaniko: 2 advisories (1 critical, 1 high), most recently published 2026-11-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fchainguard-dev%2Fkaniko>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5q7h-w9jf-cx97](../../2026/11/GHSA-5q7h-w9jf-cx97.md) (CVE-2026-105769) | CRITICAL | kaniko can send the build's Azure (Entra ID) access token to lookalike ACR registry hosts | introduced 0, fixed 1.25.20 | 1.25.20 | 2026-11-05 |
| [GHSA-6rxq-q92g-4rmf](https://github.com/advisories/GHSA-6rxq-q92g-4rmf) (CVE-2026-28406) | HIGH | kaniko has tar archive path traversal in its build context extraction, allowing file writes outside destination directories | introduced 1.25.4, fixed 1.25.10 | 1.25.10 | 2026-03-01 |
