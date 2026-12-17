---
id: "ghsa-package-go-go.etcd.io-etcd-v3"
title: "go.etcd.io/etcd/v3"
aliases:
  - "Go/go.etcd.io/etcd/v3"
  - "go.etcd.io/etcd/v3 (Go)"
  - "pkg:golang/go.etcd.io/etcd/v3"
  - "etcd"
ghsaPackage:
  ecosystem: "Go"
  name: "go.etcd.io/etcd/v3"
  advisories: 31
  moderate: 6
  high: 13
  low: 11
  critical: 1
  latest: "2026-11-24"
---

# go.etcd.io/etcd/v3

Security advisories reviewed by GitHub for the Go package go.etcd.io/etcd/v3: 31 advisories (1 critical, 13 high, 6 moderate, 11 low), most recently published 2026-11-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.etcd.io%2Fetcd%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3wh4-j44w-pg92](https://github.com/advisories/GHSA-3wh4-j44w-pg92) (CVE-2026-59818) | MODERATE | etcd: CRL enforcement bypass on gRPC listener when \`--listen-client-http-urls\` is configured | introduced 0, fixed 3.5.32 | 3.5.32 | 2026-11-24 |
| [GHSA-3wh4-j44w-pg92](https://github.com/advisories/GHSA-3wh4-j44w-pg92) (CVE-2026-59818) | MODERATE | etcd: CRL enforcement bypass on gRPC listener when \`--listen-client-http-urls\` is configured | introduced 3.6.0-alpha.0, fixed 3.6.13 | 3.6.13 | 2026-11-24 |
| [GHSA-6vch-q96h-7gc3](https://github.com/advisories/GHSA-6vch-q96h-7gc3) (CVE-2026-73500) | HIGH | etcd: \`tlsListener.acceptLoop\` spawns unbounded handshake goroutines with no deadline | introduced 3.7.0-alpha.0, fixed 3.7.1 | 3.7.1 | 2026-07-24 |
| [GHSA-6vch-q96h-7gc3](https://github.com/advisories/GHSA-6vch-q96h-7gc3) (CVE-2026-73500) | HIGH | etcd: \`tlsListener.acceptLoop\` spawns unbounded handshake goroutines with no deadline | introduced 3.6.0, fixed 3.6.14 | 3.6.14 | 2026-07-24 |
| [GHSA-6vch-q96h-7gc3](https://github.com/advisories/GHSA-6vch-q96h-7gc3) (CVE-2026-73500) | HIGH | etcd: \`tlsListener.acceptLoop\` spawns unbounded handshake goroutines with no deadline | introduced 0, fixed 3.5.33 | 3.5.33 | 2026-07-24 |
| [GHSA-xg4h-6gfc-h4m8](https://github.com/advisories/GHSA-xg4h-6gfc-h4m8) (CVE-2026-73499) | HIGH | etcd: Watch API authorization bypass via open-ended range requests | introduced 3.7.0-alpha.0, fixed 3.7.1 | 3.7.1 | 2026-07-24 |
| [GHSA-xg4h-6gfc-h4m8](https://github.com/advisories/GHSA-xg4h-6gfc-h4m8) (CVE-2026-73499) | HIGH | etcd: Watch API authorization bypass via open-ended range requests | introduced 3.6.0, fixed 3.6.14 | 3.6.14 | 2026-07-24 |
| [GHSA-xg4h-6gfc-h4m8](https://github.com/advisories/GHSA-xg4h-6gfc-h4m8) (CVE-2026-73499) | HIGH | etcd: Watch API authorization bypass via open-ended range requests | introduced 0, fixed 3.5.33 | 3.5.33 | 2026-07-24 |
| [GHSA-x35m-3gp4-4fh5](https://github.com/advisories/GHSA-x35m-3gp4-4fh5) (CVE-2026-44283) | LOW | etcd RBAC bypass allows unauthorized data access via PrevKv/lease attachment in nested transaction Put requests | introduced 3.6.0, fixed 3.6.11 | 3.6.11 | 2026-05-07 |
| [GHSA-x35m-3gp4-4fh5](https://github.com/advisories/GHSA-x35m-3gp4-4fh5) (CVE-2026-44283) | LOW | etcd RBAC bypass allows unauthorized data access via PrevKv/lease attachment in nested transaction Put requests | introduced 3.5.0, fixed 3.5.30 | 3.5.30 | 2026-05-07 |
| [GHSA-q8m4-xhhv-38mg](https://github.com/advisories/GHSA-q8m4-xhhv-38mg) (CVE-2026-33413) | HIGH | etcd: Authorization bypasses in multiple APIs | introduced 3.6.0-alpha.0, fixed 3.6.9 | 3.6.9 | 2026-03-20 |
| [GHSA-q8m4-xhhv-38mg](https://github.com/advisories/GHSA-q8m4-xhhv-38mg) (CVE-2026-33413) | HIGH | etcd: Authorization bypasses in multiple APIs | introduced 3.5.0-alpha.0, fixed 3.5.28 | 3.5.28 | 2026-03-20 |
| [GHSA-q8m4-xhhv-38mg](https://github.com/advisories/GHSA-q8m4-xhhv-38mg) (CVE-2026-33413) | HIGH | etcd: Authorization bypasses in multiple APIs | introduced 0, fixed 3.4.42 | 3.4.42 | 2026-03-20 |
| [GHSA-rfx7-8w68-q57q](https://github.com/advisories/GHSA-rfx7-8w68-q57q) (CVE-2026-33343) | LOW | etcd: Nested etcd transactions bypass RBAC authorization checks | introduced 3.6.0-alpha.0, fixed 3.6.9 | 3.6.9 | 2026-03-20 |
| [GHSA-rfx7-8w68-q57q](https://github.com/advisories/GHSA-rfx7-8w68-q57q) (CVE-2026-33343) | LOW | etcd: Nested etcd transactions bypass RBAC authorization checks | introduced 3.5.0-alpha.0, fixed 3.5.28 | 3.5.28 | 2026-03-20 |
| [GHSA-rfx7-8w68-q57q](https://github.com/advisories/GHSA-rfx7-8w68-q57q) (CVE-2026-33343) | LOW | etcd: Nested etcd transactions bypass RBAC authorization checks | introduced 0, fixed 3.4.42 | 3.4.42 | 2026-03-20 |
| [GHSA-vjg6-93fv-qv64](https://github.com/advisories/GHSA-vjg6-93fv-qv64) | LOW | Etcd auth Inaccurate logging of authentication attempts for users with CN-based auth only | introduced 3.4.0-rc.0, fixed 3.4.10 | 3.4.10 | 2024-02-03 |
| [GHSA-vjg6-93fv-qv64](https://github.com/advisories/GHSA-vjg6-93fv-qv64) | LOW | Etcd auth Inaccurate logging of authentication attempts for users with CN-based auth only | introduced 0, fixed 3.3.23 | 3.3.23 | 2024-02-03 |
| [GHSA-pm3m-32r3-7mfh](https://github.com/advisories/GHSA-pm3m-32r3-7mfh) | LOW | Etcd embed auto compaction retention negative value causing a compaction loop or a crash | introduced 3.4.0-rc.0, fixed 3.4.10 | 3.4.10 | 2024-02-03 |
| [GHSA-pm3m-32r3-7mfh](https://github.com/advisories/GHSA-pm3m-32r3-7mfh) | LOW | Etcd embed auto compaction retention negative value causing a compaction loop or a crash | introduced 0, fixed 3.3.23 | 3.3.23 | 2024-02-03 |
| [GHSA-j86v-2vjr-fg8f](https://github.com/advisories/GHSA-j86v-2vjr-fg8f) | MODERATE | Etcd Gateway TLS endpoint validation only confirms TCP reachability | introduced 3.4.0-rc.0, fixed 3.4.10 | 3.4.10 | 2024-02-03 |
| [GHSA-j86v-2vjr-fg8f](https://github.com/advisories/GHSA-j86v-2vjr-fg8f) | MODERATE | Etcd Gateway TLS endpoint validation only confirms TCP reachability | introduced 0, fixed 3.3.23 | 3.3.23 | 2024-02-03 |
| [GHSA-65rp-cv85-263x](https://github.com/advisories/GHSA-65rp-cv85-263x) (CVE-2022-34038) (withdrawn) | HIGH | etcd denial of service vulnerability | introduced 0, fixed 3.5.5 | 3.5.5 | 2023-08-22 |
| [GHSA-gmph-wf7j-9gcm](https://github.com/advisories/GHSA-gmph-wf7j-9gcm) (CVE-2021-28235) | CRITICAL | Etcd-io Improper Authentication vulnerability | versions 3.4.10 |  | 2023-04-04 |
| [GHSA-h8g9-6gvh-5mrc](https://github.com/advisories/GHSA-h8g9-6gvh-5mrc) | LOW | etcd vulnerable to TOCTOU of gateway endpoint authentication | introduced 3.4.0, fixed 3.4.10 | 3.4.10 | 2022-10-06 |
| [GHSA-h8g9-6gvh-5mrc](https://github.com/advisories/GHSA-h8g9-6gvh-5mrc) | LOW | etcd vulnerable to TOCTOU of gateway endpoint authentication | introduced 0, fixed 3.3.23 | 3.3.23 | 2022-10-06 |
| [GHSA-m332-53r6-2w93](https://github.com/advisories/GHSA-m332-53r6-2w93) (CVE-2020-15112) | MODERATE | etcd's WAL \`ReadAll\` method vulnerable to an entry with large index causing panic | introduced 0, fixed 3.3.23 | 3.3.23 | 2022-10-06 |
| [GHSA-m332-53r6-2w93](https://github.com/advisories/GHSA-m332-53r6-2w93) (CVE-2020-15112) | MODERATE | etcd's WAL \`ReadAll\` method vulnerable to an entry with large index causing panic | introduced 3.4.0, fixed 3.4.10 | 3.4.10 | 2022-10-06 |
| [GHSA-h6xx-pmxh-3wgp](https://github.com/advisories/GHSA-h6xx-pmxh-3wgp) (CVE-2018-16886) | HIGH | go.etcd.io/etcd Authentication Bypass | introduced 3.2.0, fixed 3.2.26 | 3.2.26 | 2022-04-12 |
| [GHSA-h6xx-pmxh-3wgp](https://github.com/advisories/GHSA-h6xx-pmxh-3wgp) (CVE-2018-16886) | HIGH | go.etcd.io/etcd Authentication Bypass | introduced 3.3.0, fixed 3.3.11 | 3.3.11 | 2022-04-12 |
| [GHSA-5gjm-fj42-x983](https://github.com/advisories/GHSA-5gjm-fj42-x983) (CVE-2018-1098) | HIGH | etcd Cross-site Request Forgery (CSRF) | introduced 0, fixed 3.4.0 | 3.4.0 | 2022-02-15 |
