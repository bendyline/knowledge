---
id: "ghsa-package-go-github.com-free5gc-nef"
title: "github.com/free5gc/nef"
aliases:
  - "Go/github.com/free5gc/nef"
  - "github.com/free5gc/nef (Go)"
  - "pkg:golang/github.com/free5gc/nef"
  - "nef"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/free5gc/nef"
  advisories: 7
  critical: 4
  high: 3
  latest: "2026-05-08"
---

# github.com/free5gc/nef

Security advisories reviewed by GitHub for the Go package github.com/free5gc/nef: 7 advisories (4 critical, 3 high), most recently published 2026-05-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffree5gc%2Fnef>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rwww-x45w-p52w](https://github.com/advisories/GHSA-rwww-x45w-p52w) (CVE-2026-44330) | CRITICAL | free5GC's NEF nnef-pfdmanagement API is unauthenticated; forged bearer tokens can read PFD data and create/delete PFD subscriptions | introduced 0, last_affected 1.2.3 |  | 2026-05-08 |
| [GHSA-cmpj-2x3g-m7g3](https://github.com/advisories/GHSA-cmpj-2x3g-m7g3) (CVE-2026-44327) | CRITICAL | free5GC's NEF nnef-oam route group is unauthenticated; no-token requests reach the OAM handler | introduced 0, last_affected 1.2.3 |  | 2026-05-08 |
| [GHSA-3p28-73q7-45xp](https://github.com/advisories/GHSA-3p28-73q7-45xp) (CVE-2026-44326) | CRITICAL | free5GC's NEF 3gpp-traffic-influence API is unauthenticated; missing or forged bearer tokens can create, read, patch, and delete subscriptions | introduced 0, last_affected 1.2.3 |  | 2026-05-08 |
| [GHSA-j59f-x285-69jx](https://github.com/advisories/GHSA-j59f-x285-69jx) (CVE-2026-44322) | HIGH | free5GC's NEF 3gpp-pfd-management PATCH applications/\{appId\} panics on UDR access failure due to nil ProblemDetails dereference | introduced 0, fixed 1.2.3 | 1.2.3 | 2026-05-08 |
| [GHSA-wqfh-gq79-j8mf](https://github.com/advisories/GHSA-wqfh-gq79-j8mf) (CVE-2026-44320) | HIGH | free5GC's NEF nnef-callback route group is unauthenticated; forged callback requests are accepted into the processing path | introduced 0, last_affected 1.2.3 |  | 2026-05-08 |
| [GHSA-rxrq-fv76-26pr](https://github.com/advisories/GHSA-rxrq-fv76-26pr) (CVE-2026-44319) | HIGH | free5GC's NEF crashes via logger.Fatal on PFD notification delivery failure (attacker-controlled notifyUri) | introduced 0, fixed 1.2.3 | 1.2.3 | 2026-05-08 |
| [GHSA-5f62-53r8-qrqf](https://github.com/advisories/GHSA-5f62-53r8-qrqf) (CVE-2026-44315) | CRITICAL | free5GC's NEF 3gpp-pfd-management API is unauthenticated; forged bearer tokens can create, read, and delete PFD transactions | introduced 0, last_affected 1.2.3 |  | 2026-05-08 |
