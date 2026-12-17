---
id: "ghsa-package-go-github.com-patrickhener-goshs-v2"
title: "github.com/patrickhener/goshs/v2"
aliases:
  - "Go/github.com/patrickhener/goshs/v2"
  - "github.com/patrickhener/goshs/v2 (Go)"
  - "pkg:golang/github.com/patrickhener/goshs/v2"
  - "goshs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/patrickhener/goshs/v2"
  advisories: 11
  moderate: 4
  critical: 3
  high: 3
  low: 1
  latest: "2026-07-28"
---

# github.com/patrickhener/goshs/v2

Security advisories reviewed by GitHub for the Go package github.com/patrickhener/goshs/v2: 11 advisories (3 critical, 3 high, 4 moderate, 1 low), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpatrickhener%2Fgoshs%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-964w-f6gj-5236](https://github.com/advisories/GHSA-964w-f6gj-5236) (CVE-2026-66064) | MODERATE | goshs has ACL Bypass & Path Traversal | introduced 0, fixed 2.1.5-0.20260727065949-f3ef599e4091 | 2.1.5-0.20260727065949-f3ef599e4091 | 2026-07-28 |
| [GHSA-wg2q-39h6-66x9](https://github.com/advisories/GHSA-wg2q-39h6-66x9) (CVE-2026-66063) | MODERATE | goshs has a Path Traversal issue | introduced 0, fixed 2.1.5-0.20260727065949-f3ef599e4091 | 2.1.5-0.20260727065949-f3ef599e4091 | 2026-07-28 |
| [GHSA-hq33-8jgp-8qq3](https://github.com/advisories/GHSA-hq33-8jgp-8qq3) (CVE-2026-64863) | CRITICAL | goshs --no-delete WebDAV MOVE bypass allows file deletion/overwrite | introduced 0, fixed 2.1.4 | 2.1.4 | 2026-07-28 |
| [GHSA-rmxw-pq4x-3fvh](https://github.com/advisories/GHSA-rmxw-pq4x-3fvh) (CVE-2026-54719) | HIGH | goshs: File-based .goshs ACL authorization bypass via the ?bulk zip-download route (unauthenticated read; residual of GHSA-wvhv-qcqf-f3cx) | introduced 0, fixed 2.1.1 | 2.1.1 | 2026-07-28 |
| [GHSA-rjrw-mjq6-hpmm](https://github.com/advisories/GHSA-rjrw-mjq6-hpmm) (CVE-2026-62325) | CRITICAL | goshs SFTP authentication bypass via empty password (incomplete fix of CVE-2026-40884) | introduced 2.1.3, fixed 2.1.4; versions 2.1.3 | 2.1.4 | 2026-07-28 |
| [GHSA-rhf7-wvw3-vjvm](https://github.com/advisories/GHSA-rhf7-wvw3-vjvm) (CVE-2026-42091) | MODERATE | goshs has Cross-Origin Arbitrary File Write via Missing CSRF on PUT and Wildcard CORS | introduced 0, fixed 2.0.2 | 2.0.2 | 2026-04-23 |
| [GHSA-7qx6-f23w-3w7f](https://github.com/advisories/GHSA-7qx6-f23w-3w7f) | LOW | Unauthenticated Open Redirect, Arbitrary HTTP Response Header Injection, Missing CSRF, and Invisible-Mode Bypass in goshs \`/?redirect\` endpoint | introduced 0, last_affected 2.0.0-beta.6 |  | 2026-04-14 |
| [GHSA-7h3j-592v-jcrp](https://github.com/advisories/GHSA-7h3j-592v-jcrp) (CVE-2026-40885) | HIGH | goshs's public collaborator feed leaks .goshs ACL credentials and enables unauthorized access | introduced 2.0.0-beta.4, fixed 2.0.0-beta.6 | 2.0.0-beta.6 | 2026-04-14 |
| [GHSA-jrq5-hg6x-j6g3](https://github.com/advisories/GHSA-jrq5-hg6x-j6g3) (CVE-2026-40883) | MODERATE | goshs has CSRF in state-changing GET routes enables authenticated file deletion and directory creation | introduced 2.0.0-beta.4, fixed 2.0.0-beta.6 | 2.0.0-beta.6 | 2026-04-14 |
| [GHSA-c29w-qq4m-2gcv](https://github.com/advisories/GHSA-c29w-qq4m-2gcv) (CVE-2026-40884) | CRITICAL | goshs has an empty-username SFTP password authentication bypass | introduced 0, fixed 2.0.0 | 2.0.0 | 2026-04-14 |
| [GHSA-5h6h-7rc9-3824](https://github.com/advisories/GHSA-5h6h-7rc9-3824) (CVE-2026-40876) | HIGH | SFTP root escape via prefix-based path validation in goshs | introduced 0, fixed 2.0.0 | 2.0.0 | 2026-04-14 |
