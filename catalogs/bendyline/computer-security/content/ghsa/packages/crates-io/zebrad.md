---
id: "ghsa-package-crates-io-zebrad"
title: "zebrad"
aliases:
  - "crates.io/zebrad"
  - "zebrad (crates.io)"
  - "pkg:cargo/zebrad"
ghsaPackage:
  ecosystem: "crates.io"
  name: "zebrad"
  advisories: 27
  critical: 9
  high: 5
  moderate: 11
  low: 2
  latest: "2026-07-06"
---

# zebrad

Security advisories reviewed by GitHub for the crates.io package zebrad: 27 advisories (9 critical, 5 high, 11 moderate, 2 low), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=zebrad>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ww9q-8r59-xv46](https://github.com/advisories/GHSA-ww9q-8r59-xv46) (CVE-2026-54496) | CRITICAL | Zebra: Missing copy constraint in halo2_gadgets variable-base scalar multiplication allows under-constrained base, breaking Orchard Action circuit soundness | introduced 0, fixed 5.0.0 | 5.0.0 | 2026-07-06 |
| [GHSA-63wg-wjjj-7cp8](https://github.com/advisories/GHSA-63wg-wjjj-7cp8) (CVE-2026-52829) | HIGH | Zebra Address Book Aborted by IPv4-Mapped Mempool Misbehavior Update | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-65jj-fmw8-468q](https://github.com/advisories/GHSA-65jj-fmw8-468q) (CVE-2026-52734) | MODERATE | zebrad has unbounded memory leak in mempool download pipeline via timeout path cancel_handles retention | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-2gf8-q9rr-jq3h](https://github.com/advisories/GHSA-2gf8-q9rr-jq3h) (CVE-2026-52733) | MODERATE | zebrad has persistent on-disk corruption of Sapling/Orchard subtree roots after chain fork via pop_tip | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-hhm7-qrv5-h4r6](https://github.com/advisories/GHSA-hhm7-qrv5-h4r6) (CVE-2026-52739) | MODERATE | Zebra: Repeated Non-Finalized Shielded Transaction Aborts Zebra Before Duplicate-Nullifier Rejection | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-w834-cf6p-9m9w](https://github.com/advisories/GHSA-w834-cf6p-9m9w) (CVE-2026-52738) | MODERATE | Zebra: Finalized address balance credit-first overflow on consensus-valid blocks | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-gvjc-3w7c-92jx](https://github.com/advisories/GHSA-gvjc-3w7c-92jx) (CVE-2026-52737) | MODERATE | Zebra has sync restart poisoning from single unauthenticated peer via above-lookahead block | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-gf9r-m956-97qx](https://github.com/advisories/GHSA-gf9r-m956-97qx) (CVE-2026-52735) | CRITICAL | zebrad has consensus divergence via P2SH sigop undercount in pure-Rust disabled-opcode parser | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-4m69-67m6-prqp](https://github.com/advisories/GHSA-4m69-67m6-prqp) (CVE-2026-52736) | HIGH | Zebra has block suppression via NU5 same-header body poisoning of sent-hash cache | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-h72h-ppcx-998p](https://github.com/advisories/GHSA-h72h-ppcx-998p) | LOW | Zebra has pre-handshake buffer capacity reservation based on attacker-claimed body length | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-4fc2-h7jh-287c](https://github.com/advisories/GHSA-4fc2-h7jh-287c) (CVE-2026-52732) | MODERATE | zebrad has mempool transaction admission denial via single-peer inbound queue saturation | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-c8w6-x74f-vmg3](https://github.com/advisories/GHSA-c8w6-x74f-vmg3) | MODERATE | zebrad vulnerable to full node denial of service via crafted Sapling receiver in z_listunifiedreceivers | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-443g-gwgp-49x4](https://github.com/advisories/GHSA-443g-gwgp-49x4) | LOW | zebrad vulnerable to getblocks/getheaders locator CPU amplification via uncapped vector length | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-qv2r-v3mx-f4pf](https://github.com/advisories/GHSA-qv2r-v3mx-f4pf) (CVE-2026-52731) | MODERATE | zebrad has full node denial of service via non-ASCII LongPollId in getblocktemplate | introduced 0, fixed 4.5.0 | 4.5.0 | 2026-07-02 |
| [GHSA-h9hm-m2xj-4rq9](https://github.com/advisories/GHSA-h9hm-m2xj-4rq9) (CVE-2026-44499) | HIGH | Zebra has Permanent Block Discovery Halt via Gossip Queue Saturation and Syncer Poisoning | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-08 |
| [GHSA-pvmv-cwg8-v6c8](https://github.com/advisories/GHSA-pvmv-cwg8-v6c8) | CRITICAL | Zebra v4.4.0 still accepts V5 SIGHASH_SINGLE without a corresponding output | introduced 0, fixed 4.4.1 | 4.4.1 | 2026-05-08 |
| [GHSA-cwfq-rfcr-8hmp](https://github.com/advisories/GHSA-cwfq-rfcr-8hmp) | CRITICAL | Zebra's Transparent SIGHASH_SINGLE Handling Diverges from zcashd for Corresponding Outputs | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-07 |
| [GHSA-gq4h-3grw-2rhv](https://github.com/advisories/GHSA-gq4h-3grw-2rhv) (CVE-2026-44497) | CRITICAL | Zebra has Consensus Divergence in Transparent Sighash Hash-Type Handling due to Stale Buffer | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-07 |
| [GHSA-438q-jx8f-cccv](https://github.com/advisories/GHSA-438q-jx8f-cccv) (CVE-2026-44500) | MODERATE | Zebra Vulnerable to Allocation Amplification in Inbound Network Deserializers | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-07 |
| [GHSA-jv4h-j224-23cc](https://github.com/advisories/GHSA-jv4h-j224-23cc) (CVE-2026-44498) | CRITICAL | Zebra's Block Validator Undercounts Coinbase and P2SH Sigops | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-07 |
| [GHSA-8m29-fpq5-89jj](https://github.com/advisories/GHSA-8m29-fpq5-89jj) (CVE-2026-41583) | CRITICAL | Zebra Vulnerable to Consensus Divergence in Transparent Sighash Hash-Type Handling | introduced 0, fixed 4.3.1 | 4.3.1 | 2026-04-18 |
| [GHSA-29x4-r6jv-ff4w](https://github.com/advisories/GHSA-29x4-r6jv-ff4w) (CVE-2026-41585) | MODERATE | Zebra Vulnerable to Denial of Service via Interrupted JSON-RPC Requests from Authenticated Clients | introduced 2.2.0, fixed 4.3.1 | 4.3.1 | 2026-04-18 |
| [GHSA-452v-w3gx-72wg](https://github.com/advisories/GHSA-452v-w3gx-72wg) (CVE-2026-41584) | CRITICAL | Zebra has rk Identity Point Panic in Transaction Verification | introduced 0, fixed 4.3.1 | 4.3.1 | 2026-04-18 |
| [GHSA-xr93-pcq3-pxf8](https://github.com/advisories/GHSA-xr93-pcq3-pxf8) (CVE-2026-40881) | MODERATE | Zebra: addr/addrv2 Deserialization Resource Exhaustion | introduced 0, fixed 4.3.1 | 4.3.1 | 2026-04-18 |
| [GHSA-xvj8-ph7x-65gf](https://github.com/advisories/GHSA-xvj8-ph7x-65gf) (CVE-2026-40880) | HIGH | Zebra: Cached Mempool Verification Bypasses Consensus Rules for Ahead-of-Tip Blocks | introduced 0, fixed 4.3.1 | 4.3.1 | 2026-04-18 |
| [GHSA-3vmh-33xr-9cqh](https://github.com/advisories/GHSA-3vmh-33xr-9cqh) (CVE-2026-34377) | HIGH | Zebra has a Consensus Failure due to Improper Verification of V5 Transactions | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-03-30 |
| [GHSA-qp6f-w4r3-h8wg](https://github.com/advisories/GHSA-qp6f-w4r3-h8wg) (CVE-2026-34202) | CRITICAL | Zebra node crash — V5 transaction hash panic (P2P reachable) | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-03-27 |
