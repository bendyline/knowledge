---
id: "ghsa-package-crates-io-openssl-src"
title: "openssl-src"
aliases:
  - "crates.io/openssl-src"
  - "openssl-src (crates.io)"
  - "pkg:cargo/openssl-src"
ghsaPackage:
  ecosystem: "crates.io"
  name: "openssl-src"
  advisories: 32
  moderate: 6
  high: 22
  critical: 4
  latest: "2023-02-08"
---

# openssl-src

Security advisories reviewed by GitHub for the crates.io package openssl-src: 32 advisories (4 critical, 22 high, 6 moderate), most recently published 2023-02-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=openssl-src>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p52g-cm5j-mjv4](https://github.com/advisories/GHSA-p52g-cm5j-mjv4) (CVE-2022-4304) | MODERATE | openssl-src subject to Timing Oracle in RSA Decryption | introduced 0, fixed 111.25.0 | 111.25.0 | 2023-02-08 |
| [GHSA-p52g-cm5j-mjv4](https://github.com/advisories/GHSA-p52g-cm5j-mjv4) (CVE-2022-4304) | MODERATE | openssl-src subject to Timing Oracle in RSA Decryption | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-r7jw-wp68-3xch](https://github.com/advisories/GHSA-r7jw-wp68-3xch) (CVE-2023-0215) | HIGH | openssl-src vulnerable to Use-after-free following \`BIO_new_NDEF\` | introduced 0, fixed 111.25.0 | 111.25.0 | 2023-02-08 |
| [GHSA-r7jw-wp68-3xch](https://github.com/advisories/GHSA-r7jw-wp68-3xch) (CVE-2023-0215) | HIGH | openssl-src vulnerable to Use-after-free following \`BIO_new_NDEF\` | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-w67w-mw4j-8qrv](https://github.com/advisories/GHSA-w67w-mw4j-8qrv) (CVE-2022-4203) | CRITICAL | openssl-src contains Read Buffer Overflow in X.509 Name Constraint | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-29xx-hcv2-c4cp](https://github.com/advisories/GHSA-29xx-hcv2-c4cp) (CVE-2023-0216) | HIGH | openssl-src subject to Invalid pointer dereference in \`d2i_PKCS7\` functions | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-v5w6-wcm8-jm4q](https://github.com/advisories/GHSA-v5w6-wcm8-jm4q) (CVE-2022-4450) | HIGH | openssl-src contains Double free after calling \`PEM_read_bio_ex\` | introduced 0, fixed 111.25.0 | 111.25.0 | 2023-02-08 |
| [GHSA-v5w6-wcm8-jm4q](https://github.com/advisories/GHSA-v5w6-wcm8-jm4q) (CVE-2022-4450) | HIGH | openssl-src contains Double free after calling \`PEM_read_bio_ex\` | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-vxrh-cpg7-8vjr](https://github.com/advisories/GHSA-vxrh-cpg7-8vjr) (CVE-2023-0217) | HIGH | openssl-src subject to NULL dereference validating DSA public key | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-vrh7-x64v-7vxq](https://github.com/advisories/GHSA-vrh7-x64v-7vxq) (CVE-2023-0401) | HIGH | openssl-src contains \`NULL\` dereference during PKCS7 data verification | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-x4qr-2fvf-3mr5](https://github.com/advisories/GHSA-x4qr-2fvf-3mr5) (CVE-2023-0286) | HIGH | Vulnerable OpenSSL included in cryptography wheels | introduced 0, fixed 111.25.0 | 111.25.0 | 2023-02-08 |
| [GHSA-x4qr-2fvf-3mr5](https://github.com/advisories/GHSA-x4qr-2fvf-3mr5) (CVE-2023-0286) | HIGH | Vulnerable OpenSSL included in cryptography wheels | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2023-02-08 |
| [GHSA-vr8j-hgmm-jh9r](https://github.com/advisories/GHSA-vr8j-hgmm-jh9r) (CVE-2022-3996) | HIGH | Denial of service by double-checked locking in openssl-src | introduced 300.0.0, fixed 300.0.12 | 300.0.12 | 2022-12-13 |
| [GHSA-8rwr-x37p-mx23](https://github.com/advisories/GHSA-8rwr-x37p-mx23) (CVE-2022-3602) | CRITICAL | X.509 Email Address 4-byte Buffer Overflow | introduced 300.0.0, fixed 300.0.11 | 300.0.11 | 2022-11-01 |
| [GHSA-h8jm-2x53-xhp5](https://github.com/advisories/GHSA-h8jm-2x53-xhp5) (CVE-2022-3786) | HIGH | X.509 Email Address Variable Length Buffer Overflow | introduced 300.0.0, fixed 300.0.11 | 300.0.11 | 2022-11-01 |
| [GHSA-4f63-89w9-3jjv](https://github.com/advisories/GHSA-4f63-89w9-3jjv) (CVE-2022-3358) | HIGH | Using a Custom Cipher with \`NID_undef\` may lead to NULL encryption | introduced 300.0.0, fixed 300.0.10 | 300.0.10 | 2022-10-11 |
| [GHSA-3wx7-46ch-7rq2](https://github.com/advisories/GHSA-3wx7-46ch-7rq2) (CVE-2022-2097) | HIGH | AES OCB fails to encrypt some bytes | introduced 0, fixed 111.22.0 | 111.22.0 | 2022-07-06 |
| [GHSA-3wx7-46ch-7rq2](https://github.com/advisories/GHSA-3wx7-46ch-7rq2) (CVE-2022-2097) | HIGH | AES OCB fails to encrypt some bytes | introduced 300.0.0, fixed 300.0.9 | 300.0.9 | 2022-07-06 |
| [GHSA-735f-pg76-fxc4](https://github.com/advisories/GHSA-735f-pg76-fxc4) (CVE-2022-2274) | CRITICAL | openssl-src heap memory corruption with RSA private key operation | introduced 300.0.8, fixed 300.0.9 | 300.0.9 | 2022-07-02 |
| [GHSA-5ww6-px42-wc85](https://github.com/advisories/GHSA-5ww6-px42-wc85) (CVE-2021-3711) | CRITICAL | SM2 Decryption Buffer Overflow | introduced 0, fixed 111.16.0 | 111.16.0 | 2022-05-24 |
| [GHSA-q9wj-f4qw-6vfj](https://github.com/advisories/GHSA-q9wj-f4qw-6vfj) (CVE-2021-3712) | HIGH | Read buffer overruns processing ASN.1 strings | introduced 0, fixed 111.16.0 | 111.16.0 | 2022-05-24 |
| [GHSA-mfm6-r9g2-q4r7](https://github.com/advisories/GHSA-mfm6-r9g2-q4r7) (CVE-2022-1343) | MODERATE | \`OCSP_basic_verify\` may incorrectly verify the response signing certificate | introduced 300.0.0, fixed 300.0.6 | 300.0.6 | 2022-05-04 |
| [GHSA-638m-m8mh-7gw2](https://github.com/advisories/GHSA-638m-m8mh-7gw2) (CVE-2022-1434) | MODERATE | Incorrect MAC key used in the RC4-MD5 ciphersuite | introduced 300.0.0, fixed 300.0.6 | 300.0.6 | 2022-05-04 |
| [GHSA-g323-fr93-4j3c](https://github.com/advisories/GHSA-g323-fr93-4j3c) (CVE-2022-1473) | HIGH | Resource leakage when decoding certificates and keys | introduced 300.0.0, fixed 300.0.6 | 300.0.6 | 2022-05-04 |
| [GHSA-x3mh-jvjw-3xwx](https://github.com/advisories/GHSA-x3mh-jvjw-3xwx) (CVE-2022-0778) | HIGH | openssl-src's infinite loop in \`BN_mod_sqrt()\` reachable when parsing certificates | introduced 300.0.0, fixed 300.0.5 | 300.0.5 | 2022-03-16 |
| [GHSA-x3mh-jvjw-3xwx](https://github.com/advisories/GHSA-x3mh-jvjw-3xwx) (CVE-2022-0778) | HIGH | openssl-src's infinite loop in \`BN_mod_sqrt()\` reachable when parsing certificates | introduced 0, fixed 111.18.0 | 111.18.0 | 2022-03-16 |
| [GHSA-mmjf-f5jw-w72q](https://github.com/advisories/GHSA-mmjf-f5jw-w72q) (CVE-2021-4044) | HIGH | Invalid handling of \`X509_verify_cert()\` internal errors in libssl | introduced 300.0.0, fixed 300.0.4 | 300.0.4 | 2021-12-15 |
| [GHSA-83mx-573x-5rw9](https://github.com/advisories/GHSA-83mx-573x-5rw9) (CVE-2021-3449) | MODERATE | openssl-src NULL pointer Dereference in signature_algorithms processing | introduced 0, fixed 111.15.0 | 111.15.0 | 2021-08-25 |
| [GHSA-8hfj-xrj2-pm22](https://github.com/advisories/GHSA-8hfj-xrj2-pm22) (CVE-2021-3450) | HIGH | Certificate check bypass in openssl-src | introduced 111.11.0, fixed 111.15.0 | 111.15.0 | 2021-08-25 |
| [GHSA-84rm-qf37-fgc2](https://github.com/advisories/GHSA-84rm-qf37-fgc2) (CVE-2021-23841) | MODERATE | Integer Overflow in openssl-src | introduced 0, fixed 111.14.0 | 111.14.0 | 2021-08-25 |
| [GHSA-qgm6-9472-pwq7](https://github.com/advisories/GHSA-qgm6-9472-pwq7) (CVE-2021-23840) | HIGH | Integer Overflow in openssl-src | introduced 0, fixed 111.14.0 | 111.14.0 | 2021-08-25 |
| [GHSA-jq65-29v4-4x35](https://github.com/advisories/GHSA-jq65-29v4-4x35) (CVE-2020-1967) | HIGH | Null pointer deference in openssl-src | introduced 111.6.0, fixed 111.9.0 | 111.9.0 | 2021-08-25 |
