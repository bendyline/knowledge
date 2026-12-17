---
id: "ghsa-package-crates-io-openssl"
title: "openssl"
aliases:
  - "crates.io/openssl"
  - "openssl (crates.io)"
  - "pkg:cargo/openssl"
ghsaPackage:
  ecosystem: "crates.io"
  name: "openssl"
  advisories: 19
  moderate: 9
  high: 8
  low: 1
  critical: 1
  latest: "2026-05-19"
---

# openssl

Security advisories reviewed by GitHub for the crates.io package openssl: 19 advisories (1 critical, 8 high, 9 moderate, 1 low), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=openssl>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-phqj-4mhp-q6mq](https://github.com/advisories/GHSA-phqj-4mhp-q6mq) (CVE-2026-45784) | MODERATE | rust-openssl: Potential out-of-bounds write in \`CipherCtxRef:\:cipher_update_inplace\` for AES-KW-PAD ciphers | introduced 0.10.50, fixed 0.10.80 | 0.10.80 | 2026-05-19 |
| [GHSA-xv59-967r-8726](https://github.com/advisories/GHSA-xv59-967r-8726) (CVE-2026-44662) | MODERATE | rust-openssl vulnerable to heap buffer overflow when encrypting with AES key-wrap-with-padding | introduced 0.10.0, fixed 0.10.79 | 0.10.79 | 2026-05-07 |
| [GHSA-xp3w-r5p5-63rr](https://github.com/advisories/GHSA-xp3w-r5p5-63rr) (CVE-2026-42327) | HIGH | rust-openssl has undefined behavior in X509Ref:\:ocsp_responders for certificates with non-UTF-8 OCSP URLs | introduced 0.9.7, fixed 0.10.79 | 0.10.79 | 2026-05-05 |
| [GHSA-pqf5-4pqq-29f5](https://github.com/advisories/GHSA-pqf5-4pqq-29f5) (CVE-2026-41676) | HIGH | rust-openssl: Deriver:\:derive and PkeyCtxRef:\:derive can overflow short buffers on OpenSSL 1.1.1 | introduced 0.9.27, fixed 0.10.78 | 0.10.78 | 2026-04-22 |
| [GHSA-xmgf-hq76-4vx2](https://github.com/advisories/GHSA-xmgf-hq76-4vx2) (CVE-2026-41677) | LOW | rust-opennssl has an Out-of-bounds read in PEM password callback when returning an oversized length | introduced 0.9.0, fixed 0.10.78 | 0.10.78 | 2026-04-22 |
| [GHSA-8c75-8mhr-p7r9](https://github.com/advisories/GHSA-8c75-8mhr-p7r9) (CVE-2026-41678) | HIGH | rust-openssl has incorrect bounds assertion in aes key wrap | introduced 0.10.24, fixed 0.10.78 | 0.10.78 | 2026-04-22 |
| [GHSA-ghm9-cr32-g9qj](https://github.com/advisories/GHSA-ghm9-cr32-g9qj) (CVE-2026-41681) | HIGH | rust-openssl: rustMdCtxRef:\:digest_final() writes past caller buffer with no length check | introduced 0.10.39, fixed 0.10.78 | 0.10.78 | 2026-04-22 |
| [GHSA-hppc-g8h3-xhp3](https://github.com/advisories/GHSA-hppc-g8h3-xhp3) (CVE-2026-41898) | HIGH | rust-openssl: Unchecked callback length in PSK/cookie trampolines leaks adjacent memory to peer | introduced 0.9.24, fixed 0.10.78 | 0.10.78 | 2026-04-22 |
| [GHSA-gw89-822v-8v8g](https://github.com/advisories/GHSA-gw89-822v-8v8g) (withdrawn) | MODERATE | Duplicate Advisory: \`openssl\` \`X509VerifyParamRef:\:set_host\` buffer over-read | introduced 0.10.0, fixed 0.10.55 | 0.10.55 | 2025-07-28 |
| [GHSA-4fcv-w3qc-ppgg](https://github.com/advisories/GHSA-4fcv-w3qc-ppgg) | MODERATE | rust-openssl Use-After-Free in \`Md:\:fetch\` and \`Cipher:\:fetch\` | introduced 0.10.39, fixed 0.10.72 | 0.10.72 | 2025-04-04 |
| [GHSA-rpmj-rpgj-qmpm](https://github.com/advisories/GHSA-rpmj-rpgj-qmpm) (CVE-2025-24898) | MODERATE | rust-openssl ssl:\:select_next_proto use after free | introduced 0.10.0, fixed 0.10.70 | 0.10.70 | 2025-02-03 |
| [GHSA-q445-7m23-qrmw](https://github.com/advisories/GHSA-q445-7m23-qrmw) | MODERATE | openssl's \`MemBio:\:get_buf\` has undefined behavior with empty buffers | introduced 0, fixed 0.10.66 | 0.10.66 | 2024-07-22 |
| [GHSA-xphf-cx8h-7q9g](https://github.com/advisories/GHSA-xphf-cx8h-7q9g) | MODERATE | \`openssl\` \`X509StoreRef:\:objects\` is unsound | introduced 0.10.29, fixed 0.10.60 | 0.10.60 | 2023-11-28 |
| [GHSA-xcf7-rvmh-g6q4](https://github.com/advisories/GHSA-xcf7-rvmh-g6q4) (CVE-2023-53159) | MODERATE | \`openssl\` \`X509VerifyParamRef:\:set_host\` buffer over-read | introduced 0.10.0, fixed 0.10.55 | 0.10.55 | 2023-06-21 |
| [GHSA-3gxf-9r58-2ghg](https://github.com/advisories/GHSA-3gxf-9r58-2ghg) | MODERATE | \`openssl\` \`X509NameBuilder:\:build\` returned object is not thread safe | introduced 0.9.7, fixed 0.10.48 | 0.10.48 | 2023-03-24 |
| [GHSA-9qwg-crg9-m2vc](https://github.com/advisories/GHSA-9qwg-crg9-m2vc) | HIGH | \`openssl\` \`SubjectAlternativeName\` and \`ExtendedKeyUsage:\:other\` allow arbitrary file read | introduced 0.9.7, fixed 0.10.48 | 0.10.48 | 2023-03-24 |
| [GHSA-6hcf-g6gr-hhcr](https://github.com/advisories/GHSA-6hcf-g6gr-hhcr) | HIGH | \`openssl\` \`X509Extension:\:new\` and \`X509Extension:\:new_nid\` null pointer dereference | introduced 0.9.7, fixed 0.10.48 | 0.10.48 | 2023-03-24 |
| [GHSA-xjxc-vfw2-cg96](https://github.com/advisories/GHSA-xjxc-vfw2-cg96) (CVE-2018-20997) | CRITICAL | Use after free in openssl | introduced 0.10.8, fixed 0.10.9 | 0.10.9 | 2021-08-25 |
| [GHSA-34p9-f4q3-c4r7](https://github.com/advisories/GHSA-34p9-f4q3-c4r7) (CVE-2016-10931) | HIGH | Improper Certificate Validation in openssl | introduced 0, fixed 0.9.0 | 0.9.0 | 2021-08-25 |
