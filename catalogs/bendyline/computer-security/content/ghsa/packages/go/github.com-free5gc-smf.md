---
id: "ghsa-package-go-github.com-free5gc-smf"
title: "github.com/free5gc/smf"
aliases:
  - "Go/github.com/free5gc/smf"
  - "github.com/free5gc/smf (Go)"
  - "pkg:golang/github.com/free5gc/smf"
  - "smf"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/free5gc/smf"
  advisories: 3
  critical: 1
  high: 2
  latest: "2026-05-08"
---

# github.com/free5gc/smf

Security advisories reviewed by GitHub for the Go package github.com/free5gc/smf: 3 advisories (1 critical, 2 high), most recently published 2026-05-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffree5gc%2Fsmf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3258-qmv8-frp3](https://github.com/advisories/GHSA-3258-qmv8-frp3) (CVE-2026-44329) | CRITICAL | free5GC's SMF UPI management interface lacks auth middleware; unauthenticated topology read/write requests reach handlers | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-08 |
| [GHSA-p9mg-74mg-cwwr](https://github.com/advisories/GHSA-p9mg-74mg-cwwr) (CVE-2026-44328) | HIGH | free5GC's SMF UPI DELETE /upi/v1/upNodesLinks/\{ref\} panics on AN-node deletion via nil UPF dereference; unauthenticated, state-mutating | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-08 |
| [GHSA-44qj-cghf-9p97](https://github.com/advisories/GHSA-44qj-cghf-9p97) (CVE-2026-44321) | HIGH | free5GC's SMF UPI POST /upi/v1/upNodesLinks exits the SMF process on overlapping UE pools (unauthenticated, reachable Fatalf) | introduced 0, last_affected 1.4.3 |  | 2026-05-08 |
