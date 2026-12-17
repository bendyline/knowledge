---
id: "ghsa-package-go-github.com-containers-buildah"
title: "github.com/containers/buildah"
aliases:
  - "Go/github.com/containers/buildah"
  - "github.com/containers/buildah (Go)"
  - "pkg:golang/github.com/containers/buildah"
  - "buildah"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containers/buildah"
  advisories: 22
  moderate: 8
  high: 14
  latest: "2026-06-22"
---

# github.com/containers/buildah

Security advisories reviewed by GitHub for the Go package github.com/containers/buildah: 22 advisories (14 high, 8 moderate), most recently published 2026-06-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainers%2Fbuildah>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-49p4-px3h-rq49](https://github.com/advisories/GHSA-49p4-px3h-rq49) (CVE-2026-44517) | MODERATE | Build breakout using malicious Containerfile and Git Smart HTTP server or GitHub release tar archive | introduced 1.38.1, fixed 1.43.2 | 1.43.2 | 2026-06-22 |
| [GHSA-5vpc-35f4-r8w6](https://github.com/advisories/GHSA-5vpc-35f4-r8w6) (CVE-2024-11218) | HIGH | Buildah allows build breakout using malicious Containerfiles and concurrent builds | introduced 1.38.0, fixed 1.38.1 | 1.38.1 | 2025-01-21 |
| [GHSA-5vpc-35f4-r8w6](https://github.com/advisories/GHSA-5vpc-35f4-r8w6) (CVE-2024-11218) | HIGH | Buildah allows build breakout using malicious Containerfiles and concurrent builds | introduced 1.37.0, fixed 1.37.6 | 1.37.6 | 2025-01-21 |
| [GHSA-5vpc-35f4-r8w6](https://github.com/advisories/GHSA-5vpc-35f4-r8w6) (CVE-2024-11218) | HIGH | Buildah allows build breakout using malicious Containerfiles and concurrent builds | introduced 1.35.0, fixed 1.35.5 | 1.35.5 | 2025-01-21 |
| [GHSA-5vpc-35f4-r8w6](https://github.com/advisories/GHSA-5vpc-35f4-r8w6) (CVE-2024-11218) | HIGH | Buildah allows build breakout using malicious Containerfiles and concurrent builds | introduced 0, fixed 1.33.12 | 1.33.12 | 2025-01-21 |
| [GHSA-586p-749j-fhwp](https://github.com/advisories/GHSA-586p-749j-fhwp) (CVE-2024-9675) | MODERATE | Buildah allows arbitrary directory mount | introduced 0, fixed 1.38.0 | 1.38.0 | 2024-10-09 |
| [GHSA-fhqq-8f65-5xfc](https://github.com/advisories/GHSA-fhqq-8f65-5xfc) (CVE-2024-9407) | MODERATE | Improper Input Validation in Buildah and Podman | introduced 0, fixed 1.37.4 | 1.37.4 | 2024-10-01 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.35.0, fixed 1.35.1 | 1.35.1 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.34.0, fixed 1.34.3 | 1.34.3 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.33.0, fixed 1.33.7 | 1.33.7 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.25.0, fixed 1.27.4 | 1.27.4 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.24.0, fixed 1.24.7 | 1.24.7 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.28.0, fixed 1.29.3 | 1.29.3 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.30.0, fixed 1.31.5 | 1.31.5 | 2024-03-19 |
| [GHSA-pmf3-c36m-g5cf](https://github.com/advisories/GHSA-pmf3-c36m-g5cf) | HIGH | Container escape at build time | introduced 1.32.0, fixed 1.32.3 | 1.32.3 | 2024-03-19 |
| [GHSA-fjm8-m7m6-2fjp](https://github.com/advisories/GHSA-fjm8-m7m6-2fjp) (CVE-2022-2990) | HIGH | Buildah's incorrect handling of the supplementary groups may lead to data disclosure, modification | introduced 0, fixed 1.27.1 | 1.27.1 | 2022-09-14 |
| [GHSA-c3g4-w6cv-6v7h](https://github.com/advisories/GHSA-c3g4-w6cv-6v7h) (CVE-2022-27651) | MODERATE | Non-empty default inheritable capabilities for linux container in Buildah | introduced 0, fixed 1.25.0 | 1.25.0 | 2022-04-01 |
| [GHSA-7638-r9r3-rmjj](https://github.com/advisories/GHSA-7638-r9r3-rmjj) (CVE-2021-3602) | MODERATE | Buildah processes using chroot isolation may leak environment values to intermediate processes | introduced 0, fixed 1.16.8 | 1.16.8 | 2021-07-19 |
| [GHSA-7638-r9r3-rmjj](https://github.com/advisories/GHSA-7638-r9r3-rmjj) (CVE-2021-3602) | MODERATE | Buildah processes using chroot isolation may leak environment values to intermediate processes | introduced 1.17.0, fixed 1.17.2 | 1.17.2 | 2021-07-19 |
| [GHSA-7638-r9r3-rmjj](https://github.com/advisories/GHSA-7638-r9r3-rmjj) (CVE-2021-3602) | MODERATE | Buildah processes using chroot isolation may leak environment values to intermediate processes | introduced 1.18.0, fixed 1.19.9 | 1.19.9 | 2021-07-19 |
| [GHSA-7638-r9r3-rmjj](https://github.com/advisories/GHSA-7638-r9r3-rmjj) (CVE-2021-3602) | MODERATE | Buildah processes using chroot isolation may leak environment values to intermediate processes | introduced 1.20.0, fixed 1.21.3 | 1.21.3 | 2021-07-19 |
| [GHSA-fx8w-mjvm-hvpc](https://github.com/advisories/GHSA-fx8w-mjvm-hvpc) (CVE-2020-10696) | HIGH | Path Traversal in Buildah | introduced 0, fixed 1.14.4 | 1.14.4 | 2021-05-18 |
