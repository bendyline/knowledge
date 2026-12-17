---
id: "ghsa-package-go-github.com-patrickhener-goshs"
title: "github.com/patrickhener/goshs"
aliases:
  - "Go/github.com/patrickhener/goshs"
  - "github.com/patrickhener/goshs (Go)"
  - "pkg:golang/github.com/patrickhener/goshs"
  - "goshs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/patrickhener/goshs"
  advisories: 15
  moderate: 3
  critical: 7
  high: 4
  low: 1
  latest: "2026-07-28"
---

# github.com/patrickhener/goshs

Security advisories reviewed by GitHub for the Go package github.com/patrickhener/goshs: 15 advisories (7 critical, 4 high, 3 moderate, 1 low), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpatrickhener%2Fgoshs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-964w-f6gj-5236](https://github.com/advisories/GHSA-964w-f6gj-5236) (CVE-2026-66064) | MODERATE | goshs has ACL Bypass & Path Traversal | introduced 0, last_affected 1.1.4 |  | 2026-07-28 |
| [GHSA-wg2q-39h6-66x9](https://github.com/advisories/GHSA-wg2q-39h6-66x9) (CVE-2026-66063) | MODERATE | goshs has a Path Traversal issue | introduced 0, last_affected 1.1.4 |  | 2026-07-28 |
| [GHSA-hq33-8jgp-8qq3](https://github.com/advisories/GHSA-hq33-8jgp-8qq3) (CVE-2026-64863) | CRITICAL | goshs --no-delete WebDAV MOVE bypass allows file deletion/overwrite | introduced 0, last_affected 1.1.4 |  | 2026-07-28 |
| [GHSA-rmxw-pq4x-3fvh](https://github.com/advisories/GHSA-rmxw-pq4x-3fvh) (CVE-2026-54719) | HIGH | goshs: File-based .goshs ACL authorization bypass via the ?bulk zip-download route (unauthenticated read; residual of GHSA-wvhv-qcqf-f3cx) | introduced 0, last_affected 1.1.4 |  | 2026-07-28 |
| [GHSA-rhf7-wvw3-vjvm](https://github.com/advisories/GHSA-rhf7-wvw3-vjvm) (CVE-2026-42091) | MODERATE | goshs has Cross-Origin Arbitrary File Write via Missing CSRF on PUT and Wildcard CORS | introduced 0, last_affected 1.1.4 |  | 2026-04-23 |
| [GHSA-7qx6-f23w-3w7f](https://github.com/advisories/GHSA-7qx6-f23w-3w7f) | LOW | Unauthenticated Open Redirect, Arbitrary HTTP Response Header Injection, Missing CSRF, and Invisible-Mode Bypass in goshs \`/?redirect\` endpoint | introduced 0, last_affected 1.1.4 |  | 2026-04-14 |
| [GHSA-c29w-qq4m-2gcv](https://github.com/advisories/GHSA-c29w-qq4m-2gcv) (CVE-2026-40884) | CRITICAL | goshs has an empty-username SFTP password authentication bypass | introduced 0, last_affected 1.1.4 |  | 2026-04-14 |
| [GHSA-5h6h-7rc9-3824](https://github.com/advisories/GHSA-5h6h-7rc9-3824) (CVE-2026-40876) | HIGH | SFTP root escape via prefix-based path validation in goshs | introduced 0, last_affected 1.1.4 |  | 2026-04-14 |
| [GHSA-wvhv-qcqf-f3cx](https://github.com/advisories/GHSA-wvhv-qcqf-f3cx) (CVE-2026-40189) | CRITICAL | goshs has a file-based ACL authorization bypass in goshs state-changing routes | introduced 0, last_affected 1.1.4 |  | 2026-04-10 |
| [GHSA-2943-crp8-38xx](https://github.com/advisories/GHSA-2943-crp8-38xx) (CVE-2026-40188) | HIGH | goshs is Missing Write Protection for Parametric Data Values | introduced 1.0.7, last_affected 1.1.4 |  | 2026-04-10 |
| [GHSA-6qcc-6q27-whp8](https://github.com/advisories/GHSA-6qcc-6q27-whp8) (CVE-2026-35471) | CRITICAL | goshs: Improper Limitation of a Pathname to a Restricted Directory (Path Traversal) | introduced 0, fixed 1.1.5-0.20260401172448-237f3af891a9 | 1.1.5-0.20260401172448-237f3af891a9 | 2026-04-03 |
| [GHSA-jg56-wf8x-qrv5](https://github.com/advisories/GHSA-jg56-wf8x-qrv5) (CVE-2026-35393) | CRITICAL | goshs: Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') in goshs POST multipart upload | introduced 0, fixed 1.1.5-0.20260401172448-237f3af891a9 | 1.1.5-0.20260401172448-237f3af891a9 | 2026-04-03 |
| [GHSA-g8mv-vp7j-qp64](https://github.com/advisories/GHSA-g8mv-vp7j-qp64) (CVE-2026-35392) | CRITICAL | goshs: Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') in goshs PUT Upload | introduced 0, fixed 1.1.5-0.20260401172448-237f3af891a9 | 1.1.5-0.20260401172448-237f3af891a9 | 2026-04-03 |
| [GHSA-jgfx-74g2-9r6g](https://github.com/advisories/GHSA-jgfx-74g2-9r6g) (CVE-2026-34581) | HIGH | goshs has Auth Bypass via Share Token | introduced 1.1.0 |  | 2026-04-01 |
| [GHSA-rwj2-w85g-5cmm](https://github.com/advisories/GHSA-rwj2-w85g-5cmm) (CVE-2025-46816) | CRITICAL | goshs route not protected, allows command execution | introduced 0.3.4, fixed 1.0.5 | 1.0.5 | 2025-05-06 |
