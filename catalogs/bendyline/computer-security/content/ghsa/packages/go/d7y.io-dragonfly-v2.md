---
id: "ghsa-package-go-d7y.io-dragonfly-v2"
title: "d7y.io/dragonfly/v2"
aliases:
  - "Go/d7y.io/dragonfly/v2"
  - "d7y.io/dragonfly/v2 (Go)"
  - "pkg:golang/d7y.io/dragonfly/v2"
  - "dragonfly"
ghsaPackage:
  ecosystem: "Go"
  name: "d7y.io/dragonfly/v2"
  advisories: 16
  moderate: 8
  low: 2
  high: 4
  critical: 2
  latest: "2026-07-06"
---

# d7y.io/dragonfly/v2

Security advisories reviewed by GitHub for the Go package d7y.io/dragonfly/v2: 16 advisories (2 critical, 4 high, 8 moderate, 2 low), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=d7y.io%2Fdragonfly%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-chwm-m7g7-685g](https://github.com/advisories/GHSA-chwm-m7g7-685g) (CVE-2026-54637) | MODERATE | Dragonfly scheduler v1 and v2 gRPC unauthenticated SSRF via attacker-controlled PeerHost in DownloadTinyFile | introduced 0, fixed 2.4.4-rc.3 | 2.4.4-rc.3 | 2026-07-06 |
| [GHSA-4q9j-6299-gxmr](https://github.com/advisories/GHSA-4q9j-6299-gxmr) (CVE-2026-49254) | LOW | Dragonfly Manager OAuth provider client_secret disclosure via unauthenticated GET /api/v1/oauth | introduced 0, fixed 2.4.4 | 2.4.4 | 2026-07-02 |
| [GHSA-j8hf-cp34-g4j7](https://github.com/advisories/GHSA-j8hf-cp34-g4j7) (CVE-2026-24124) | HIGH | Dragonfly Manager Job API Unauthenticated Access | introduced 0, fixed 2.4.1 | 2.4.1 | 2026-01-22 |
| [GHSA-mcvp-rpgg-9273](https://github.com/advisories/GHSA-mcvp-rpgg-9273) (CVE-2025-59410) | MODERATE | DragonFly's tiny file download uses hard coded HTTP protocol | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-hx2h-vjw2-8r54](https://github.com/advisories/GHSA-hx2h-vjw2-8r54) (CVE-2025-59354) | MODERATE | DragonFly has weak integrity checks for downloaded files | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-255v-qv84-29p5](https://github.com/advisories/GHSA-255v-qv84-29p5) (CVE-2025-59353) | HIGH | DragonFly's manager generates mTLS certificates for arbitrary IP addresses | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-79hx-3fp8-hj66](https://github.com/advisories/GHSA-79hx-3fp8-hj66) (CVE-2025-59352) | MODERATE | DragonFly vulnerable to arbitrary file read and write on a peer machine | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-4mhv-8rh3-4ghw](https://github.com/advisories/GHSA-4mhv-8rh3-4ghw) (CVE-2025-59351) | MODERATE | DragonFly vulnerable to panics due to nil pointer dereference when using variables created alongside an error | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-c2fc-9q9c-5486](https://github.com/advisories/GHSA-c2fc-9q9c-5486) (CVE-2025-59350) | MODERATE | Dragonfly vulnerable to timing attacks against Proxy’s basic authentication | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-8425-8r2f-mrv6](https://github.com/advisories/GHSA-8425-8r2f-mrv6) (CVE-2025-59349) | LOW | Dragonfly's directories created via os.MkdirAll are not checked for permissions | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-2qgr-gfvj-qpcr](https://github.com/advisories/GHSA-2qgr-gfvj-qpcr) (CVE-2025-59348) | MODERATE | Dragonfly incorrectly handles a task structure’s usedTrac field | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-98x5-jw98-6c97](https://github.com/advisories/GHSA-98x5-jw98-6c97) (CVE-2025-59347) | MODERATE | Dragonfly's manager makes requests to external endpoints with disabled TLS authentication | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-g2rq-jv54-wcpr](https://github.com/advisories/GHSA-g2rq-jv54-wcpr) (CVE-2025-59346) | HIGH | Dragonfly vulnerable to server-side request forgery | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-89vc-vf32-ch59](https://github.com/advisories/GHSA-89vc-vf32-ch59) (CVE-2025-59345) | HIGH | Dragonfly doesn't have authentication enabled for some Manager’s endpoints | introduced 0, fixed 2.1.0 | 2.1.0 | 2025-09-17 |
| [GHSA-hpc8-7wpm-889w](https://github.com/advisories/GHSA-hpc8-7wpm-889w) (CVE-2023-27584) | CRITICAL | Dragonfly2 has hard coded cyptographic key | introduced 2.1.0-alpha.0, fixed 2.1.0-beta.1 | 2.1.0-beta.1 | 2024-09-19 |
| [GHSA-hpc8-7wpm-889w](https://github.com/advisories/GHSA-hpc8-7wpm-889w) (CVE-2023-27584) | CRITICAL | Dragonfly2 has hard coded cyptographic key | introduced 0, fixed 2.0.9-rc.2 | 2.0.9-rc.2 | 2024-09-19 |
