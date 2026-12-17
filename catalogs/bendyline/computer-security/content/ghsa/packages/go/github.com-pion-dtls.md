---
id: "ghsa-package-go-github.com-pion-dtls"
title: "github.com/pion/dtls"
aliases:
  - "Go/github.com/pion/dtls"
  - "github.com/pion/dtls (Go)"
  - "pkg:golang/github.com/pion/dtls"
  - "dtls"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pion/dtls"
  advisories: 8
  moderate: 6
  high: 1
  critical: 1
  latest: "2026-12-02"
---

# github.com/pion/dtls

Security advisories reviewed by GitHub for the Go package github.com/pion/dtls: 8 advisories (1 critical, 1 high, 6 moderate), most recently published 2026-12-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpion%2Fdtls>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qpgj-64qg-5m4r](https://github.com/advisories/GHSA-qpgj-64qg-5m4r) (CVE-2026-135393) | MODERATE | Pion DTLS: Repeated client certificate verification allows excessive CPU consumption during DTLS handshakes | introduced 1.2.2, last_affected 1.5.4 |  | 2026-12-02 |
| [GHSA-9f3f-wv7r-qc8r](https://github.com/advisories/GHSA-9f3f-wv7r-qc8r) (CVE-2026-26014) | MODERATE | Pion DTLS's usage of random nonce generation with AES GCM ciphers risks leaking the authentication key | introduced 0, last_affected 1.5.4 |  | 2026-02-11 |
| [GHSA-4xgv-j62q-h3rj](https://github.com/advisories/GHSA-4xgv-j62q-h3rj) | MODERATE | Panic during unmarshal of Hello Verify Request in github.com/pion/dtls/v2 | introduced 0, last_affected 1.5.4 |  | 2023-02-07 |
| [GHSA-hxp2-xqf3-v83h](https://github.com/advisories/GHSA-hxp2-xqf3-v83h) | MODERATE | Panic during unmarshal of Hello Verify Request in github.com/pion/dtls/v2 | introduced 0, last_affected 1.5.4 |  | 2023-02-07 |
| [GHSA-w45j-f832-hxvh](https://github.com/advisories/GHSA-w45j-f832-hxvh) (CVE-2022-29222) | MODERATE | Pion/DLTS Accepts Client Certificates Without CertificateVerify | introduced 0, fixed 2.1.5 | 2.1.5 | 2022-05-25 |
| [GHSA-cm8f-h6j3-p25c](https://github.com/advisories/GHSA-cm8f-h6j3-p25c) (CVE-2022-29190) | HIGH | Pion DTLS Header reconstruction method can be thrown into an infinite loop | introduced 0, fixed 2.1.4 | 2.1.4 | 2022-05-24 |
| [GHSA-cx94-mrg9-rq4j](https://github.com/advisories/GHSA-cx94-mrg9-rq4j) (CVE-2022-29189) | MODERATE | Pion/DTLS contains buffer for inbound DTLS fragments with no limit | introduced 0, fixed 2.1.4 | 2.1.4 | 2022-05-24 |
| [GHSA-7gfg-6934-mqq2](https://github.com/advisories/GHSA-7gfg-6934-mqq2) (CVE-2019-20786) | CRITICAL | Improper Authenication in Pion DTLS | introduced 0, fixed 1.5.2 | 1.5.2 | 2021-06-29 |
