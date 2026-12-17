---
id: "ghsa-package-go-github.com-seaweedfs-seaweedfs"
title: "github.com/seaweedfs/seaweedfs"
aliases:
  - "Go/github.com/seaweedfs/seaweedfs"
  - "github.com/seaweedfs/seaweedfs (Go)"
  - "pkg:golang/github.com/seaweedfs/seaweedfs"
  - "seaweedfs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/seaweedfs/seaweedfs"
  advisories: 7
  high: 3
  critical: 2
  moderate: 2
  latest: "2026-09-02"
---

# github.com/seaweedfs/seaweedfs

Security advisories reviewed by GitHub for the Go package github.com/seaweedfs/seaweedfs: 7 advisories (2 critical, 3 high, 2 moderate), most recently published 2026-09-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fseaweedfs%2Fseaweedfs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gv5w-hfx8-8cwq](https://github.com/advisories/GHSA-gv5w-hfx8-8cwq) (CVE-2026-72921) | HIGH | SeaweedFS: Filer JWT allowed_prefixes literal prefix match allows cross-tenant access to sibling paths | introduced 0, fixed 0.0.0-20260512171048-05ed5c9ae8a2 | 0.0.0-20260512171048-05ed5c9ae8a2 | 2026-09-02 |
| [GHSA-2v6v-25fm-p4fg](https://github.com/advisories/GHSA-2v6v-25fm-p4fg) (CVE-2026-72920) | CRITICAL | SeaweedFS: Unauthenticated filer IAM gRPC service grants S3 administrative control | introduced 0, fixed 0.0.0-20260512171108-5e8f99f40a8a | 0.0.0-20260512171108-5e8f99f40a8a | 2026-09-02 |
| [GHSA-56wq-x3wv-3ff4](https://github.com/advisories/GHSA-56wq-x3wv-3ff4) (CVE-2026-55874) | HIGH | SeaweedFS: Path traversal in the S3 gateway X-Amz-Copy-Source header allows cross-bucket object read | introduced 0, fixed 0.0.0-20260612000715-b44cf51fe931 | 0.0.0-20260612000715-b44cf51fe931 | 2026-08-28 |
| [GHSA-hgpf-8634-g44c](https://github.com/advisories/GHSA-hgpf-8634-g44c) (CVE-2026-55873) | MODERATE | SeaweedFS: Improper authorization in the S3Tables / Iceberg REST management API lets a low-privileged S3 user enumerate administrator-owned table buckets | introduced 0.0.0-20260128085517-09bb90e8dc16, fixed 0.0.0-20260614205536-b13463880c1f | 0.0.0-20260614205536-b13463880c1f | 2026-08-28 |
| [GHSA-w62w-66v9-vvgv](https://github.com/advisories/GHSA-w62w-66v9-vvgv) (CVE-2026-54917) | HIGH | SeaweedFS: Path traversal in the S3 and Iceberg REST gateways allows cross-bucket access | introduced 0, fixed 0.0.0-20260526080459-dd1b4287899e | 0.0.0-20260526080459-dd1b4287899e | 2026-08-12 |
| [GHSA-87fv-vqqr-m4jr](https://github.com/advisories/GHSA-87fv-vqqr-m4jr) (CVE-2026-73080) | CRITICAL | SeaweedFS: Unauthenticated SSRF with response read-back via VolumeServer.FetchAndWriteNeedle | introduced 0, fixed 0.0.0-20260512171120-69da20bdaec9 | 0.0.0-20260512171120-69da20bdaec9 | 2026-08-11 |
| [GHSA-q97m-8853-pq76](https://github.com/advisories/GHSA-q97m-8853-pq76) (CVE-2024-40120) | MODERATE | SeaweedFS Vulnerable to SQL Injection | introduced 0, fixed 0.0.0-20240625155419-9ac102336200 | 0.0.0-20240625155419-9ac102336200 | 2025-05-16 |
