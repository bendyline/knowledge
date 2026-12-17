---
id: "ghsa-package-go-github.com-basekick-labs-arc"
title: "github.com/basekick-labs/arc"
aliases:
  - "Go/github.com/basekick-labs/arc"
  - "github.com/basekick-labs/arc (Go)"
  - "pkg:golang/github.com/basekick-labs/arc"
  - "arc"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/basekick-labs/arc"
  advisories: 5
  moderate: 2
  low: 1
  high: 2
  latest: "2026-11-04"
---

# github.com/basekick-labs/arc

Security advisories reviewed by GitHub for the Go package github.com/basekick-labs/arc: 5 advisories (2 high, 2 moderate, 1 low), most recently published 2026-11-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fbasekick-labs%2Farc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-93cm-2v4m-c56c](https://github.com/advisories/GHSA-93cm-2v4m-c56c) (CVE-2026-55098) | MODERATE | Arc: DuckDB I/O aliases bypass database RBAC after CVE-2026-47735 | introduced 0, fixed 0.0.0-20260610131716-5dc8f53b70a3 | 0.0.0-20260610131716-5dc8f53b70a3 | 2026-11-04 |
| [GHSA-m3qr-fvp4-78xj](https://github.com/advisories/GHSA-m3qr-fvp4-78xj) | LOW | Arc has unauthenticated application log disclosure via \`/api/v1/logs\` | introduced 0, fixed 0.0.0-20260615165136-bb7d9761ad98 | 0.0.0-20260615165136-bb7d9761ad98 | 2026-11-03 |
| [GHSA-p378-jp5r-gpgw](https://github.com/advisories/GHSA-p378-jp5r-gpgw) (CVE-2026-55678) | MODERATE | arc has unauthenticated cluster node admission when \`cluster.shared_secret\` is unset | introduced 0, fixed 0.0.0-20260615160325-38402ad2ebdd | 0.0.0-20260615160325-38402ad2ebdd | 2026-08-28 |
| [GHSA-j93g-rp6m-j32m](https://github.com/advisories/GHSA-j93g-rp6m-j32m) (CVE-2026-48050) | HIGH | Arc: Unauthenticated access to Go debug pprof endpoints leaks runtime state and enables CPU-burn DoS | introduced 0, fixed 0.0.0-20260520170331-32a4091fb949 | 0.0.0-20260520170331-32a4091fb949 | 2026-06-11 |
| [GHSA-p2j4-c4g6-rpf5](https://github.com/advisories/GHSA-p2j4-c4g6-rpf5) (CVE-2026-47735) | HIGH | Arc has an authenticated arbitrary local-file read via DuckDB I/O functions that bypasses RBAC table-level checks | introduced 0, fixed 0.0.0-20260520141557-91bdc29d1a02 | 0.0.0-20260520141557-91bdc29d1a02 | 2026-06-08 |
