---
id: "ghsa-package-go-github.com-pion-dtls-v2"
title: "github.com/pion/dtls/v2"
aliases:
  - "Go/github.com/pion/dtls/v2"
  - "github.com/pion/dtls/v2 (Go)"
  - "pkg:golang/github.com/pion/dtls/v2"
  - "dtls"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pion/dtls/v2"
  advisories: 12
  high: 3
  critical: 2
  moderate: 7
  latest: "2026-12-03"
---

# github.com/pion/dtls/v2

Security advisories reviewed by GitHub for the Go package github.com/pion/dtls/v2: 12 advisories (2 critical, 3 high, 7 moderate), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpion%2Fdtls%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cqhp-ggp7-58qj](../../2026/12/GHSA-cqhp-ggp7-58qj.md) (CVE-2026-135390) | HIGH | Pion DTLS: Client authentication bypass when client and server connections share a session store | introduced 2.1.0, last_affected 2.2.12 |  | 2026-12-03 |
| [GHSA-hhpj-h56m-9f2p](../../2026/12/GHSA-hhpj-h56m-9f2p.md) (CVE-2026-135389) | CRITICAL | Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching | introduced 2.1.0, last_affected 2.2.12 |  | 2026-12-03 |
| [GHSA-qpgj-64qg-5m4r](https://github.com/advisories/GHSA-qpgj-64qg-5m4r) (CVE-2026-135393) | MODERATE | Pion DTLS: Repeated client certificate verification allows excessive CPU consumption during DTLS handshakes | introduced 2.0.0, last_affected 2.2.12 |  | 2026-12-02 |
| [GHSA-jp25-wc3w-p9xp](https://github.com/advisories/GHSA-jp25-wc3w-p9xp) (CVE-2026-135391) | MODERATE | Pion DTLS: Oversized peer RSA keys allow excessive CPU consumption during DTLS handshakes | introduced 2.0.0, last_affected 2.2.12 |  | 2026-12-02 |
| [GHSA-jm57-r6vj-mwg9](../../2026/12/GHSA-jm57-r6vj-mwg9.md) (CVE-2026-135392) | HIGH | Pion DTLS: Unbounded handshake cache allows remote memory exhaustion | introduced 2.1.4, last_affected 2.2.12 |  | 2026-12-02 |
| [GHSA-7c2r-jhm9-43vf](../../2026/11/GHSA-7c2r-jhm9-43vf.md) (CVE-2026-135388) | CRITICAL | Pion DTLS: DTLS handshake signature scheme confusion allows peer impersonation | introduced 2.0.0, last_affected 2.2.12 |  | 2026-11-30 |
| [GHSA-9f3f-wv7r-qc8r](https://github.com/advisories/GHSA-9f3f-wv7r-qc8r) (CVE-2026-26014) | MODERATE | Pion DTLS's usage of random nonce generation with AES GCM ciphers risks leaking the authentication key | introduced 0, last_affected 2.2.12 |  | 2026-02-11 |
| [GHSA-4xgv-j62q-h3rj](https://github.com/advisories/GHSA-4xgv-j62q-h3rj) | MODERATE | Panic during unmarshal of Hello Verify Request in github.com/pion/dtls/v2 | introduced 0, fixed 2.2.4 | 2.2.4 | 2023-02-07 |
| [GHSA-hxp2-xqf3-v83h](https://github.com/advisories/GHSA-hxp2-xqf3-v83h) | MODERATE | Panic during unmarshal of Hello Verify Request in github.com/pion/dtls/v2 | introduced 0, fixed 2.2.4 | 2.2.4 | 2023-02-07 |
| [GHSA-w45j-f832-hxvh](https://github.com/advisories/GHSA-w45j-f832-hxvh) (CVE-2022-29222) | MODERATE | Pion/DLTS Accepts Client Certificates Without CertificateVerify | introduced 0, fixed 2.1.5 | 2.1.5 | 2022-05-25 |
| [GHSA-cm8f-h6j3-p25c](https://github.com/advisories/GHSA-cm8f-h6j3-p25c) (CVE-2022-29190) | HIGH | Pion DTLS Header reconstruction method can be thrown into an infinite loop | introduced 0, fixed 2.1.4 | 2.1.4 | 2022-05-24 |
| [GHSA-cx94-mrg9-rq4j](https://github.com/advisories/GHSA-cx94-mrg9-rq4j) (CVE-2022-29189) | MODERATE | Pion/DTLS contains buffer for inbound DTLS fragments with no limit | introduced 0, fixed 2.1.4 | 2.1.4 | 2022-05-24 |
