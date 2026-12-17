---
id: "ghsa-package-hex-grpc"
title: "grpc"
aliases:
  - "Hex/grpc"
  - "grpc (Hex)"
  - "pkg:hex/grpc"
ghsaPackage:
  ecosystem: "Hex"
  name: "grpc"
  advisories: 4
  high: 3
  critical: 1
  latest: "2026-08-25"
---

# grpc

Security advisories reviewed by GitHub for the Hex package grpc: 4 advisories (1 critical, 3 high), most recently published 2026-08-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=grpc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6ccx-9c9f-327w](https://github.com/advisories/GHSA-6ccx-9c9f-327w) (CVE-2026-53430) | HIGH | gRPC Erlang package has unbounded gzip decompression (decompression bomb) | introduced 0.4.0, fixed 1.0.0 | 1.0.0 | 2026-08-25 |
| [GHSA-q8gf-9rvj-gmgj](https://github.com/advisories/GHSA-q8gf-9rvj-gmgj) (CVE-2026-48854) | HIGH | gRPC Erlang package has unbounded request body accumulation in \`read_full_body/3\` | introduced 0.3.1, fixed 1.0.0 | 1.0.0 | 2026-08-25 |
| [GHSA-mwr4-5g34-j5cq](https://github.com/advisories/GHSA-mwr4-5g34-j5cq) (CVE-2026-48599) | HIGH | gRPC Erlang package's path bindings are overridable by query string and request body | introduced 0.8.0, fixed 1.0.0 | 1.0.0 | 2026-08-25 |
| [GHSA-grp7-v8xh-rj7h](https://github.com/advisories/GHSA-grp7-v8xh-rj7h) (CVE-2026-48853) | CRITICAL | gRPC Erlang package vulnerable to Remote Code Execution with attacker-controlled gRPC payloads | introduced 0.4.0, fixed 1.0.0 | 1.0.0 | 2026-08-25 |
