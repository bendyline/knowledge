---
id: "ghsa-package-pypi-cryptography"
title: "cryptography"
aliases:
  - "PyPI/cryptography"
  - "cryptography (PyPI)"
  - "pkg:pypi/cryptography"
ghsaPackage:
  ecosystem: "PyPI"
  name: "cryptography"
  advisories: 24
  moderate: 7
  high: 12
  low: 5
  latest: "2026-08-03"
---

# cryptography

Security advisories reviewed by GitHub for the PyPI package cryptography: 24 advisories (12 high, 7 moderate, 5 low), most recently published 2026-08-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=cryptography>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m2h6-j472-rp4c](https://github.com/advisories/GHSA-m2h6-j472-rp4c) (CVE-2026-69248) | MODERATE | python-cryptography verifier accepts wildcard DNS names allowing escape from permittedSubtrees | introduced 45.0.0, fixed 49.0.0 | 49.0.0 | 2026-08-03 |
| [GHSA-jwv3-5hgf-82ww](https://github.com/advisories/GHSA-jwv3-5hgf-82ww) (CVE-2026-69249) | HIGH | python-cryptography: Duplicate self-signed intermediates can cause exponential path-building | introduced 42.0.0, fixed 49.0.0 | 49.0.0 | 2026-08-03 |
| [GHSA-g6cj-pr64-35w5](https://github.com/advisories/GHSA-g6cj-pr64-35w5) (CVE-2026-69247) | HIGH | cryptography: PKCS#7 EnvelopedData decryption exposes a Bleichenbacher oracle through distinguishable errors and timing | introduced 44.0.0, fixed 50.0.0 | 50.0.0 | 2026-08-03 |
| [GHSA-537c-gmf6-5ccf](https://github.com/advisories/GHSA-537c-gmf6-5ccf) | HIGH | Vulnerable OpenSSL included in cryptography wheels | introduced 0.5.0, fixed 48.0.1 | 48.0.1 | 2026-06-15 |
| [GHSA-p423-j2cm-9vmq](https://github.com/advisories/GHSA-p423-j2cm-9vmq) (CVE-2026-39892) | MODERATE | Cryptography vulnerable to buffer overflow if non-contiguous buffers were passed to APIs | introduced 45.0.0, fixed 46.0.7 | 46.0.7 | 2026-04-08 |
| [GHSA-m959-cc7f-wv43](https://github.com/advisories/GHSA-m959-cc7f-wv43) (CVE-2026-34073) | LOW | cryptography has incomplete DNS name constraint enforcement on peer names | introduced 0, fixed 46.0.6 | 46.0.6 | 2026-03-27 |
| [GHSA-r6ph-v2qm-q3c2](https://github.com/advisories/GHSA-r6ph-v2qm-q3c2) (CVE-2026-26007) | HIGH | cryptography Vulnerable to a Subgroup Attack Due to Missing Subgroup Validation for SECT Curves | introduced 0, fixed 46.0.5 | 46.0.5 | 2026-02-10 |
| [GHSA-79v4-65xg-pq4g](https://github.com/advisories/GHSA-79v4-65xg-pq4g) (CVE-2024-12797) | LOW | Vulnerable OpenSSL included in cryptography wheels | introduced 42.0.0, fixed 44.0.1 | 44.0.1 | 2025-02-11 |
| [GHSA-h4gh-qq45-vh27](https://github.com/advisories/GHSA-h4gh-qq45-vh27) | MODERATE | pyca/cryptography has a vulnerable OpenSSL included in cryptography wheels | introduced 37.0.0, fixed 43.0.1 | 43.0.1 | 2024-09-03 |
| [GHSA-6vqw-3v5j-54x4](https://github.com/advisories/GHSA-6vqw-3v5j-54x4) (CVE-2024-26130) | HIGH | cryptography NULL pointer dereference with pkcs12.serialize_key_and_certificates when called with a non-matching certificate and private key and an hmac_hash override | introduced 38.0.0, fixed 42.0.4 | 42.0.4 | 2024-02-21 |
| [GHSA-3ww4-gg4f-jr7f](https://github.com/advisories/GHSA-3ww4-gg4f-jr7f) (CVE-2023-50782) | HIGH | Python Cryptography package vulnerable to Bleichenbacher timing oracle attack | introduced 0, fixed 42.0.0 | 42.0.0 | 2024-02-05 |
| [GHSA-9v9h-cgj8-h64p](https://github.com/advisories/GHSA-9v9h-cgj8-h64p) (CVE-2024-0727) | MODERATE | Null pointer dereference in PKCS12 parsing | introduced 0, fixed 42.0.2 | 42.0.2 | 2024-01-26 |
| [GHSA-jfhm-5ghh-2f97](https://github.com/advisories/GHSA-jfhm-5ghh-2f97) (CVE-2023-49083) | MODERATE | cryptography vulnerable to NULL-dereference when loading PKCS7 certificates | introduced 3.1, fixed 41.0.6 | 41.0.6 | 2023-11-28 |
| [GHSA-v8gr-m533-ghj9](https://github.com/advisories/GHSA-v8gr-m533-ghj9) | LOW | Vulnerable OpenSSL included in cryptography wheels | introduced 2.5, fixed 41.0.4 | 41.0.4 | 2023-09-21 |
| [GHSA-jm77-qphf-c4w8](https://github.com/advisories/GHSA-jm77-qphf-c4w8) | LOW | pyca/cryptography's wheels include vulnerable OpenSSL | introduced 0.8, fixed 41.0.3 | 41.0.3 | 2023-08-01 |
| [GHSA-cf7p-gm2m-833m](https://github.com/advisories/GHSA-cf7p-gm2m-833m) (CVE-2023-38325) | HIGH | cryptography mishandles SSH certificates | introduced 40.0.0, fixed 41.0.2 | 41.0.2 | 2023-07-14 |
| [GHSA-5cpq-8wj7-hf2v](https://github.com/advisories/GHSA-5cpq-8wj7-hf2v) | LOW | Vulnerable OpenSSL included in cryptography wheels | introduced 0.5, fixed 41.0.0 | 41.0.0 | 2023-06-02 |
| [GHSA-x4qr-2fvf-3mr5](https://github.com/advisories/GHSA-x4qr-2fvf-3mr5) (CVE-2023-0286) | HIGH | Vulnerable OpenSSL included in cryptography wheels | introduced 0.8.1, fixed 39.0.1 | 39.0.1 | 2023-02-08 |
| [GHSA-w7pp-m8wf-vj6r](https://github.com/advisories/GHSA-w7pp-m8wf-vj6r) (CVE-2023-23931) | MODERATE | Cipher.update_into can corrupt memory if passed an immutable python object as the outbuf | introduced 1.8, fixed 39.0.1 | 39.0.1 | 2023-02-07 |
| [GHSA-39hc-v87j-747x](https://github.com/advisories/GHSA-39hc-v87j-747x) | MODERATE | Vulnerable OpenSSL included in cryptography wheels | introduced 37.0.0, fixed 38.0.3 | 38.0.3 | 2022-11-02 |
| [GHSA-q3cj-2r34-2cwc](https://github.com/advisories/GHSA-q3cj-2r34-2cwc) (CVE-2016-9243) | HIGH | Improper input validation in cryptography | introduced 0, fixed 1.5.3 | 1.5.3 | 2022-05-17 |
| [GHSA-rhm9-p9w5-fwm7](https://github.com/advisories/GHSA-rhm9-p9w5-fwm7) (CVE-2020-36242) | HIGH | PyCA Cryptography symmetrically encrypting large values can lead to integer overflow | introduced 3.1, fixed 3.3.2 | 3.3.2 | 2021-02-10 |
| [GHSA-hggm-jpg3-v476](https://github.com/advisories/GHSA-hggm-jpg3-v476) (CVE-2020-25659) | HIGH | RSA decryption vulnerable to Bleichenbacher timing vulnerability | introduced 0, fixed 3.2 | 3.2 | 2020-10-27 |
| [GHSA-fcf9-3qw3-gxmj](https://github.com/advisories/GHSA-fcf9-3qw3-gxmj) (CVE-2018-10903) | HIGH | PyCA Cryptography vulnerable to GCM tag forgery | introduced 1.9.0, fixed 2.3 | 2.3 | 2018-07-31 |
