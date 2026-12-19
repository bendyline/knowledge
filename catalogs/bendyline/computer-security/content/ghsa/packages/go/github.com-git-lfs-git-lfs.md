---
id: "ghsa-package-go-github.com-git-lfs-git-lfs"
title: "github.com/git-lfs/git-lfs"
aliases:
  - "Go/github.com/git-lfs/git-lfs"
  - "github.com/git-lfs/git-lfs (Go)"
  - "pkg:golang/github.com/git-lfs/git-lfs"
  - "git-lfs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/git-lfs/git-lfs"
  advisories: 10
  high: 8
  critical: 2
  latest: "2026-11-20"
---

# github.com/git-lfs/git-lfs

Security advisories reviewed by GitHub for the Go package github.com/git-lfs/git-lfs: 10 advisories (2 critical, 8 high), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgit-lfs%2Fgit-lfs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x72p-hmqp-46hw](../../2026/11/GHSA-x72p-hmqp-46hw.md) (CVE-2026-105803) | HIGH | Git LFS may execute arbitrary commands via crafted Git LFS configurations | introduced 1.3.0, last_affected 2.13.3 |  | 2026-11-20 |
| [GHSA-xrgv-7vx6-5vx6](../../2026/11/GHSA-xrgv-7vx6-5vx6.md) (CVE-2026-105802) | HIGH | Git LFS may execute arbitrary commands via crafted Git configurations | introduced 0.6.0, last_affected 2.13.3 |  | 2026-11-20 |
| [GHSA-x7xj-4j4f-88xr](../../2026/11/GHSA-x7xj-4j4f-88xr.md) (CVE-2026-69261) | HIGH | Git LFS may leak HTTP headers after redirections | introduced 0.5.0, last_affected 2.13.3 |  | 2026-11-20 |
| [GHSA-w3f2-pr6x-wwjc](../../2026/11/GHSA-w3f2-pr6x-wwjc.md) (CVE-2026-69260) | HIGH | Git LFS may attempt arbitrary remote commands via crafted SSH URLs | introduced 0.5.0, last_affected 2.13.3 |  | 2026-11-20 |
| [GHSA-6pvw-g552-53c5](https://github.com/advisories/GHSA-6pvw-g552-53c5) (CVE-2025-26625) | HIGH | Git LFS may write to arbitrary files via crafted symlinks | introduced 0.5.2, last_affected 2.13.3 |  | 2025-10-17 |
| [GHSA-q6r2-x2cc-vrp7](https://github.com/advisories/GHSA-q6r2-x2cc-vrp7) (CVE-2024-53263) | HIGH | Git LFS permits exfiltration of credentials via crafted HTTP URLs | introduced 0.1.0, last_affected 3.0.0 |  | 2025-01-14 |
| [GHSA-w4xh-w33p-4v29](https://github.com/advisories/GHSA-w4xh-w33p-4v29) (CVE-2017-17831) | HIGH | GitHub Git LFS Arbitrary command execution vulnerability | introduced 0, fixed 2.1.1-0.20170519163204-f913f5f9c7c6 | 2.1.1-0.20170519163204-f913f5f9c7c6 | 2022-05-14 |
| [GHSA-6rw3-3whw-jvjj](https://github.com/advisories/GHSA-6rw3-3whw-jvjj) (CVE-2022-24826) | CRITICAL | Git LFS can execute a binary from the current directory on Windows | introduced 2.12.1 |  | 2022-04-22 |
| [GHSA-cx3w-xqmc-84g5](https://github.com/advisories/GHSA-cx3w-xqmc-84g5) (CVE-2021-21237) | HIGH | Git LFS can execute a Git binary from the current directory on Windows | introduced 0, fixed 2.13.2 | 2.13.2 | 2022-02-15 |
| [GHSA-4g4p-42wc-9f3m](https://github.com/advisories/GHSA-4g4p-42wc-9f3m) (CVE-2020-27955) | CRITICAL | Git LFS can execute a Git binary from the current directory | introduced 0, fixed 2.12.1 | 2.12.1 | 2022-02-11 |
