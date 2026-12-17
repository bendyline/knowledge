---
id: "ghsa-package-npm-jsrsasign"
title: "jsrsasign"
aliases:
  - "npm/jsrsasign"
  - "jsrsasign (npm)"
  - "pkg:npm/jsrsasign"
ghsaPackage:
  ecosystem: "npm"
  name: "jsrsasign"
  advisories: 14
  low: 1
  critical: 4
  high: 7
  moderate: 2
  latest: "2026-03-23"
---

# jsrsasign

Security advisories reviewed by GitHub for the npm package jsrsasign: 14 advisories (4 critical, 7 high, 2 moderate, 1 low), most recently published 2026-03-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=jsrsasign>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-464q-cqxq-xhgr](https://github.com/advisories/GHSA-464q-cqxq-xhgr) (CVE-2026-4603) | LOW | jsrsasign: Division by Zero Allows Invalid JWK Modulus to Cause Deterministic Zero Output in RSA Operations | introduced 0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-5jx8-q4cp-rhh6](https://github.com/advisories/GHSA-5jx8-q4cp-rhh6) (CVE-2026-4599) | CRITICAL | jsrsasign: Incomplete Comparison Allows DSA Private Key Recovery via Biased Nonce Generation | introduced 7.0.0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-8g7p-jf3g-gxcp](https://github.com/advisories/GHSA-8g7p-jf3g-gxcp) (CVE-2026-4598) | HIGH | jsrsasign is vulnerable to DoS through Infinite Loop when processing zero or negative inputs | introduced 0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-8qwj-4jxw-m8jw](https://github.com/advisories/GHSA-8qwj-4jxw-m8jw) (CVE-2026-4602) | HIGH | jsrsasign: Negative Exponent Handling Leads to Signature Verification Bypass | introduced 0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-w8q8-93cx-6h7r](https://github.com/advisories/GHSA-w8q8-93cx-6h7r) (CVE-2026-4601) | HIGH | jsrsasign: Missing cryptographic validation during DSA signing enables private key extraction | introduced 0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-wvqx-v3f6-w8rh](https://github.com/advisories/GHSA-wvqx-v3f6-w8rh) (CVE-2026-4600) | HIGH | jsrsasign: DSA signatures or X.509 certificates can be forged via DSA domain-parameter validation in KJUR.crypto.DSA.setPublic | introduced 0, fixed 11.1.1 | 11.1.1 | 2026-03-23 |
| [GHSA-rh63-9qcf-83gf](https://github.com/advisories/GHSA-rh63-9qcf-83gf) (CVE-2024-21484) | HIGH | Marvin Attack of RSA and RSAOAEP decryption in jsrsasign | introduced 0, fixed 11.0.0 | 11.0.0 | 2024-01-19 |
| [GHSA-3fvg-4v2m-98jf](https://github.com/advisories/GHSA-3fvg-4v2m-98jf) (CVE-2022-25898) | HIGH | JWS and JWT signature validation vulnerability with special characters | introduced 4.8.0, fixed 10.5.25 | 10.5.25 | 2022-06-25 |
| [GHSA-h87q-g2wp-47pj](https://github.com/advisories/GHSA-h87q-g2wp-47pj) | MODERATE | Signatures are mistakenly recognized to be valid in jsrsasign | introduced 0, fixed 10.2.0 | 10.2.0 | 2022-02-09 |
| [GHSA-27fj-mc8w-j9wg](https://github.com/advisories/GHSA-27fj-mc8w-j9wg) (CVE-2021-30246) | CRITICAL | RSA signature validation vulnerability on maleable encoded message in jsrsasign | introduced 0, fixed 10.2.0 | 10.2.0 | 2021-04-16 |
| [GHSA-g753-jx37-7xwh](https://github.com/advisories/GHSA-g753-jx37-7xwh) | MODERATE | ECDSA signature vulnerability of Minerva timing attack in jsrsasign | introduced 4.0.0, fixed 8.0.13 | 8.0.13 | 2020-06-30 |
| [GHSA-p8c3-7rj8-q963](https://github.com/advisories/GHSA-p8c3-7rj8-q963) (CVE-2020-14966) | HIGH | ECDSA signature validation vulnerability by accepting wrong ASN.1 encoding in jsrsasign | introduced 4.0.0, fixed 8.0.19 | 8.0.19 | 2020-06-26 |
| [GHSA-xxxq-chmp-67g4](https://github.com/advisories/GHSA-xxxq-chmp-67g4) (CVE-2020-14967) | CRITICAL | RSA PKCS#1 decryption vulnerability with prepending zeros in jsrsasign | introduced 0, fixed 8.0.18 | 8.0.18 | 2020-06-26 |
| [GHSA-q3gh-5r98-j4h3](https://github.com/advisories/GHSA-q3gh-5r98-j4h3) (CVE-2020-14968) | CRITICAL | RSA-PSS signature validation vulnerability by prepending zeros in jsrsasign | introduced 3.0.0, fixed 8.0.17 | 8.0.17 | 2020-06-26 |
