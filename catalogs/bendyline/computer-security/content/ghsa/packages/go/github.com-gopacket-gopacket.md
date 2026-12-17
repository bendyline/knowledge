---
id: "ghsa-package-go-github.com-gopacket-gopacket"
title: "github.com/gopacket/gopacket"
aliases:
  - "Go/github.com/gopacket/gopacket"
  - "github.com/gopacket/gopacket (Go)"
  - "pkg:golang/github.com/gopacket/gopacket"
  - "gopacket"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gopacket/gopacket"
  advisories: 3
  moderate: 3
  latest: "2026-11-10"
---

# github.com/gopacket/gopacket

Security advisories reviewed by GitHub for the Go package github.com/gopacket/gopacket: 3 advisories (3 moderate), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgopacket%2Fgopacket>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-358w-w75h-x6rx](https://github.com/advisories/GHSA-358w-w75h-x6rx) (CVE-2026-119299) | MODERATE | gopacket: SCTP chunk sub-decoder out-of-bounds panics on crafted segments | introduced 0, fixed 1.7.2 | 1.7.2 | 2026-11-10 |
| [GHSA-g6v3-7xmc-w563](https://github.com/advisories/GHSA-g6v3-7xmc-w563) (CVE-2026-54332) | MODERATE | GoPacket's sFlow ExtendedGatewayFlow decoder: unbounded attacker-controlled allocation (104-byte UDP datagram -\> up to 16 GiB make) -\> unauthenticated remote DoS | introduced 0, fixed 1.6.1 | 1.6.1 | 2026-07-28 |
| [GHSA-6r28-9ppf-4hj5](https://github.com/advisories/GHSA-6r28-9ppf-4hj5) (CVE-2026-54345) | MODERATE | GoPacket's Diameter AVP decoder: uint32 underflow on vendor header size leads to unbounded \~4 GiB allocation (unauthenticated remote DoS) | introduced 0, fixed 1.6.1 | 1.6.1 | 2026-07-28 |
