---
id: "ghsa-package-go-google.golang.org-grpc"
title: "google.golang.org/grpc"
aliases:
  - "Go/google.golang.org/grpc"
  - "google.golang.org/grpc (Go)"
  - "pkg:golang/google.golang.org/grpc"
  - "grpc"
ghsaPackage:
  ecosystem: "Go"
  name: "google.golang.org/grpc"
  advisories: 12
  high: 9
  moderate: 1
  critical: 1
  low: 1
  latest: "2026-09-08"
---

# google.golang.org/grpc

Security advisories reviewed by GitHub for the Go package google.golang.org/grpc: 12 advisories (1 critical, 9 high, 1 moderate, 1 low), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=google.golang.org%2Fgrpc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2v4p-qf9q-27wj](https://github.com/advisories/GHSA-2v4p-qf9q-27wj) (CVE-2026-84445) | HIGH | gRPC-Go xDS servers: Denial of Service (DoS) via crash due to missing \`\:authority\` and \`Host\` headers | introduced 0, fixed 1.82.2 | 1.82.2 | 2026-09-08 |
| [GHSA-2v4p-qf9q-27wj](https://github.com/advisories/GHSA-2v4p-qf9q-27wj) (CVE-2026-84445) | HIGH | gRPC-Go xDS servers: Denial of Service (DoS) via crash due to missing \`\:authority\` and \`Host\` headers | introduced 1.83.0, fixed 1.83.2 | 1.83.2 | 2026-09-08 |
| [GHSA-2v4p-qf9q-27wj](https://github.com/advisories/GHSA-2v4p-qf9q-27wj) (CVE-2026-84445) | HIGH | gRPC-Go xDS servers: Denial of Service (DoS) via crash due to missing \`\:authority\` and \`Host\` headers | introduced 1.84.0-dev, fixed 1.84.0-dev.0.20260825144003-d5a41119e0e3 | 1.84.0-dev.0.20260825144003-d5a41119e0e3 | 2026-09-08 |
| [GHSA-2v4p-qf9q-27wj](https://github.com/advisories/GHSA-2v4p-qf9q-27wj) (CVE-2026-84445) | HIGH | gRPC-Go xDS servers: Denial of Service (DoS) via crash due to missing \`\:authority\` and \`Host\` headers | introduced 1.85.0-dev, fixed 1.85.0-dev.0.20260825072537-93e31b48545e | 1.85.0-dev.0.20260825072537-93e31b48545e | 2026-09-08 |
| [GHSA-qc2q-p7wx-3px3](https://github.com/advisories/GHSA-qc2q-p7wx-3px3) (CVE-2026-84303) | MODERATE | gRPC-Go: xDS RBAC HTTP Filter bypass via mixed-case Header Matching and gRFC A41 validation evasion | introduced 0, fixed 1.83.1 | 1.83.1 | 2026-09-08 |
| [GHSA-vp52-pcj8-j9qc](https://github.com/advisories/GHSA-vp52-pcj8-j9qc) (CVE-2026-84304) | HIGH | gRPC-Go: Heap Memory Exhaustion (OOM) via HTTP/2 DATA Frame Fragmentation | introduced 0, fixed 1.83.1 | 1.83.1 | 2026-09-01 |
| [GHSA-hrxh-6v49-42gf](https://github.com/advisories/GHSA-hrxh-6v49-42gf) | HIGH | gRPC-Go: xDS RBAC and HTTP/2 Vulnerabilities | introduced 0, fixed 1.82.1 | 1.82.1 | 2026-07-21 |
| [GHSA-p77j-4mvh-x3m3](https://github.com/advisories/GHSA-p77j-4mvh-x3m3) (CVE-2026-33186) | CRITICAL | gRPC-Go has an authorization bypass via missing leading slash in \:path | introduced 0, fixed 1.79.3 | 1.79.3 | 2026-03-18 |
| [GHSA-xr7q-jx4m-x55m](https://github.com/advisories/GHSA-xr7q-jx4m-x55m) | LOW | Private tokens could appear in logs if context containing gRPC metadata is logged in github.com/grpc/grpc-go | introduced 1.64.0, fixed 1.64.1 | 1.64.1 | 2024-07-05 |
| [GHSA-m425-mq94-257g](https://github.com/advisories/GHSA-m425-mq94-257g) | HIGH | gRPC-Go HTTP/2 Rapid Reset vulnerability | introduced 0, fixed 1.56.3 | 1.56.3 | 2023-10-25 |
| [GHSA-m425-mq94-257g](https://github.com/advisories/GHSA-m425-mq94-257g) | HIGH | gRPC-Go HTTP/2 Rapid Reset vulnerability | introduced 1.57.0, fixed 1.57.1 | 1.57.1 | 2023-10-25 |
| [GHSA-m425-mq94-257g](https://github.com/advisories/GHSA-m425-mq94-257g) | HIGH | gRPC-Go HTTP/2 Rapid Reset vulnerability | introduced 1.58.0, fixed 1.58.3 | 1.58.3 | 2023-10-25 |
