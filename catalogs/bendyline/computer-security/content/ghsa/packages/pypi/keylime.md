---
id: "ghsa-package-pypi-keylime"
title: "keylime"
aliases:
  - "PyPI/keylime"
  - "keylime (PyPI)"
  - "pkg:pypi/keylime"
ghsaPackage:
  ecosystem: "PyPI"
  name: "keylime"
  advisories: 14
  moderate: 4
  critical: 5
  high: 5
  latest: "2026-05-11"
---

# keylime

Security advisories reviewed by GitHub for the PyPI package keylime: 14 advisories (5 critical, 5 high, 4 moderate), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=keylime>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q8w6-w55c-ccv5](https://github.com/advisories/GHSA-q8w6-w55c-ccv5) (CVE-2026-6420) | MODERATE | Keylime has a hardcoded attestation challenge nonce that allows replay attacks | introduced 7.14.0, fixed 7.14.2 | 7.14.2 | 2026-05-11 |
| [GHSA-wc6p-4gwj-jcr8](https://github.com/advisories/GHSA-wc6p-4gwj-jcr8) (withdrawn) | MODERATE | Duplicate Advisory: Keylime has a hardcoded attestation challenge nonce that allows replay attacks | introduced 7.14.0, fixed 7.14.2 | 7.14.2 | 2026-05-06 |
| [GHSA-4jqp-9qjv-57m2](https://github.com/advisories/GHSA-4jqp-9qjv-57m2) (CVE-2026-1709) | CRITICAL | Keylime Missing Authentication for Critical Function and Improper Authentication | introduced 7.12.0, fixed 7.12.2 | 7.12.2 | 2026-02-06 |
| [GHSA-4jqp-9qjv-57m2](https://github.com/advisories/GHSA-4jqp-9qjv-57m2) (CVE-2026-1709) | CRITICAL | Keylime Missing Authentication for Critical Function and Improper Authentication | introduced 7.13.0, fixed 7.13.1; versions 7.13.0 | 7.13.1 | 2026-02-06 |
| [GHSA-27jc-jmp8-qfw5](https://github.com/advisories/GHSA-27jc-jmp8-qfw5) (withdrawn) | CRITICAL | Duplicate Advisory: Keylime Missing Authentication for Critical Function and Improper Authentication | introduced 7.12.0, fixed 7.12.2 | 7.12.2 | 2026-02-06 |
| [GHSA-27jc-jmp8-qfw5](https://github.com/advisories/GHSA-27jc-jmp8-qfw5) (withdrawn) | CRITICAL | Duplicate Advisory: Keylime Missing Authentication for Critical Function and Improper Authentication | introduced 7.13.0, fixed 7.13.1; versions 7.13.0 | 7.13.1 | 2026-02-06 |
| [GHSA-xh5w-g8gq-r3v9](https://github.com/advisories/GHSA-xh5w-g8gq-r3v9) (CVE-2025-13609) | HIGH | Keylime allows users to register new agents by recycling existing UUIDs when using different TPM devices | introduced 0, fixed 7.13.0 | 7.13.0 | 2025-11-24 |
| [GHSA-9jxq-5x44-gx23](https://github.com/advisories/GHSA-9jxq-5x44-gx23) (CVE-2025-1057) | MODERATE | Keylime registrar is vulnerable to Denial-of-Service attack when updated to version 7.12.0 | introduced 7.12.0, fixed 7.12.1; versions 7.12.0 | 7.12.1 | 2025-02-14 |
| [GHSA-f4r5-q63f-gcww](https://github.com/advisories/GHSA-f4r5-q63f-gcww) (CVE-2023-38201) | HIGH | Keylime registrar and (untrusted) Agent can be bypassed by an attacker | introduced 0, fixed 7.5.0 | 7.5.0 | 2023-09-06 |
| [GHSA-pg75-v6fp-8q59](https://github.com/advisories/GHSA-pg75-v6fp-8q59) (CVE-2023-38200) | HIGH | Keylime's registrar vulnerable to Denial-of-service attack via a single open connection | introduced 0, fixed 7.4.0 | 7.4.0 | 2023-08-01 |
| [GHSA-9gjg-834p-5gvv](https://github.com/advisories/GHSA-9gjg-834p-5gvv) (withdrawn) | HIGH | Duplicate Advisory: Keylime's registrar vulnerable to Denial-of-service attack via a single open connection | introduced 0, fixed 7.4.0 | 7.4.0 | 2023-07-24 |
| [GHSA-g4wg-cfpf-9689](https://github.com/advisories/GHSA-g4wg-cfpf-9689) (CVE-2023-3674) | MODERATE | keylime fails to flag device as untrusted when signature does not validate | introduced 0, fixed 7.2.5 | 7.2.5 | 2023-07-19 |
| [GHSA-hff2-x2j9-gxgv](https://github.com/advisories/GHSA-hff2-x2j9-gxgv) (CVE-2022-3500) | HIGH | Keylime: unhandled exceptions could lead to invalid attestation states | introduced 0, fixed 6.5.1 | 6.5.1 | 2022-10-28 |
| [GHSA-jf66-3q76-h5p5](https://github.com/advisories/GHSA-jf66-3q76-h5p5) (CVE-2022-1053) | CRITICAL | Tenant and Verifier might not use the same registrar data | introduced 0, fixed 6.4.0 | 6.4.0 | 2022-05-05 |
