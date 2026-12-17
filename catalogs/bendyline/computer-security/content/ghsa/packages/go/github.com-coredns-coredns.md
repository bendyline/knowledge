---
id: "ghsa-package-go-github.com-coredns-coredns"
title: "github.com/coredns/coredns"
aliases:
  - "Go/github.com/coredns/coredns"
  - "github.com/coredns/coredns (Go)"
  - "pkg:golang/github.com/coredns/coredns"
  - "coredns"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/coredns/coredns"
  advisories: 19
  low: 1
  high: 12
  moderate: 6
  latest: "2026-10-16"
---

# github.com/coredns/coredns

Security advisories reviewed by GitHub for the Go package github.com/coredns/coredns: 19 advisories (12 high, 6 moderate, 1 low), most recently published 2026-10-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcoredns%2Fcoredns>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-74w3-63xv-x9mv](https://github.com/advisories/GHSA-74w3-63xv-x9mv) (CVE-2026-62994) | LOW | CoreDNS \`k8s_external\` headless AXFR can emit an empty transfer batch that panics the \`transfer\` plugin | introduced 1.9.4, fixed 1.14.5 | 1.14.5 | 2026-10-16 |
| [GHSA-9gm5-9rfh-m6vx](https://github.com/advisories/GHSA-9gm5-9rfh-m6vx) (CVE-2026-86003) | HIGH | CoreDNS DoH/DoQ/gRPC bypass UPDATE rejection enforced on UDP/TCP | introduced 0, fixed 1.14.7 | 1.14.7 | 2026-09-17 |
| [GHSA-mrg3-qvqr-jw29](https://github.com/advisories/GHSA-mrg3-qvqr-jw29) (CVE-2026-82399) | HIGH | CoreDNS: Unauthenticated memory exhaustion in custom transports | introduced 0, fixed 1.14.7 | 1.14.7 | 2026-09-17 |
| [GHSA-vp29-5652-4fw9](https://github.com/advisories/GHSA-vp29-5652-4fw9) (CVE-2026-35579) | HIGH | CoreDNS has TSIG authentication bypass on gRPC and QUIC transports | introduced 0, fixed 1.14.3 | 1.14.3 | 2026-04-28 |
| [GHSA-qhmp-q7xh-99rh](https://github.com/advisories/GHSA-qhmp-q7xh-99rh) (CVE-2026-33190) | HIGH | CoreDNS has TSIG authentication bypass on DoT, DoH, DoH3, DoQ, and gRPC | introduced 0, fixed 1.14.3 | 1.14.3 | 2026-04-28 |
| [GHSA-h8mm-c463-wjq3](https://github.com/advisories/GHSA-h8mm-c463-wjq3) (CVE-2026-33489) | HIGH | CoreDNS' transfer stanza selection uses lexicographic compare (subzone ACL bypass) | introduced 0, fixed 1.14.3 | 1.14.3 | 2026-04-28 |
| [GHSA-63cw-r7xf-jmwr](https://github.com/advisories/GHSA-63cw-r7xf-jmwr) (CVE-2026-32936) | HIGH | CoreDNS DoH GET oversized dns= query parameter causes pre-validation CPU and memory amplification | introduced 0, fixed 1.14.3 | 1.14.3 | 2026-04-28 |
| [GHSA-2wpx-qpw2-g5h5](https://github.com/advisories/GHSA-2wpx-qpw2-g5h5) (CVE-2026-32934) | HIGH | CoreDNS' DoQ worker pool does not bound stream backlog | introduced 0, fixed 1.14.3 | 1.14.3 | 2026-04-28 |
| [GHSA-h75p-j8xm-m278](https://github.com/advisories/GHSA-h75p-j8xm-m278) (CVE-2026-26018) | HIGH | CoreDNS Loop Detection Denial of Service Vulnerability | introduced 0, fixed 1.14.2 | 1.14.2 | 2026-03-06 |
| [GHSA-c9v3-4pv7-87pr](https://github.com/advisories/GHSA-c9v3-4pv7-87pr) (CVE-2026-26017) | HIGH | CoreDNS ACL Bypass | introduced 0, fixed 1.14.2 | 1.14.2 | 2026-03-06 |
| [GHSA-527x-5wrf-22m2](https://github.com/advisories/GHSA-527x-5wrf-22m2) (CVE-2025-68151) | MODERATE | CoreDNS gRPC/HTTPS/HTTP3 servers lack resource limits, enabling DoS via unbounded connections and oversized messages | introduced 0, fixed 1.14.0 | 1.14.0 | 2026-01-08 |
| [GHSA-93mf-426m-g6x9](https://github.com/advisories/GHSA-93mf-426m-g6x9) (CVE-2025-58063) | HIGH | CoreDNS: DNS Cache Pinning via etcd Lease ID Confusion | introduced 1.2.0, fixed 1.12.4 | 1.12.4 | 2025-09-09 |
| [GHSA-cvx7-x8pj-x2gw](https://github.com/advisories/GHSA-cvx7-x8pj-x2gw) (CVE-2025-47950) | HIGH | CoreDNS Vulnerable to DoQ Memory Exhaustion via Stream Amplification | introduced 0, fixed 1.12.2 | 1.12.2 | 2025-06-06 |
| [GHSA-h92q-fgpp-qhrq](https://github.com/advisories/GHSA-h92q-fgpp-qhrq) (CVE-2023-30464) | MODERATE | CoreDNS Cache Poisoning via a birthday attack | introduced 0, last_affected 1.10.1 |  | 2024-09-18 |
| [GHSA-hfmw-7g3m-gj6q](https://github.com/advisories/GHSA-hfmw-7g3m-gj6q) (CVE-2023-28452) | HIGH | CoreDNS vulnerable to TuDoor Attacks | introduced 0, fixed 1.11.0 | 1.11.0 | 2024-09-18 |
| [GHSA-m9w6-wp3h-vq8g](https://github.com/advisories/GHSA-m9w6-wp3h-vq8g) (CVE-2024-0874) | MODERATE | CoreDNS may return invalid cache entries | introduced 0, fixed 1.11.2 | 1.11.2 | 2024-04-25 |
| [GHSA-ch7v-37xg-75ph](https://github.com/advisories/GHSA-ch7v-37xg-75ph) (CVE-2022-2835) | MODERATE | coreDNS vulnerable to Improper Restriction of Communication Channel to Intended Endpoints | introduced 0, last_affected 1.9.3 |  | 2023-03-03 |
| [GHSA-h828-v5pv-33qx](https://github.com/advisories/GHSA-h828-v5pv-33qx) (CVE-2022-2837) | MODERATE | coreDNS vulnerable to Improper Restriction of Communication Channel to Intended Endpoints | introduced 0, last_affected 1.9.3 |  | 2023-03-03 |
| [GHSA-gv9j-4w24-q7vx](https://github.com/advisories/GHSA-gv9j-4w24-q7vx) | MODERATE | Improper random number generation in github.com/coredns/coredns | introduced 0, fixed 1.6.6 | 1.6.6 | 2022-03-01 |
