---
id: "ghsa-package-go-github.com-kcp-dev-kcp"
title: "github.com/kcp-dev/kcp"
aliases:
  - "Go/github.com/kcp-dev/kcp"
  - "github.com/kcp-dev/kcp (Go)"
  - "pkg:golang/github.com/kcp-dev/kcp"
  - "kcp"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/kcp-dev/kcp"
  advisories: 7
  critical: 3
  high: 2
  low: 1
  moderate: 1
  latest: "2026-09-18"
---

# github.com/kcp-dev/kcp

Security advisories reviewed by GitHub for the Go package github.com/kcp-dev/kcp: 7 advisories (3 critical, 2 high, 1 moderate, 1 low), most recently published 2026-09-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fkcp-dev%2Fkcp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c8w2-fgvx-vhv4](https://github.com/advisories/GHSA-c8w2-fgvx-vhv4) (CVE-2026-61682) | CRITICAL | kcp front-proxy does not strip inbound X-Remote-\* identity headers, allowing any authenticated client to inject groups/warrants and impersonate system\:masters in any workspace | introduced 0, fixed 0.31.4 | 0.31.4 | 2026-09-18 |
| [GHSA-c8w2-fgvx-vhv4](https://github.com/advisories/GHSA-c8w2-fgvx-vhv4) (CVE-2026-61682) | CRITICAL | kcp front-proxy does not strip inbound X-Remote-\* identity headers, allowing any authenticated client to inject groups/warrants and impersonate system\:masters in any workspace | introduced 0.32.0, fixed 0.32.2 | 0.32.2 | 2026-09-18 |
| [GHSA-3j3q-wp9x-585p](https://github.com/advisories/GHSA-3j3q-wp9x-585p) (CVE-2026-39429) | HIGH | kcp's cache server is accessible without authentication or authorization checks | introduced 0.30.0, fixed 0.30.3 | 0.30.3 | 2026-04-08 |
| [GHSA-3j3q-wp9x-585p](https://github.com/advisories/GHSA-3j3q-wp9x-585p) (CVE-2026-39429) | HIGH | kcp's cache server is accessible without authentication or authorization checks | introduced 0, fixed 0.29.3 | 0.29.3 | 2026-04-08 |
| [GHSA-q6hv-wcjr-wp8h](https://github.com/advisories/GHSA-q6hv-wcjr-wp8h) | LOW | kcp is missing update validation allows arbitrary LogicalCluster status patches through initializingworkspaces Virtual Workspace | introduced 0, fixed 0.28.3 | 0.28.3 | 2025-09-26 |
| [GHSA-w2rr-38wv-8rrp](https://github.com/advisories/GHSA-w2rr-38wv-8rrp) (CVE-2025-29922) | CRITICAL | kcp allows unauthorized creation and deletion of objects in arbitrary workspaces through APIExport Virtual Workspace | introduced 0, fixed 0.26.3 | 0.26.3 | 2025-03-20 |
| [GHSA-c7xh-gjv4-4jgv](https://github.com/advisories/GHSA-c7xh-gjv4-4jgv) | MODERATE | kcp's impersonation allows access to global administrative groups | introduced 0, fixed 0.26.1 | 0.26.1 | 2024-12-11 |
