---
id: "ghsa-package-go-github.com-lxc-incus-v7-cmd-incusd"
title: "github.com/lxc/incus/v7/cmd/incusd"
aliases:
  - "Go/github.com/lxc/incus/v7/cmd/incusd"
  - "github.com/lxc/incus/v7/cmd/incusd (Go)"
  - "pkg:golang/github.com/lxc/incus/v7/cmd/incusd"
  - "incusd"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/lxc/incus/v7/cmd/incusd"
  advisories: 10
  high: 1
  critical: 7
  low: 2
  latest: "2026-08-28"
---

# github.com/lxc/incus/v7/cmd/incusd

Security advisories reviewed by GitHub for the Go package github.com/lxc/incus/v7/cmd/incusd: 10 advisories (7 critical, 1 high, 2 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flxc%2Fincus%2Fv7%2Fcmd%2Fincusd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c9f5-j9c3-mhrg](https://github.com/advisories/GHSA-c9f5-j9c3-mhrg) (CVE-2026-55622) | HIGH | Incus has a project restriction bypass in instance copy across projects | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-08-28 |
| [GHSA-f6m5-xw2g-xc4x](https://github.com/advisories/GHSA-f6m5-xw2g-xc4x) (CVE-2026-48769) | CRITICAL | Incus has an arbitrary file write on its client due to trusted image hash | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
| [GHSA-xhqx-mgh3-3h7q](https://github.com/advisories/GHSA-xhqx-mgh3-3h7q) (CVE-2026-48756) | LOW | Incus: CreateCustomVolumeFromBackup nil-pointer dereference on volume_snapshots\[\*\].expires_at (sibling-field variant of GHSA-r7w7) | introduced 0, fixed 7.1.0 | 7.1.0 | 2026-06-26 |
| [GHSA-v6mj-8pf4-hhw4](https://github.com/advisories/GHSA-v6mj-8pf4-hhw4) (CVE-2026-48755) | CRITICAL | Incus has an argument injection in backup compression algorithm leading to AFW and ACE | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
| [GHSA-4xg6-52mh-fpw8](https://github.com/advisories/GHSA-4xg6-52mh-fpw8) (CVE-2026-48754) | LOW | Incus: Nil-pointer dereference in createDependentVolumesFromBackup on disk.\{Volume,VolumeSnapshots,Pool\} | introduced 0, fixed 7.1.0 | 7.1.0 | 2026-06-26 |
| [GHSA-ccjc-4qc3-jxqc](https://github.com/advisories/GHSA-ccjc-4qc3-jxqc) (CVE-2026-48753) | CRITICAL | Incus has an arbitrary file write via path traversal in S3 multipart upload | introduced 0, fixed 7.1.0 | 7.1.0 | 2026-06-26 |
| [GHSA-vxp5-584q-c479](https://github.com/advisories/GHSA-vxp5-584q-c479) (CVE-2026-48752) | CRITICAL | Incus has arbitrary file read+write on host via templates/ symlink in malicious image | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
| [GHSA-48q5-w887-33wv](https://github.com/advisories/GHSA-48q5-w887-33wv) (CVE-2026-48751) | CRITICAL | Incus has a restricted project bypass leading to arbitrary command execution | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
| [GHSA-73hr-m85f-64v9](https://github.com/advisories/GHSA-73hr-m85f-64v9) (CVE-2026-48750) | CRITICAL | Incus has an arbitrary file write on host via \`exec-output\` symlink in crafted image | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
| [GHSA-2q3f-q5pq-g8wv](https://github.com/advisories/GHSA-2q3f-q5pq-g8wv) (CVE-2026-48749) | CRITICAL | Incus has an arbitrary file read+write on host via rootfs/ symlink in malicious image | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-06-26 |
