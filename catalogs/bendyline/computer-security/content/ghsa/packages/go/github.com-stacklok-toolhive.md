---
id: "ghsa-package-go-github.com-stacklok-toolhive"
title: "github.com/stacklok/toolhive"
aliases:
  - "Go/github.com/stacklok/toolhive"
  - "github.com/stacklok/toolhive (Go)"
  - "pkg:golang/github.com/stacklok/toolhive"
  - "toolhive"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/stacklok/toolhive"
  advisories: 3
  high: 1
  low: 2
  latest: "2026-09-18"
---

# github.com/stacklok/toolhive

Security advisories reviewed by GitHub for the Go package github.com/stacklok/toolhive: 3 advisories (1 high, 2 low), most recently published 2026-09-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fstacklok%2Ftoolhive>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qg2g-g9w3-m5h8](https://github.com/advisories/GHSA-qg2g-g9w3-m5h8) (CVE-2026-58197) | HIGH | ToolHive: containerized MCP servers can reach host services via host.docker.internal, enabling lateral movement | introduced 0, fixed 0.30.1 | 0.30.1 | 2026-09-18 |
| [GHSA-pr64-jmmf-jp54](https://github.com/advisories/GHSA-pr64-jmmf-jp54) (CVE-2026-58196) | LOW | ToolHive: SSRF in remote MCP server authentication discovery (host-side, bypasses container isolation) | introduced 0, fixed 0.31.0 | 0.31.0 | 2026-07-15 |
| [GHSA-pph6-vfjv-vpjw](https://github.com/advisories/GHSA-pph6-vfjv-vpjw) (CVE-2026-54450) | LOW | ToolHive: SSRF guard misses IPv6 NAT64 ranges (64\:ff9b::/96, 64\:ff9b:1::/48), allowing metadata/internal access behind a NAT64 gateway | introduced 0, fixed 0.29.1 | 0.29.1 | 2026-07-15 |
