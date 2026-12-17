---
id: "ghsa-package-go-github.com-juju-juju"
title: "github.com/juju/juju"
aliases:
  - "Go/github.com/juju/juju"
  - "github.com/juju/juju (Go)"
  - "pkg:golang/github.com/juju/juju"
  - "juju"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/juju/juju"
  advisories: 28
  moderate: 11
  critical: 3
  high: 13
  low: 1
  latest: "2026-04-10"
---

# github.com/juju/juju

Security advisories reviewed by GitHub for the Go package github.com/juju/juju: 28 advisories (3 critical, 13 high, 11 moderate, 1 low), most recently published 2026-04-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fjuju%2Fjuju>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7m55-2hr4-pw78](https://github.com/advisories/GHSA-7m55-2hr4-pw78) (CVE-2026-5774) | MODERATE | Juju: In-Memory Token Store for Discharge Tokens Lacks Concurrency Safety and Persistence | introduced 0, fixed 0.0.0-20260408003526-d395054dc2c3 | 0.0.0-20260408003526-d395054dc2c3 | 2026-04-10 |
| [GHSA-w5fq-8965-c969](https://github.com/advisories/GHSA-w5fq-8965-c969) (CVE-2026-5412) | CRITICAL | Juju: CloudSpec method leaking cloud credentials | introduced 0, fixed 0.0.0-20260408003526-d395054dc2c3 | 0.0.0-20260408003526-d395054dc2c3 | 2026-04-10 |
| [GHSA-245v-p8fj-vwm2](https://github.com/advisories/GHSA-245v-p8fj-vwm2) (CVE-2025-68153) | HIGH | Juju has a resource poisoning vulnerability | introduced 0, fixed 0.0.0-20260120044552-26ff93c903d5 | 0.0.0-20260120044552-26ff93c903d5 | 2026-04-03 |
| [GHSA-j6f6-jp3p-53mw](https://github.com/advisories/GHSA-j6f6-jp3p-53mw) (CVE-2025-68152) | MODERATE | Juju: Read All Controller Logs From Compromised Workload | introduced 0, fixed 0.0.0-20250623030540-c91a1f404695 | 0.0.0-20250623030540-c91a1f404695 | 2026-04-03 |
| [GHSA-gvrj-cjch-728p](https://github.com/advisories/GHSA-gvrj-cjch-728p) (CVE-2026-4370) | CRITICAL | Juju has Improper TLS Client/Server authentication and certificate verification on Database Cluster | introduced 0, last_affected 0.0.0-20260401092550-1c1ac1922b57 |  | 2026-04-02 |
| [GHSA-5cj2-rqqf-hx9p](https://github.com/advisories/GHSA-5cj2-rqqf-hx9p) (CVE-2026-32694) | MODERATE | Juju affected by Confused Deputy IDOR attack via Predictable user specified ID in Juju Secrets | introduced 0.0.0-20221021155847-35c560704ee2, fixed 0.0.0-20260319091847-d06919eb03ec | 0.0.0-20260319091847-d06919eb03ec | 2026-03-19 |
| [GHSA-439w-v2p7-pggc](https://github.com/advisories/GHSA-439w-v2p7-pggc) (CVE-2026-32693) | HIGH | Juju has unauthorized access to out-of-scope Kubernetes secrets | introduced 0.0.0-20221021155847-35c560704ee2, fixed 0.0.0-20260319091847-d06919eb03ec | 0.0.0-20260319091847-d06919eb03ec | 2026-03-19 |
| [GHSA-89x7-5m5m-mcmm](https://github.com/advisories/GHSA-89x7-5m5m-mcmm) (CVE-2026-32692) | HIGH | Juju has unauthorized update of out-of-scope Vault secrets | introduced 0.0.0-20230919230135-f6a66aa91eec, fixed 0.0.0-20260319091847-d06919eb03ec | 0.0.0-20260319091847-d06919eb03ec | 2026-03-19 |
| [GHSA-gfgr-6hrj-85ww](https://github.com/advisories/GHSA-gfgr-6hrj-85ww) (CVE-2026-32691) | MODERATE | Juju affected by timing ownership claim attack on new external back-end secrets | introduced 3.0.0, fixed 3.6.19 | 3.6.19 | 2026-03-19 |
| [GHSA-j477-6vpg-6c8x](https://github.com/advisories/GHSA-j477-6vpg-6c8x) (CVE-2026-1237) | LOW | Juju has broken CMR authorization | introduced 0, last_affected 0.0.0-20260127110037-9b1a0e53a4a4 |  | 2026-01-29 |
| [GHSA-4vc8-wvhw-m5gv](https://github.com/advisories/GHSA-4vc8-wvhw-m5gv) (CVE-2025-0928) | HIGH | Juju allows arbitrary executable uploads via authenticated endpoint without authorization | introduced 0, fixed 0.0.0-20250619215741-4034aa13c7cf | 0.0.0-20250619215741-4034aa13c7cf | 2025-07-09 |
| [GHSA-r64v-82fh-xc63](https://github.com/advisories/GHSA-r64v-82fh-xc63) (CVE-2025-53512) | MODERATE | Juju vulnerable to sensitive log retrieval via authenticated endpoint without authorization | introduced 0, fixed 0.0.0-20250619024904-402ff008dcc2 | 0.0.0-20250619024904-402ff008dcc2 | 2025-07-09 |
| [GHSA-24ch-w38v-xmh8](https://github.com/advisories/GHSA-24ch-w38v-xmh8) (CVE-2025-53513) | HIGH | Juju zip slip vulnerability via authenticated endpoint | introduced 0, fixed 0.0.0-20250619215741-6356e984b82a | 0.0.0-20250619215741-6356e984b82a | 2025-07-09 |
| [GHSA-xwgj-vpm9-q2rq](https://github.com/advisories/GHSA-xwgj-vpm9-q2rq) (CVE-2024-8038) | MODERATE | Vulnerable juju introspection abstract UNIX domain socket | introduced 0, fixed 0.0.0-20240829052008-43f0fc59790d | 0.0.0-20240829052008-43f0fc59790d | 2024-10-03 |
| [GHSA-8v4w-f4r9-7h6x](https://github.com/advisories/GHSA-8v4w-f4r9-7h6x) (CVE-2024-8037) | MODERATE | Vulnerable juju hook tool abstract UNIX domain socket | introduced 0, fixed 0.0.0-20240820065804-2f2ec128ef5a | 0.0.0-20240820065804-2f2ec128ef5a | 2024-10-03 |
| [GHSA-mh98-763h-m9v4](https://github.com/advisories/GHSA-mh98-763h-m9v4) (CVE-2024-7558) | MODERATE | JUJU_CONTEXT_ID is a predictable authentication secret | introduced 0, fixed 0.0.0-20240826044107-ecd7e2d0e986 | 0.0.0-20240826044107-ecd7e2d0e986 | 2024-10-03 |
| [GHSA-85qf-6845-m8p2](https://github.com/advisories/GHSA-85qf-6845-m8p2) (withdrawn) | HIGH | Duplicate Advisory: Juju Unprotected Alternate Channel vulnerability | introduced 0, fixed 0.0.0-20241001032836-2af7bd8e310b | 0.0.0-20241001032836-2af7bd8e310b | 2024-10-02 |
| [GHSA-fc27-7pf5-96v3](https://github.com/advisories/GHSA-fc27-7pf5-96v3) (withdrawn) | MODERATE | Duplicate Advisory: Vulnerable juju hook tool abstract UNIX domain socket | introduced 0, fixed 0.0.0-20241001032836-2af7bd8e310b | 0.0.0-20241001032836-2af7bd8e310b | 2024-10-02 |
| [GHSA-phh4-3hmm-24rx](https://github.com/advisories/GHSA-phh4-3hmm-24rx) (withdrawn) | HIGH | Duplicate Advisory: Juju makes Use of Weak Credentials | introduced 0, fixed 0.0.0-20241001032836-2af7bd8e310b | 0.0.0-20241001032836-2af7bd8e310b | 2024-10-02 |
| [GHSA-6vjm-54vp-mxhx](https://github.com/advisories/GHSA-6vjm-54vp-mxhx) | HIGH | Juju's unprivileged user running on charm node can leak any secret or relation data accessible to the local charm | introduced 0, fixed 2.9.50 | 2.9.50 | 2024-08-05 |
| [GHSA-6vjm-54vp-mxhx](https://github.com/advisories/GHSA-6vjm-54vp-mxhx) | HIGH | Juju's unprivileged user running on charm node can leak any secret or relation data accessible to the local charm | introduced 3.0.0, fixed 3.1.9 | 3.1.9 | 2024-08-05 |
| [GHSA-6vjm-54vp-mxhx](https://github.com/advisories/GHSA-6vjm-54vp-mxhx) | HIGH | Juju's unprivileged user running on charm node can leak any secret or relation data accessible to the local charm | introduced 3.2.0, fixed 3.3.6 | 3.3.6 | 2024-08-05 |
| [GHSA-6vjm-54vp-mxhx](https://github.com/advisories/GHSA-6vjm-54vp-mxhx) | HIGH | Juju's unprivileged user running on charm node can leak any secret or relation data accessible to the local charm | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2024-08-05 |
| [GHSA-6vjm-54vp-mxhx](https://github.com/advisories/GHSA-6vjm-54vp-mxhx) | HIGH | Juju's unprivileged user running on charm node can leak any secret or relation data accessible to the local charm | introduced 3.5.0, fixed 3.5.3 | 3.5.3 | 2024-08-05 |
| [GHSA-8c64-q78q-87r6](https://github.com/advisories/GHSA-8c64-q78q-87r6) (withdrawn) | HIGH | Duplicate Advisory: Juju leaks of the sensitive context ID | introduced 0, fixed 2.9.50 | 2.9.50 | 2024-07-29 |
| [GHSA-x5rv-w9pm-8qp8](https://github.com/advisories/GHSA-x5rv-w9pm-8qp8) (CVE-2023-0092) | MODERATE | Juju controller - Arbitrary file reading vulnerability | introduced 2.9.22, fixed 2.9.38 | 2.9.38 | 2023-03-01 |
| [GHSA-x5rv-w9pm-8qp8](https://github.com/advisories/GHSA-x5rv-w9pm-8qp8) (CVE-2023-0092) | MODERATE | Juju controller - Arbitrary file reading vulnerability | introduced 3.0.0, fixed 3.0.3 | 3.0.3 | 2023-03-01 |
| [GHSA-j3hp-pv6v-rgrx](https://github.com/advisories/GHSA-j3hp-pv6v-rgrx) (CVE-2017-9232) | CRITICAL | Juju uses a UNIX domain socket without setting appropriate permissions | introduced 0, fixed 0.0.0-20170524231039-0417178a3c28 | 0.0.0-20170524231039-0417178a3c28 | 2022-05-13 |
