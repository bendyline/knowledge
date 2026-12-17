---
id: "ghsa-package-go-github.com-ellanetworks-core"
title: "github.com/ellanetworks/core"
aliases:
  - "Go/github.com/ellanetworks/core"
  - "github.com/ellanetworks/core (Go)"
  - "pkg:golang/github.com/ellanetworks/core"
  - "core"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/ellanetworks/core"
  advisories: 14
  low: 2
  moderate: 8
  high: 4
  latest: "2026-05-11"
---

# github.com/ellanetworks/core

Security advisories reviewed by GitHub for the Go package github.com/ellanetworks/core: 14 advisories (4 high, 8 moderate, 2 low), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fellanetworks%2Fcore>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mc29-hmx6-856q](https://github.com/advisories/GHSA-mc29-hmx6-856q) (CVE-2026-44474) | LOW | Ella Core has handover failures during concurrent Security Mode Command | introduced 0, fixed 1.10.0 | 1.10.0 | 2026-05-11 |
| [GHSA-pwfh-mqp3-pqwj](https://github.com/advisories/GHSA-pwfh-mqp3-pqwj) (CVE-2026-44475) | MODERATE | Ella Core has a UE Security Capability bypass on NGAP PathSwitchRequest | introduced 0, fixed 1.10.0 | 1.10.0 | 2026-05-11 |
| [GHSA-qfxw-v8qx-vj3v](https://github.com/advisories/GHSA-qfxw-v8qx-vj3v) (CVE-2026-44473) | HIGH | Ella Core Vulnerable to UE Downlink Redirection via Forged PDUSessionResourceSetupResponse | introduced 0, fixed 1.10.0 | 1.10.0 | 2026-05-11 |
| [GHSA-xw45-cc32-442f](https://github.com/advisories/GHSA-xw45-cc32-442f) (CVE-2026-34762) | LOW | Ella Core Has Audit Log Falsification via Path/Body IMSI Mismatch in UpdateSubscriber | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-04-01 |
| [GHSA-6gm8-3g4h-w82m](https://github.com/advisories/GHSA-6gm8-3g4h-w82m) (CVE-2026-34761) | MODERATE | Ella Core Panics Upon NGAP handover failure | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-04-01 |
| [GHSA-55q8-2gwx-29pc](https://github.com/advisories/GHSA-55q8-2gwx-29pc) (CVE-2026-33907) | MODERATE | Ella Core Panics during NAS Authentication Response/Failure with missing IEs | introduced 0, fixed 1.7.0 | 1.7.0 | 2026-03-26 |
| [GHSA-87j9-m7x6-hvw2](https://github.com/advisories/GHSA-87j9-m7x6-hvw2) (CVE-2026-33906) | HIGH | Ella Core has Privilege Escalation via Database Restore by NetworkManager role | introduced 0, fixed 1.7.0 | 1.7.0 | 2026-03-26 |
| [GHSA-9h59-p45g-445h](https://github.com/advisories/GHSA-9h59-p45g-445h) (CVE-2026-33904) | MODERATE | Ella Core has a Denial of Service via SCTP connection cleanup deadlock | introduced 0, fixed 1.7.0 | 1.7.0 | 2026-03-26 |
| [GHSA-f2f3-9cx3-wcmf](https://github.com/advisories/GHSA-f2f3-9cx3-wcmf) (CVE-2026-33903) | MODERATE | Ella Core panics when processing a crafted NGAP LocationReport message | introduced 0, fixed 1.7.0 | 1.7.0 | 2026-03-26 |
| [GHSA-3366-gw57-fcm5](https://github.com/advisories/GHSA-3366-gw57-fcm5) (CVE-2026-33283) | MODERATE | Ella Core panics on malformed ULNASTransport Message without a Request Type | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-03-19 |
| [GHSA-826q-wrq4-p23x](https://github.com/advisories/GHSA-826q-wrq4-p23x) (CVE-2026-33282) | HIGH | Ella Core panics on malformed NGAP Location Report | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-03-19 |
| [GHSA-q669-4gmv-g8mf](https://github.com/advisories/GHSA-q669-4gmv-g8mf) (CVE-2026-33281) | MODERATE | Ella Core panics on invalid PDU Session IDs in NGAP messages | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-03-19 |
| [GHSA-j478-p7vq-3347](https://github.com/advisories/GHSA-j478-p7vq-3347) (CVE-2026-32320) | MODERATE | Ella Core: AMF DoS via malformed PathSwitchRequest with empty NR security capability bitstrings | introduced 0, fixed 1.5.1 | 1.5.1 | 2026-03-12 |
| [GHSA-m9pm-w3gv-c68f](https://github.com/advisories/GHSA-m9pm-w3gv-c68f) (CVE-2026-32319) | HIGH | Ella Core vulnerable to Unauthenticated AMF DoS via malformed InitialUEMessage with undersized integrity-protected NAS payload | introduced 0, fixed 1.5.1 | 1.5.1 | 2026-03-12 |
