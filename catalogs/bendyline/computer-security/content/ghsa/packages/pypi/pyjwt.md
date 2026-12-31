---
id: "ghsa-package-pypi-pyjwt"
title: "pyjwt"
aliases:
  - "PyPI/pyjwt"
  - "pyjwt (PyPI)"
  - "pkg:pypi/pyjwt"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pyjwt"
  advisories: 10
  high: 5
  moderate: 4
  low: 1
  latest: "2026-10-22"
---

# pyjwt

Security advisories reviewed by GitHub for the PyPI package pyjwt: 10 advisories (5 high, 4 moderate, 1 low), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pyjwt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pxh4-856f-4h89](../../2026/10/GHSA-pxh4-856f-4h89.md) | HIGH | PyJWT: HS256/384/512 verify accepts empty HMAC key via oct JWK (PyJWK/PyJWKClient) enabling token forgery | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-10-22 |
| [GHSA-jwrc-g2q2-pq5p](https://github.com/advisories/GHSA-jwrc-g2q2-pq5p) (CVE-2026-102270) | MODERATE | PyJWT: ReDoS vulnerability when calling the \`is_pem_format\` function. | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-09-30 |
| [GHSA-p4g4-x82p-q773](https://github.com/advisories/GHSA-p4g4-x82p-q773) (CVE-2026-102271) | HIGH | PyJWT: Public keys in DER form are accepted as HMAC secrets, bypassing the CVE-2022-29217 guard | introduced 2.4.0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-2gx3-rcp4-g85q](https://github.com/advisories/GHSA-2gx3-rcp4-g85q) (CVE-2026-101917) | MODERATE | PyJWT: PyJWKClient still amplifies unauthenticated JWKS fetches on unknown kid values (incomplete fix of CVE-2026-48524) | introduced 0, fixed 2.14.0 | 2.14.0 | 2026-09-29 |
| [GHSA-w7vc-732c-9m39](https://github.com/advisories/GHSA-w7vc-732c-9m39) (CVE-2026-48525) | MODERATE | PyJWT: Unauthenticated DoS via unbounded Base64URL decoding of unused payload segment in b64=false detached JWS | introduced 2.8.0, fixed 2.13.0 | 2.13.0 | 2026-06-15 |
| [GHSA-xgmm-8j9v-c9wx](https://github.com/advisories/GHSA-xgmm-8j9v-c9wx) (CVE-2026-48526) | HIGH | PyJWT: Public-key JWK accepted as HMAC secret enables forged HS256 tokens when mixed families are allowed | introduced 0, fixed 2.13.0 | 2.13.0 | 2026-06-15 |
| [GHSA-jq35-7prp-9v3f](https://github.com/advisories/GHSA-jq35-7prp-9v3f) (CVE-2026-48523) | MODERATE | PyJWT: Algorithm allow-list bypass when decoding with \`PyJWK\` / \`PyJWKClient\` keys | introduced 2.9.0, fixed 2.13.0 | 2.13.0 | 2026-06-15 |
| [GHSA-fhv5-28vv-h8m8](https://github.com/advisories/GHSA-fhv5-28vv-h8m8) (CVE-2026-48524) | LOW | PyJWKClient unbounded JWKS endpoint requests via attacker-controlled kid values (DoS) | introduced 2.0.0, fixed 2.13.0 | 2.13.0 | 2026-06-15 |
| [GHSA-ffqj-6fqr-9h24](https://github.com/advisories/GHSA-ffqj-6fqr-9h24) (CVE-2022-29217) | HIGH | Key confusion through non-blocklisted public key formats | introduced 1.5.0, fixed 2.4.0 | 2.4.0 | 2022-05-24 |
| [GHSA-r9jw-mwhq-wp62](https://github.com/advisories/GHSA-r9jw-mwhq-wp62) (CVE-2017-11424) | HIGH | PyJWT vulnerable to key confusion attacks | introduced 0, fixed 1.5.1 | 1.5.1 | 2022-05-13 |
