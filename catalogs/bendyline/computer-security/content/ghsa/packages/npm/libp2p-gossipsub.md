---
id: "ghsa-package-npm-libp2p-gossipsub"
title: "@libp2p/gossipsub"
aliases:
  - "npm/@libp2p/gossipsub"
  - "@libp2p/gossipsub (npm)"
  - "pkg:npm/@libp2p/gossipsub"
ghsaPackage:
  ecosystem: "npm"
  name: "@libp2p/gossipsub"
  advisories: 4
  high: 4
  latest: "2026-11-17"
---

# @libp2p/gossipsub

Security advisories reviewed by GitHub for the npm package @libp2p/gossipsub: 4 advisories (4 high), most recently published 2026-11-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40libp2p%2Fgossipsub>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x2vm-cf3p-m2w8](../../2026/11/GHSA-x2vm-cf3p-m2w8.md) (CVE-2026-119793) | HIGH | libp2p: gossipsub creates a permanent topics-map entry per distinct subscription with no cap in the default config | introduced 0, fixed 17.0.0 | 17.0.0 | 2026-11-17 |
| [GHSA-c3gv-825q-fvmp](https://github.com/advisories/GHSA-c3gv-825q-fvmp) (CVE-2026-86038) | HIGH | libp2p: Gossipsub StrictSign accepts attacker-signed messages as a victim RSA peer ID | introduced 15.0.0, fixed 16.0.5 | 16.0.5 | 2026-09-17 |
| [GHSA-cwc9-cp4j-mcvv](https://github.com/advisories/GHSA-cwc9-cp4j-mcvv) (CVE-2026-49866) | HIGH | libp2p: CPU DoS via oversized IHAVE and IWANT control message arrays | introduced 0, fixed 16.0.0 | 16.0.0 | 2026-07-10 |
| [GHSA-4f8r-922h-2vgv](https://github.com/advisories/GHSA-4f8r-922h-2vgv) (CVE-2026-46679) | HIGH | js-libp2p: Memory DoS via subscription flood of unique topics | introduced 0, fixed 15.0.23 | 15.0.23 | 2026-05-21 |
