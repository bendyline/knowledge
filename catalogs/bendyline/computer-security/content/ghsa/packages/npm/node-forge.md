---
id: "ghsa-package-npm-node-forge"
title: "node-forge"
aliases:
  - "npm/node-forge"
  - "node-forge (npm)"
  - "pkg:npm/node-forge"
ghsaPackage:
  ecosystem: "npm"
  name: "node-forge"
  advisories: 38
  low: 10
  high: 18
  moderate: 10
  latest: "2026-12-01"
---

# node-forge

Security advisories reviewed by GitHub for the npm package node-forge: 38 advisories (18 high, 10 moderate, 10 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=node-forge>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w73w-hhm4-q25p](https://github.com/advisories/GHSA-w73w-hhm4-q25p) (CVE-2026-140099) | LOW | Forge: RSA multi-prime private keys are read as two-prime keys, and signatures leak a factor of the modulus | introduced 0, fixed 1.4.4 | 1.4.4 | 2026-12-01 |
| [GHSA-2g46-22mc-6gwp](../../2026/12/GHSA-2g46-22mc-6gwp.md) (CVE-2026-85393) | HIGH | node-forge: RSA PKCS#1 v1.5 signature forgery via extra elements in nested DigestAlgorithm | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-12-01 |
| [GHSA-6889-vf6x-f3g5](https://github.com/advisories/GHSA-6889-vf6x-f3g5) (CVE-2026-125335) | LOW | Forge: Ed25519 signature verification accepts small-order public keys | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-11-10 |
| [GHSA-w4xr-hqv8-ch44](https://github.com/advisories/GHSA-w4xr-hqv8-ch44) (CVE-2026-125332) | MODERATE | Forge: TLS client crash on an unsupported ServerHello compression method | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-11-10 |
| [GHSA-6cv4-p8m7-4r25](https://github.com/advisories/GHSA-6cv4-p8m7-4r25) (CVE-2026-125333) | MODERATE | Forge: ReDoS in forge.http response header and cookie trimming | introduced 0.1.2, fixed 1.4.3 | 1.4.3 | 2026-11-10 |
| [GHSA-j8rw-jp99-435v](https://github.com/advisories/GHSA-j8rw-jp99-435v) (CVE-2026-125334) | MODERATE | Forge: TLS client crash on a handshake record received without a session | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-11-10 |
| [GHSA-9wg5-mj3p-v49q](https://github.com/advisories/GHSA-9wg5-mj3p-v49q) (CVE-2026-118774) | LOW | Forge: Certificate signature verified with the issuer's RSA signature scheme | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-11-10 |
| [GHSA-2vgq-wchc-25w7](https://github.com/advisories/GHSA-2vgq-wchc-25w7) (CVE-2026-118776) | LOW | Forge: Incomplete PKCS#7 padding validation in AES/DES CBC and ECB decryption | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-11-10 |
| [GHSA-h46v-rmh6-fq4f](https://github.com/advisories/GHSA-h46v-rmh6-fq4f) (CVE-2026-119189) | MODERATE | Forge: X.509 pathLenConstraint not enforced by verifyCertificateChain() for CA certificates without keyUsage | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-11-10 |
| [GHSA-rhr8-3pm8-cq29](../../2026/11/GHSA-rhr8-3pm8-cq29.md) (CVE-2026-119191) | HIGH | Forge: ASN.1 resource exhaustion via BIT STRING decoding in asn1.fromDer | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-11-10 |
| [GHSA-6qrw-m8cv-hcxf](../../2026/11/GHSA-6qrw-m8cv-hcxf.md) (CVE-2026-119192) | HIGH | Forge: RSA PKCS#1 v1.5 signature forgery via non-canonical DigestInfo encoding | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-11-10 |
| [GHSA-4642-5mcj-2rqw](https://github.com/advisories/GHSA-4642-5mcj-2rqw) (CVE-2026-118775) | LOW | Forge: ASN.1 OID first arc truncation in asn1.oidToDer | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-6wvx-3r32-xmcg](https://github.com/advisories/GHSA-6wvx-3r32-xmcg) (CVE-2026-118777) | MODERATE | Forge: Prototype Pollution in forge.http cookie handling via a malicious Set-Cookie | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-525v-9gp9-w22h](https://github.com/advisories/GHSA-525v-9gp9-w22h) (CVE-2026-118778) | MODERATE | Forge: TLS client crash when the server sends no certificate | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-7wch-p9px-956x](../../2026/10/GHSA-7wch-p9px-956x.md) (CVE-2026-118779) | HIGH | Forge: Regular expression denial of service in PEM decoding (pem.decode) | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-h6cr-wjv9-3cpp](https://github.com/advisories/GHSA-h6cr-wjv9-3cpp) (CVE-2026-118781) | LOW | Forge: Denial of Service via infinite loop in BigInteger.modInverse() with negative input (incomplete fix of CVE-2026-33891) | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-4487-j8r4-4g2f](https://github.com/advisories/GHSA-4487-j8r4-4g2f) (CVE-2026-118780) | LOW | Forge: verifyCertificateChain() removes trusted CA certificates with the same subject from the CA store | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-5cwg-6vw7-rj6p](https://github.com/advisories/GHSA-5cwg-6vw7-rj6p) (CVE-2026-119186) | MODERATE | Forge: AES-GCM authentication bypass via unvalidated tagLength option | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-jc66-7q78-782g](../../2026/10/GHSA-jc66-7q78-782g.md) (CVE-2026-118782) | HIGH | Forge: PKCS#12 MAC forgery and constant-key PBE via zero iteration count | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-8hrf-8g6f-7xwp](../../2026/10/GHSA-8hrf-8g6f-7xwp.md) (CVE-2026-119188) | HIGH | Forge: Denial of service in TLS record processing via a record interleaved with a fragmented handshake message | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-hqq3-7jhf-c5jx](../../2026/10/GHSA-hqq3-7jhf-c5jx.md) (CVE-2026-119187) | HIGH | Forge: Denial of service in TLS record processing via call stack exhaustion | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-5x38-2vff-x55p](../../2026/10/GHSA-5x38-2vff-x55p.md) (CVE-2026-119190) | HIGH | Forge: X.509 basicConstraints bypass in verifyCertificateChain() via deprecated extension OIDs 2.5.29.10 and 2.5.29.13 | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-10-30 |
| [GHSA-86w9-cpqp-85rv](https://github.com/advisories/GHSA-86w9-cpqp-85rv) (withdrawn) | HIGH | Duplicate Advisory: node-forge RSA PKCS#1 v1.5 signature verification accepts extra nested DigestAlgorithm elements | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-09-03 |
| [GHSA-2328-f5f3-gj25](https://github.com/advisories/GHSA-2328-f5f3-gj25) (CVE-2026-33896) | HIGH | Forge has a basicConstraints bypass in its certificate chain verification (RFC 5280 violation) | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-26 |
| [GHSA-q67f-28xg-22rw](https://github.com/advisories/GHSA-q67f-28xg-22rw) (CVE-2026-33895) | HIGH | Forge has signature forgery in Ed25519 due to missing S \> L check | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-26 |
| [GHSA-ppp5-5v6c-4jwp](https://github.com/advisories/GHSA-ppp5-5v6c-4jwp) (CVE-2026-33894) | HIGH | Forge has signature forgery in RSA-PKCS due to ASN.1 extra field | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-26 |
| [GHSA-5m6q-g25r-mvwx](https://github.com/advisories/GHSA-5m6q-g25r-mvwx) (CVE-2026-33891) | HIGH | Forge has Denial of Service via Infinite Loop in BigInteger.modInverse() with Zero Input | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-26 |
| [GHSA-554w-wpv2-vw27](https://github.com/advisories/GHSA-554w-wpv2-vw27) (CVE-2025-66031) | HIGH | node-forge has ASN.1 Unbounded Recursion | introduced 0, fixed 1.3.2 | 1.3.2 | 2025-11-26 |
| [GHSA-65ch-62r8-g69g](https://github.com/advisories/GHSA-65ch-62r8-g69g) (CVE-2025-66030) | MODERATE | node-forge is vulnerable to ASN.1 OID Integer Truncation | introduced 0, fixed 1.3.2 | 1.3.2 | 2025-11-26 |
| [GHSA-5gfm-wpxj-wjgq](https://github.com/advisories/GHSA-5gfm-wpxj-wjgq) (CVE-2025-12816) | HIGH | node-forge has an Interpretation Conflict vulnerability via its ASN.1 Validator Desynchronization | introduced 0, fixed 1.3.2 | 1.3.2 | 2025-11-26 |
| [GHSA-2r2c-g63r-vccr](https://github.com/advisories/GHSA-2r2c-g63r-vccr) (CVE-2022-24773) | MODERATE | Improper Verification of Cryptographic Signature in \`node-forge\` | introduced 0, fixed 1.3.0 | 1.3.0 | 2022-03-18 |
| [GHSA-x4jg-mjrx-434g](https://github.com/advisories/GHSA-x4jg-mjrx-434g) (CVE-2022-24772) | HIGH | Improper Verification of Cryptographic Signature in node-forge | introduced 0, fixed 1.3.0 | 1.3.0 | 2022-03-18 |
| [GHSA-cfm4-qjh2-4765](https://github.com/advisories/GHSA-cfm4-qjh2-4765) (CVE-2022-24771) | HIGH | Improper Verification of Cryptographic Signature in node-forge | introduced 0, fixed 1.3.0 | 1.3.0 | 2022-03-18 |
| [GHSA-8fr3-hfg3-gpgp](https://github.com/advisories/GHSA-8fr3-hfg3-gpgp) (CVE-2022-0122) | MODERATE | Open Redirect in node-forge | introduced 0, fixed 1.0.0 | 1.0.0 | 2022-01-21 |
| [GHSA-5rrq-pxf6-6jx5](https://github.com/advisories/GHSA-5rrq-pxf6-6jx5) | LOW | Prototype Pollution in node-forge debug API. | introduced 0, fixed 1.0.0 | 1.0.0 | 2022-01-08 |
| [GHSA-wxgw-qj99-44c2](https://github.com/advisories/GHSA-wxgw-qj99-44c2) | LOW | Prototype Pollution in node-forge util.setPath API | introduced 0, fixed 0.10.0 | 0.10.0 | 2022-01-08 |
| [GHSA-gf8q-jrpm-jvxq](https://github.com/advisories/GHSA-gf8q-jrpm-jvxq) | LOW | URL parsing in node-forge could lead to undesired behavior. | introduced 0, fixed 1.0.0 | 1.0.0 | 2022-01-08 |
| [GHSA-92xj-mqp7-vmcj](https://github.com/advisories/GHSA-92xj-mqp7-vmcj) (CVE-2020-7720) | HIGH | Prototype Pollution in node-forge | introduced 0, fixed 0.10.0 | 0.10.0 | 2020-09-14 |
