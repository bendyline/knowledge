---
id: "ghsa-package-go-github.com-portainer-portainer"
title: "github.com/portainer/portainer"
aliases:
  - "Go/github.com/portainer/portainer"
  - "github.com/portainer/portainer (Go)"
  - "pkg:golang/github.com/portainer/portainer"
  - "portainer"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/portainer/portainer"
  advisories: 26
  moderate: 7
  high: 13
  critical: 6
  latest: "2026-12-08"
---

# github.com/portainer/portainer

Security advisories reviewed by GitHub for the Go package github.com/portainer/portainer: 26 advisories (6 critical, 13 high, 7 moderate), most recently published 2026-12-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fportainer%2Fportainer>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xgxf-49p8-rqqp](https://github.com/advisories/GHSA-xgxf-49p8-rqqp) (CVE-2026-102644) | MODERATE | Portainer: Authorization Bypass in Docker Dashboard Endpoint | introduced 2.22.0 |  | 2026-12-08 |
| [GHSA-xgxf-49p8-rqqp](https://github.com/advisories/GHSA-xgxf-49p8-rqqp) (CVE-2026-102644) | MODERATE | Portainer: Authorization Bypass in Docker Dashboard Endpoint | introduced 2.39.0, fixed 2.39.4 | 2.39.4 | 2026-12-08 |
| [GHSA-xgxf-49p8-rqqp](https://github.com/advisories/GHSA-xgxf-49p8-rqqp) (CVE-2026-102644) | MODERATE | Portainer: Authorization Bypass in Docker Dashboard Endpoint | introduced 2.40.0, fixed 2.44.0 | 2.44.0 | 2026-12-08 |
| [GHSA-x626-fcwx-f5pc](https://github.com/advisories/GHSA-x626-fcwx-f5pc) (CVE-2026-55761) | HIGH | Portainer has Unauthenticated Restore Endpoint that Allows Admin Takeover on Uninitialized Instances | introduced 2.39.0, fixed 2.39.4 | 2.39.4 | 2026-08-28 |
| [GHSA-x626-fcwx-f5pc](https://github.com/advisories/GHSA-x626-fcwx-f5pc) (CVE-2026-55761) | HIGH | Portainer has Unauthenticated Restore Endpoint that Allows Admin Takeover on Uninitialized Instances | introduced 2.40.0, fixed 2.43.0 | 2.43.0 | 2026-08-28 |
| [GHSA-cqpq-2fgr-8mvc](https://github.com/advisories/GHSA-cqpq-2fgr-8mvc) (CVE-2026-44884) | MODERATE | Portainer missing authorization on custom template file endpoint, which exposes template content | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-cqpq-2fgr-8mvc](https://github.com/advisories/GHSA-cqpq-2fgr-8mvc) (CVE-2026-44884) | MODERATE | Portainer missing authorization on custom template file endpoint, which exposes template content | introduced 2.39.0, fixed 2.39.1 | 2.39.1 | 2026-05-14 |
| [GHSA-jvp4-q659-95mj](https://github.com/advisories/GHSA-jvp4-q659-95mj) (CVE-2026-44883) | HIGH | Portainer: JWT accepted in URL query leaks tokens to logs and referers | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-jvp4-q659-95mj](https://github.com/advisories/GHSA-jvp4-q659-95mj) (CVE-2026-44883) | HIGH | Portainer: JWT accepted in URL query leaks tokens to logs and referers | introduced 2.39.0, fixed 2.39.2 | 2.39.2 | 2026-05-14 |
| [GHSA-jvp4-q659-95mj](https://github.com/advisories/GHSA-jvp4-q659-95mj) (CVE-2026-44883) | HIGH | Portainer: JWT accepted in URL query leaks tokens to logs and referers | introduced 2.40.0, fixed 2.41.0 | 2.41.0 | 2026-05-14 |
| [GHSA-5fxq-qcf3-244w](https://github.com/advisories/GHSA-5fxq-qcf3-244w) (CVE-2026-44849) | CRITICAL | Portainer has an endpoint security bypass via Swarm service create/update | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-5fxq-qcf3-244w](https://github.com/advisories/GHSA-5fxq-qcf3-244w) (CVE-2026-44849) | CRITICAL | Portainer has an endpoint security bypass via Swarm service create/update | introduced 2.39.0, fixed 2.39.2 | 2.39.2 | 2026-05-14 |
| [GHSA-5fxq-qcf3-244w](https://github.com/advisories/GHSA-5fxq-qcf3-244w) (CVE-2026-44849) | CRITICAL | Portainer has an endpoint security bypass via Swarm service create/update | introduced 2.40.0, fixed 2.41.0 | 2.41.0 | 2026-05-14 |
| [GHSA-mgq6-4x29-88r3](https://github.com/advisories/GHSA-mgq6-4x29-88r3) (CVE-2026-44882) | HIGH | Portainer's Kubernetes middleware continues after token validation failure, bypassing endpoint authorization | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-rpgq-m5fp-32wr](https://github.com/advisories/GHSA-rpgq-m5fp-32wr) (CVE-2026-44881) | HIGH | Portainer Has an Arbitrary File Read via Git Symlink Injection in Stack Auto-Update | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-rpgq-m5fp-32wr](https://github.com/advisories/GHSA-rpgq-m5fp-32wr) (CVE-2026-44881) | HIGH | Portainer Has an Arbitrary File Read via Git Symlink Injection in Stack Auto-Update | introduced 2.39.0, fixed 2.39.2 | 2.39.2 | 2026-05-14 |
| [GHSA-rpgq-m5fp-32wr](https://github.com/advisories/GHSA-rpgq-m5fp-32wr) (CVE-2026-44881) | HIGH | Portainer Has an Arbitrary File Read via Git Symlink Injection in Stack Auto-Update | introduced 2.40.0, fixed 2.41.0 | 2.41.0 | 2026-05-14 |
| [GHSA-7fw3-x4r2-g7wc](https://github.com/advisories/GHSA-7fw3-x4r2-g7wc) (CVE-2026-44850) | HIGH | Portainer has a bind-mount restriction bypass via HostConfig.Mounts | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-7fw3-x4r2-g7wc](https://github.com/advisories/GHSA-7fw3-x4r2-g7wc) (CVE-2026-44850) | HIGH | Portainer has a bind-mount restriction bypass via HostConfig.Mounts | introduced 2.39.0, fixed 2.39.2 | 2.39.2 | 2026-05-14 |
| [GHSA-7fw3-x4r2-g7wc](https://github.com/advisories/GHSA-7fw3-x4r2-g7wc) (CVE-2026-44850) | HIGH | Portainer has a bind-mount restriction bypass via HostConfig.Mounts | introduced 2.40.0, fixed 2.41.0 | 2.41.0 | 2026-05-14 |
| [GHSA-m8fg-67j7-cx4v](https://github.com/advisories/GHSA-m8fg-67j7-cx4v) (CVE-2026-44885) | MODERATE | Portainer has a path traversal in backup archive extraction that allows arbitrary file write | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-rrmm-9v76-h3p4](https://github.com/advisories/GHSA-rrmm-9v76-h3p4) (CVE-2026-44848) | CRITICAL | Portainer missing authorization on Docker plugin endpoints, which allows host RCE | introduced 2.33.0, fixed 2.33.8 | 2.33.8 | 2026-05-14 |
| [GHSA-rrmm-9v76-h3p4](https://github.com/advisories/GHSA-rrmm-9v76-h3p4) (CVE-2026-44848) | CRITICAL | Portainer missing authorization on Docker plugin endpoints, which allows host RCE | introduced 2.39.0, fixed 2.39.2 | 2.39.2 | 2026-05-14 |
| [GHSA-rrmm-9v76-h3p4](https://github.com/advisories/GHSA-rrmm-9v76-h3p4) (CVE-2026-44848) | CRITICAL | Portainer missing authorization on Docker plugin endpoints, which allows host RCE | introduced 2.40.0, fixed 2.41.0 | 2.41.0 | 2026-05-14 |
| [GHSA-9mjw-79r6-c9m8](https://github.com/advisories/GHSA-9mjw-79r6-c9m8) (CVE-2024-33662) | HIGH | Portainer improperly uses an encryption algorithm in the AesEncrypt function | introduced 0, fixed 2.20.2 | 2.20.2 | 2024-10-02 |
| [GHSA-87x6-8m9v-g8c2](https://github.com/advisories/GHSA-87x6-8m9v-g8c2) (CVE-2024-29296) | MODERATE | Portainer CE allows username enumeration through authentication response timing | introduced 0, fixed 0.6.1-0.20240417040827-48bc7d0d92f0 | 0.6.1-0.20240417040827-48bc7d0d92f0 | 2024-04-10 |
