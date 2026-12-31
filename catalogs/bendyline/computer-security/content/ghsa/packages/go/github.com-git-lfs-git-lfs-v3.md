---
id: "ghsa-package-go-github.com-git-lfs-git-lfs-v3"
title: "github.com/git-lfs/git-lfs/v3"
aliases:
  - "Go/github.com/git-lfs/git-lfs/v3"
  - "github.com/git-lfs/git-lfs/v3 (Go)"
  - "pkg:golang/github.com/git-lfs/git-lfs/v3"
  - "git-lfs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/git-lfs/git-lfs/v3"
  advisories: 7
  high: 6
  critical: 1
  latest: "2026-11-20"
---

# github.com/git-lfs/git-lfs/v3

Security advisories reviewed by GitHub for the Go package github.com/git-lfs/git-lfs/v3: 7 advisories (1 critical, 6 high), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgit-lfs%2Fgit-lfs%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x72p-hmqp-46hw](../../2026/11/GHSA-x72p-hmqp-46hw.md) (CVE-2026-105803) | HIGH | Git LFS may execute arbitrary commands via crafted Git LFS configurations | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-11-20 |
| [GHSA-xrgv-7vx6-5vx6](../../2026/11/GHSA-xrgv-7vx6-5vx6.md) (CVE-2026-105802) | HIGH | Git LFS may execute arbitrary commands via crafted Git configurations | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-11-20 |
| [GHSA-x7xj-4j4f-88xr](../../2026/11/GHSA-x7xj-4j4f-88xr.md) (CVE-2026-69261) | HIGH | Git LFS may leak HTTP headers after redirections | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-11-20 |
| [GHSA-w3f2-pr6x-wwjc](../../2026/11/GHSA-w3f2-pr6x-wwjc.md) (CVE-2026-69260) | HIGH | Git LFS may attempt arbitrary remote commands via crafted SSH URLs | introduced 3.0.0, fixed 3.8.1 | 3.8.1 | 2026-11-20 |
| [GHSA-6pvw-g552-53c5](https://github.com/advisories/GHSA-6pvw-g552-53c5) (CVE-2025-26625) | HIGH | Git LFS may write to arbitrary files via crafted symlinks | introduced 3.0.0, fixed 3.7.1 | 3.7.1 | 2025-10-17 |
| [GHSA-q6r2-x2cc-vrp7](https://github.com/advisories/GHSA-q6r2-x2cc-vrp7) (CVE-2024-53263) | HIGH | Git LFS permits exfiltration of credentials via crafted HTTP URLs | introduced 3.0.0, fixed 3.6.1 | 3.6.1 | 2025-01-14 |
| [GHSA-6rw3-3whw-jvjj](https://github.com/advisories/GHSA-6rw3-3whw-jvjj) (CVE-2022-24826) | CRITICAL | Git LFS can execute a binary from the current directory on Windows | introduced 3.0.0, fixed 3.1.3 | 3.1.3 | 2022-04-22 |
