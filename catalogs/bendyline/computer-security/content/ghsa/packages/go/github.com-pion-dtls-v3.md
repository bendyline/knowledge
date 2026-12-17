---
id: "ghsa-package-go-github.com-pion-dtls-v3"
title: "github.com/pion/dtls/v3"
aliases:
  - "Go/github.com/pion/dtls/v3"
  - "github.com/pion/dtls/v3 (Go)"
  - "pkg:golang/github.com/pion/dtls/v3"
  - "dtls"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pion/dtls/v3"
  advisories: 9
  high: 2
  critical: 2
  moderate: 5
  latest: "2026-12-03"
---

# github.com/pion/dtls/v3

Security advisories reviewed by GitHub for the Go package github.com/pion/dtls/v3: 9 advisories (2 critical, 2 high, 5 moderate), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpion%2Fdtls%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cqhp-ggp7-58qj](../../2026/12/GHSA-cqhp-ggp7-58qj.md) (CVE-2026-135390) | HIGH | Pion DTLS: Client authentication bypass when client and server connections share a session store | introduced 0, fixed 3.1.14 | 3.1.14 | 2026-12-03 |
| [GHSA-hhpj-h56m-9f2p](../../2026/12/GHSA-hhpj-h56m-9f2p.md) (CVE-2026-135389) | CRITICAL | Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching | introduced 0, fixed 3.1.14 | 3.1.14 | 2026-12-03 |
| [GHSA-qpgj-64qg-5m4r](https://github.com/advisories/GHSA-qpgj-64qg-5m4r) (CVE-2026-135393) | MODERATE | Pion DTLS: Repeated client certificate verification allows excessive CPU consumption during DTLS handshakes | introduced 3.0.0, fixed 3.1.13 | 3.1.13 | 2026-12-02 |
| [GHSA-jp25-wc3w-p9xp](https://github.com/advisories/GHSA-jp25-wc3w-p9xp) (CVE-2026-135391) | MODERATE | Pion DTLS: Oversized peer RSA keys allow excessive CPU consumption during DTLS handshakes | introduced 3.0.0, fixed 3.1.13 | 3.1.13 | 2026-12-02 |
| [GHSA-jm57-r6vj-mwg9](../../2026/12/GHSA-jm57-r6vj-mwg9.md) (CVE-2026-135392) | HIGH | Pion DTLS: Unbounded handshake cache allows remote memory exhaustion | introduced 3.0.0, fixed 3.1.13 | 3.1.13 | 2026-12-02 |
| [GHSA-7c2r-jhm9-43vf](../../2026/11/GHSA-7c2r-jhm9-43vf.md) (CVE-2026-135388) | CRITICAL | Pion DTLS: DTLS handshake signature scheme confusion allows peer impersonation | introduced 3.0.0, fixed 3.1.13 | 3.1.13 | 2026-11-30 |
| [GHSA-wg4g-wm44-ch5j](https://github.com/advisories/GHSA-wg4g-wm44-ch5j) (CVE-2026-54908) | MODERATE | Pion DTLS vulnerable to denial of service via panic while parsing a crafted ECDHE_PSK ServerKeyExchange message | introduced 0, fixed 3.1.4 | 3.1.4 | 2026-07-31 |
| [GHSA-9f3f-wv7r-qc8r](https://github.com/advisories/GHSA-9f3f-wv7r-qc8r) (CVE-2026-26014) | MODERATE | Pion DTLS's usage of random nonce generation with AES GCM ciphers risks leaking the authentication key | introduced 3.1.0, fixed 3.1.1; versions 3.1.0 | 3.1.1 | 2026-02-11 |
| [GHSA-9f3f-wv7r-qc8r](https://github.com/advisories/GHSA-9f3f-wv7r-qc8r) (CVE-2026-26014) | MODERATE | Pion DTLS's usage of random nonce generation with AES GCM ciphers risks leaking the authentication key | introduced 0, fixed 3.0.11 | 3.0.11 | 2026-02-11 |
