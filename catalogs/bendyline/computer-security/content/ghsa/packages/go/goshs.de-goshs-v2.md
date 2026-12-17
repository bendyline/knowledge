---
id: "ghsa-package-go-goshs.de-goshs-v2"
title: "goshs.de/goshs/v2"
aliases:
  - "Go/goshs.de/goshs/v2"
  - "goshs.de/goshs/v2 (Go)"
  - "pkg:golang/goshs.de/goshs/v2"
  - "goshs"
ghsaPackage:
  ecosystem: "Go"
  name: "goshs.de/goshs/v2"
  advisories: 8
  moderate: 3
  critical: 2
  high: 3
  latest: "2026-07-28"
---

# goshs.de/goshs/v2

Security advisories reviewed by GitHub for the Go package goshs.de/goshs/v2: 8 advisories (2 critical, 3 high, 3 moderate), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=goshs.de%2Fgoshs%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-964w-f6gj-5236](https://github.com/advisories/GHSA-964w-f6gj-5236) (CVE-2026-66064) | MODERATE | goshs has ACL Bypass & Path Traversal | introduced 0, fixed 2.1.5-0.20260727065949-f3ef599e4091 | 2.1.5-0.20260727065949-f3ef599e4091 | 2026-07-28 |
| [GHSA-wg2q-39h6-66x9](https://github.com/advisories/GHSA-wg2q-39h6-66x9) (CVE-2026-66063) | MODERATE | goshs has a Path Traversal issue | introduced 0, fixed 2.1.5-0.20260727065949-f3ef599e4091 | 2.1.5-0.20260727065949-f3ef599e4091 | 2026-07-28 |
| [GHSA-hq33-8jgp-8qq3](https://github.com/advisories/GHSA-hq33-8jgp-8qq3) (CVE-2026-64863) | CRITICAL | goshs --no-delete WebDAV MOVE bypass allows file deletion/overwrite | introduced 0, fixed 2.1.4 | 2.1.4 | 2026-07-28 |
| [GHSA-rmxw-pq4x-3fvh](https://github.com/advisories/GHSA-rmxw-pq4x-3fvh) (CVE-2026-54719) | HIGH | goshs: File-based .goshs ACL authorization bypass via the ?bulk zip-download route (unauthenticated read; residual of GHSA-wvhv-qcqf-f3cx) | introduced 0, fixed 2.1.1 | 2.1.1 | 2026-07-28 |
| [GHSA-rjrw-mjq6-hpmm](https://github.com/advisories/GHSA-rjrw-mjq6-hpmm) (CVE-2026-62325) | CRITICAL | goshs SFTP authentication bypass via empty password (incomplete fix of CVE-2026-40884) | introduced 2.1.3, fixed 2.1.4; versions 2.1.3 | 2.1.4 | 2026-07-28 |
| [GHSA-j48m-h7xq-2xpj](https://github.com/advisories/GHSA-j48m-h7xq-2xpj) (CVE-2026-50139) | MODERATE | goshs: Share-link ?token=… redemption races past download limit | introduced 0, fixed 2.1.0 | 2.1.0 | 2026-07-01 |
| [GHSA-3whc-qvhv-xqjp](https://github.com/advisories/GHSA-3whc-qvhv-xqjp) (CVE-2026-50138) | HIGH | goshs: WebDAV listener ignores --read-only, --upload-only, and --no-delete mode flags | introduced 0, fixed 2.1.0 | 2.1.0 | 2026-07-01 |
| [GHSA-mxg3-432p-mr72](https://github.com/advisories/GHSA-mxg3-432p-mr72) | HIGH | goshs: SSH host key verification disabled, allowing transparent MITM of every tunnelled HTTP request | introduced 0, fixed 2.0.7 | 2.0.7 | 2026-05-15 |
