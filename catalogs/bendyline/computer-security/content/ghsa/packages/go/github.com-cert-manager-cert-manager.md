---
id: "ghsa-package-go-github.com-cert-manager-cert-manager"
title: "github.com/cert-manager/cert-manager"
aliases:
  - "Go/github.com/cert-manager/cert-manager"
  - "github.com/cert-manager/cert-manager (Go)"
  - "pkg:golang/github.com/cert-manager/cert-manager"
  - "cert-manager"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cert-manager/cert-manager"
  advisories: 10
  high: 2
  moderate: 8
  latest: "2026-10-29"
---

# github.com/cert-manager/cert-manager

Security advisories reviewed by GitHub for the Go package github.com/cert-manager/cert-manager: 10 advisories (2 high, 8 moderate), most recently published 2026-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcert-manager%2Fcert-manager>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8rvj-mm4h-c258](../../2026/10/GHSA-8rvj-mm4h-c258.md) (CVE-2026-62290) | HIGH | cert-manager: Direct ACME Challenge resources can bypass Issuer DNS01 solver policy and use ClusterIssuer DNS credentials | introduced 1.18.0, fixed 1.19.6 | 1.19.6 | 2026-10-29 |
| [GHSA-8rvj-mm4h-c258](../../2026/10/GHSA-8rvj-mm4h-c258.md) (CVE-2026-62290) | HIGH | cert-manager: Direct ACME Challenge resources can bypass Issuer DNS01 solver policy and use ClusterIssuer DNS credentials | introduced 1.20.0-alpha.0, fixed 1.20.3 | 1.20.3 | 2026-10-29 |
| [GHSA-gx3x-vq4p-mhhv](https://github.com/advisories/GHSA-gx3x-vq4p-mhhv) (CVE-2026-25518) | MODERATE | cert-manager-controller DoS via Specially Crafted DNS Response | introduced 1.18.0, fixed 1.18.5 | 1.18.5 | 2026-02-02 |
| [GHSA-gx3x-vq4p-mhhv](https://github.com/advisories/GHSA-gx3x-vq4p-mhhv) (CVE-2026-25518) | MODERATE | cert-manager-controller DoS via Specially Crafted DNS Response | introduced 1.19.0, fixed 1.19.3 | 1.19.3 | 2026-02-02 |
| [GHSA-ghw8-3xqw-hhcj](https://github.com/advisories/GHSA-ghw8-3xqw-hhcj) (CVE-2024-12401) (withdrawn) | MODERATE | Duplicate Advisory: cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 0, fixed 1.12.14 | 1.12.14 | 2024-12-12 |
| [GHSA-ghw8-3xqw-hhcj](https://github.com/advisories/GHSA-ghw8-3xqw-hhcj) (CVE-2024-12401) (withdrawn) | MODERATE | Duplicate Advisory: cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 1.13.0-alpha.0, fixed 1.15.4 | 1.15.4 | 2024-12-12 |
| [GHSA-ghw8-3xqw-hhcj](https://github.com/advisories/GHSA-ghw8-3xqw-hhcj) (CVE-2024-12401) (withdrawn) | MODERATE | Duplicate Advisory: cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 1.16.0-alpha.0, fixed 1.16.2 | 1.16.2 | 2024-12-12 |
| [GHSA-r4pg-vg54-wxx4](https://github.com/advisories/GHSA-r4pg-vg54-wxx4) | MODERATE | cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 0, fixed 1.12.14 | 1.12.14 | 2024-11-20 |
| [GHSA-r4pg-vg54-wxx4](https://github.com/advisories/GHSA-r4pg-vg54-wxx4) | MODERATE | cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 1.13.0-alpha.0, fixed 1.15.4 | 1.15.4 | 2024-11-20 |
| [GHSA-r4pg-vg54-wxx4](https://github.com/advisories/GHSA-r4pg-vg54-wxx4) | MODERATE | cert-manager ha a potential slowdown / DoS when parsing specially crafted PEM inputs | introduced 1.16.0-alpha.0, fixed 1.16.2 | 1.16.2 | 2024-11-20 |
