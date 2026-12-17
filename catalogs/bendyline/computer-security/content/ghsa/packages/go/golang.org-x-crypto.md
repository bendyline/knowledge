---
id: "ghsa-package-go-golang.org-x-crypto"
title: "golang.org/x/crypto"
aliases:
  - "Go/golang.org/x/crypto"
  - "golang.org/x/crypto (Go)"
  - "pkg:golang/golang.org/x/crypto"
  - "crypto"
ghsaPackage:
  ecosystem: "Go"
  name: "golang.org/x/crypto"
  advisories: 27
  critical: 8
  high: 9
  moderate: 10
  latest: "2026-06-25"
---

# golang.org/x/crypto

Security advisories reviewed by GitHub for the Go package golang.org/x/crypto: 27 advisories (8 critical, 9 high, 10 moderate), most recently published 2026-06-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=golang.org%2Fx%2Fcrypto>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x527-x647-q7gg](https://github.com/advisories/GHSA-x527-x647-q7gg) (CVE-2026-46595) | CRITICAL | golang.org/x/crypto: Invoking VerifiedPublicKeyCallback permissions skip enforcement | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-5cgq-3rg8-m6cv](https://github.com/advisories/GHSA-5cgq-3rg8-m6cv) (CVE-2026-42508) | CRITICAL | golang.org/x/crypto vulnerable to auth bypass via unenforced @revoked status | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-rm3j-f69w-wqmq](https://github.com/advisories/GHSA-rm3j-f69w-wqmq) (CVE-2026-39834) | CRITICAL | golang.org/x/crypto vulnerable to infinite loop on large channel writes | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-89gr-r52h-f8rx](https://github.com/advisories/GHSA-89gr-r52h-f8rx) (CVE-2026-39831) | CRITICAL | golang.org/x/crypto: FIDO/U2F security key physical presence check can be bypassed | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-w879-237q-wc7r](https://github.com/advisories/GHSA-w879-237q-wc7r) (CVE-2026-39829) | HIGH | golang.org/x/crypto: Invoking pathological RSA/DSA parameters may cause DoS | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-vgwf-h737-ff37](https://github.com/advisories/GHSA-vgwf-h737-ff37) (CVE-2026-39830) | CRITICAL | golang.org/x/crypto: Invoking client can cause server deadlock on unexpected responses | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-qpw4-5x99-6vjp](https://github.com/advisories/GHSA-qpw4-5x99-6vjp) (CVE-2026-39827) | MODERATE | golang.org/x/crypto: Invoking memory leak when rejecting channels can lead to DoS | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-78mq-xcr3-xm33](https://github.com/advisories/GHSA-78mq-xcr3-xm33) (CVE-2026-39835) | MODERATE | golang.org/x/crypto is vulnerable to invoking server panic during CheckHostKey/Authenticate flow | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-45gg-vh54-h5m9](https://github.com/advisories/GHSA-45gg-vh54-h5m9) (CVE-2026-39828) | MODERATE | golang.org/x/crypto vulnerable to invoking bypass of certificate restrictions | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-q4h4-gmj2-qvw2](https://github.com/advisories/GHSA-q4h4-gmj2-qvw2) (CVE-2026-46597) | HIGH | golang.org/x/crypto: Invoking byte arithmetic causes underflow and panic | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-f5wc-c3c7-36mc](https://github.com/advisories/GHSA-f5wc-c3c7-36mc) (CVE-2026-39832) | CRITICAL | golang.org/x/crypto doesn't drop invoking agent constraints when forwarding keys | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-jppx-rxg9-jmrx](https://github.com/advisories/GHSA-jppx-rxg9-jmrx) (CVE-2026-39833) | CRITICAL | golang.org/x/crypto doesn't enforce invoking key constraints | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-9m57-25v3-79x9](https://github.com/advisories/GHSA-9m57-25v3-79x9) (CVE-2026-46598) | MODERATE | golang.org/x/crypto: Invoking pathological inputs can lead to client panic | introduced 0, fixed 0.52.0 | 0.52.0 | 2026-06-25 |
| [GHSA-f6x5-jh6r-wrfv](https://github.com/advisories/GHSA-f6x5-jh6r-wrfv) (CVE-2025-47914) | MODERATE | golang.org/x/crypto/ssh/agent vulnerable to panic if message is malformed due to out of bounds read | introduced 0, fixed 0.45.0 | 0.45.0 | 2025-11-19 |
| [GHSA-j5w8-q4qc-rx2x](https://github.com/advisories/GHSA-j5w8-q4qc-rx2x) (CVE-2025-58181) | MODERATE | golang.org/x/crypto/ssh allows an attacker to cause unbounded memory consumption | introduced 0, fixed 0.45.0 | 0.45.0 | 2025-11-19 |
| [GHSA-hcg3-q754-cr77](https://github.com/advisories/GHSA-hcg3-q754-cr77) (CVE-2025-22869) | HIGH | golang.org/x/crypto Vulnerable to Denial of Service (DoS) via Slow or Incomplete Key Exchange | introduced 0, fixed 0.35.0 | 0.35.0 | 2025-04-12 |
| [GHSA-v778-237x-gjrc](https://github.com/advisories/GHSA-v778-237x-gjrc) (CVE-2024-45337) | CRITICAL | Misuse of ServerConfig.PublicKeyCallback may cause authorization bypass in golang.org/x/crypto | introduced 0, fixed 0.31.0 | 0.31.0 | 2024-12-11 |
| [GHSA-45x7-px36-x8w8](https://github.com/advisories/GHSA-45x7-px36-x8w8) (CVE-2023-48795) | MODERATE | Prefix Truncation Attack against ChaCha20-Poly1305 and Encrypt-then-MAC aka Terrapin | introduced 0.1.0, fixed 0.17.0 | 0.17.0 | 2023-12-18 |
| [GHSA-45x7-px36-x8w8](https://github.com/advisories/GHSA-45x7-px36-x8w8) (CVE-2023-48795) | MODERATE | Prefix Truncation Attack against ChaCha20-Poly1305 and Encrypt-then-MAC aka Terrapin | introduced 0, fixed 0.0.0-20231218163308-9d2ee975ef9f | 0.0.0-20231218163308-9d2ee975ef9f | 2023-12-18 |
| [GHSA-xhjq-w7xm-p8qj](https://github.com/advisories/GHSA-xhjq-w7xm-p8qj) (CVE-2017-3204) | HIGH | golang.org/x/crypto/ssh Man-in-the-Middle attack | introduced 0, fixed 0.0.0-20170330155735-e4e2799dd7aa | 0.0.0-20170330155735-e4e2799dd7aa | 2023-02-07 |
| [GHSA-gwc9-m7rh-j2ww](https://github.com/advisories/GHSA-gwc9-m7rh-j2ww) (CVE-2021-43565) | HIGH | x/crypto/ssh vulnerable to panic via malformed packets | introduced 0, fixed 0.0.0-20211202192323-5770296d904e | 0.0.0-20211202192323-5770296d904e | 2022-09-07 |
| [GHSA-3vm4-22fp-5rfm](https://github.com/advisories/GHSA-3vm4-22fp-5rfm) (CVE-2020-29652) | HIGH | golang.org/x/crypto/ssh NULL Pointer Dereference vulnerability | introduced 0, fixed 0.0.0-20201216223049-8b5274cf687f | 0.0.0-20201216223049-8b5274cf687f | 2022-05-24 |
| [GHSA-x3jr-pf6g-c48f](https://github.com/advisories/GHSA-x3jr-pf6g-c48f) (CVE-2019-11841) | MODERATE | Golang/x/crypto message forgery vulnerability | introduced 0, fixed 0.0.0-20190424203555-c05e17bb3b2d | 0.0.0-20190424203555-c05e17bb3b2d | 2022-05-24 |
| [GHSA-r5c5-pr8j-pfp7](https://github.com/advisories/GHSA-r5c5-pr8j-pfp7) (CVE-2019-11840) | MODERATE | golang.org/x/crypto/salsa20/salsa uses insufficiently random values | introduced 0, fixed 0.0.0-20190320223903-b7391e95e576 | 0.0.0-20190320223903-b7391e95e576 | 2022-05-24 |
| [GHSA-8c26-wmh5-6g9v](https://github.com/advisories/GHSA-8c26-wmh5-6g9v) (CVE-2022-27191) | HIGH | golang.org/x/crypto/ssh Denial of service via crafted Signer | introduced 0, fixed 0.0.0-20220314234659-1baeb1ce4c0b | 0.0.0-20220314234659-1baeb1ce4c0b | 2022-03-19 |
| [GHSA-cjjc-xp8v-855w](https://github.com/advisories/GHSA-cjjc-xp8v-855w) (CVE-2020-7919) | HIGH | Helm uses crypto package vulnerable to panic from malformed X.509 certificate | introduced 0, fixed 0.0.0-20200124225646-8b5121be2f68 | 0.0.0-20200124225646-8b5121be2f68 | 2021-06-23 |
| [GHSA-ffhg-7mh4-33c4](https://github.com/advisories/GHSA-ffhg-7mh4-33c4) (CVE-2020-9283) | HIGH | Improper Verification of Cryptographic Signature in golang.org/x/crypto | introduced 0, fixed 0.0.0-20200220183623-bac4c82f6975 | 0.0.0-20200220183623-bac4c82f6975 | 2021-05-18 |
