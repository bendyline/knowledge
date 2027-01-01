---
id: "ghsa-package-go-github.com-klever-io-klever-go"
title: "github.com/klever-io/klever-go"
aliases:
  - "Go/github.com/klever-io/klever-go"
  - "github.com/klever-io/klever-go (Go)"
  - "pkg:golang/github.com/klever-io/klever-go"
  - "klever-go"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/klever-io/klever-go"
  advisories: 19
  high: 15
  critical: 2
  moderate: 2
  latest: "2026-11-23"
---

# github.com/klever-io/klever-go

Security advisories reviewed by GitHub for the Go package github.com/klever-io/klever-go: 19 advisories (2 critical, 15 high, 2 moderate), most recently published 2026-11-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fklever-io%2Fklever-go>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f9h7-4mmq-vgcq](../../2026/11/GHSA-f9h7-4mmq-vgcq.md) (CVE-2026-58262) | HIGH | Klever Go counts bitmap padding bits toward BLS quorum, allowing blocks with insufficient signatures | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-11-23 |
| [GHSA-9wh6-9hq7-9688](https://github.com/advisories/GHSA-9wh6-9hq7-9688) (CVE-2026-82407) | HIGH | Klever-Go: Validator registration accepts an unvalidated BLS public key → consensus liveness DoS | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-7c7c-373r-gfjj](https://github.com/advisories/GHSA-7c7c-373r-gfjj) (CVE-2026-82409) | HIGH | Klever-Go: Elasticsearch bulk / painless injection via on-chain account name -\> explorer/indexer data forgery | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-26r5-4mm2-px5c](https://github.com/advisories/GHSA-26r5-4mm2-px5c) (CVE-2026-82406) | HIGH | Klever-Go: Zombie-order theft: \`Buy\` missing \`IsClaimed\` guard in native marketplace | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-97cv-x867-6xhm](https://github.com/advisories/GHSA-97cv-x867-6xhm) (CVE-2026-82405) | HIGH | Klever-Go Account takeover: \`kleverUpdateAccountPermission\` authorizes on attacker-controlled \`RecipientAddr\` instead of the authenticated caller | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-4fwh-wrm6-97xm](https://github.com/advisories/GHSA-4fwh-wrm6-97xm) (CVE-2026-86065) | HIGH | Klever-Go: Unauthenticated WebSocket /subscribe: no read-size limit, no connection cap, permissive origin -\> remote node memory/goroutine exhaustion (DoS) | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-9v8p-frvj-2pcm](https://github.com/advisories/GHSA-9v8p-frvj-2pcm) (CVE-2026-86064) | HIGH | Klever-Go: /log controls global node logging | introduced 0, fixed 1.7.20 | 1.7.20 | 2026-09-23 |
| [GHSA-mrpp-v6pg-p54x](https://github.com/advisories/GHSA-mrpp-v6pg-p54x) (CVE-2026-55764) | HIGH | klever-go: SFT add-quantity \`int64\` overflow bypasses a finite per-nonce MaxSupply | introduced 0, fixed 1.7.19 | 1.7.19 | 2026-08-28 |
| [GHSA-v358-wf77-39xv](https://github.com/advisories/GHSA-v358-wf77-39xv) (CVE-2026-55763) | HIGH | klever-go: Percentage-transfer royalty skips the source debit at exactly-100% splits | introduced 0, fixed 1.7.19-rc4 | 1.7.19-rc4 | 2026-08-28 |
| [GHSA-cgc5-v3f2-8m2v](https://github.com/advisories/GHSA-cgc5-v3f2-8m2v) (CVE-2026-54755) | CRITICAL | Klever: Integer overflow in split-royalty validation enables unbounded minting of KLV (native token) | introduced 0, fixed 1.7.19 | 1.7.19 | 2026-08-28 |
| [GHSA-p7gw-2pcp-5pf8](https://github.com/advisories/GHSA-p7gw-2pcp-5pf8) (CVE-2026-54754) | CRITICAL | Klever: Marketplace settlement mints KLV when referral % + royalty % exceed the bid (negative seller share silently skipped) | introduced 0, fixed 1.7.19 | 1.7.19 | 2026-08-28 |
| [GHSA-rm5c-5x2p-48wr](https://github.com/advisories/GHSA-rm5c-5x2p-48wr) (CVE-2026-52878) | HIGH | Klever-Go KVM: Unauthenticated remote node crash (nil-pointer DoS) in klever-go P2P transaction interceptor (txVersionChecker nil RawData) - potential chain halt | introduced 1.7.14, fixed 1.7.18 | 1.7.18 | 2026-06-05 |
| [GHSA-w4c6-7r69-w7j9](https://github.com/advisories/GHSA-w4c6-7r69-w7j9) (CVE-2026-52880) | HIGH | klever-go: REST API slow-header connection exhaustion via Gin Engine.Run | introduced 1.7.14, fixed 1.7.18 | 1.7.18 | 2026-06-05 |
| [GHSA-hf2g-6j7h-98wg](https://github.com/advisories/GHSA-hf2g-6j7h-98wg) (CVE-2026-52879) | HIGH | klever-go: Unbounded goroutine spawn on direct-message ingress enables peer-driven DoS | introduced 1.7.14, fixed 1.7.18 | 1.7.18 | 2026-06-05 |
| [GHSA-fw38-pc54-jvx9](https://github.com/advisories/GHSA-fw38-pc54-jvx9) (CVE-2026-49343) | MODERATE | Klever-Go KVM: Throttler slot leak in trie account-data sync causes epoch bootstrap / state sync DoS | introduced 0, fixed 1.7.18 | 1.7.18 | 2026-06-05 |
| [GHSA-w342-mj6g-v9c4](https://github.com/advisories/GHSA-w342-mj6g-v9c4) (CVE-2026-47249) | HIGH | Klever-Go KVM: Hash-array amplification in P2P resolver request handling | introduced 0, fixed 1.7.18 | 1.7.18 | 2026-06-05 |
| [GHSA-74m6-4hjp-7226](https://github.com/advisories/GHSA-74m6-4hjp-7226) | HIGH | Klever-Go P2P MultiDataInterceptor leaks global throttler slots on malformed compressed batches (DoS) | introduced 0, fixed 1.7.17 | 1.7.17 | 2026-06-04 |
| [GHSA-jc6w-wmfc-fh33](https://github.com/advisories/GHSA-jc6w-wmfc-fh33) (CVE-2026-46403) | MODERATE | Klever-Go KVM read-only execution can commit contract delete and upgrade side effects | introduced 0, fixed 1.7.17 | 1.7.17 | 2026-05-21 |
| [GHSA-87m7-qffr-542v](https://github.com/advisories/GHSA-87m7-qffr-542v) (CVE-2026-44697) | HIGH | Klever-Go MultiDataInterceptor has remote OOM via crafted compressed P2P payload | introduced 0, last_affected 1.7.16 |  | 2026-05-13 |
