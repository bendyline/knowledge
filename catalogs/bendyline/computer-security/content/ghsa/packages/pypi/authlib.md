---
id: "ghsa-package-pypi-authlib"
title: "authlib"
aliases:
  - "PyPI/authlib"
  - "authlib (PyPI)"
  - "pkg:pypi/authlib"
ghsaPackage:
  ecosystem: "PyPI"
  name: "authlib"
  advisories: 22
  moderate: 11
  high: 7
  low: 1
  critical: 3
  latest: "2026-10-27"
---

# authlib

Security advisories reviewed by GitHub for the PyPI package authlib: 22 advisories (3 critical, 7 high, 11 moderate, 1 low), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=authlib>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x4rv-c3wx-4cr8](https://github.com/advisories/GHSA-x4rv-c3wx-4cr8) (CVE-2026-114620) | MODERATE | Authlib: Unvalidated request_uri fetch in JWT-secured authorization request (JAR) leading to SSRF | introduced 1.6.0, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-c5mf-xmp2-59rc](https://github.com/advisories/GHSA-c5mf-xmp2-59rc) (CVE-2026-114617) | MODERATE | Authlib: ID token can disable its own nonce validation via the nonce_supported claim | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-fch4-3c6x-j4gc](https://github.com/advisories/GHSA-fch4-3c6x-j4gc) (CVE-2026-114618) | MODERATE | Authlib: Default JWT bearer grant accepts assertions for the wrong audience | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-q686-2qmg-hqc7](https://github.com/advisories/GHSA-q686-2qmg-hqc7) (CVE-2026-114619) | MODERATE | Authlib: OpenID implicit grant checks raw scope instead of allowed scope before issuing ID tokens | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-7vr2-2fgp-9w7p](../../2026/10/GHSA-7vr2-2fgp-9w7p.md) (CVE-2026-114615) | HIGH | Authlib incomplete algorithm-confusion fix permits HMAC forgery with prefixed public keys | introduced 1.3.1, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-jj7h-c3hg-m23x](https://github.com/advisories/GHSA-jj7h-c3hg-m23x) (CVE-2026-114614) | LOW | Authlib: is_secure_transport() loopback exemption can be bypassed with a userinfo component, allowing cleartext-HTTP URLs to non-loopback hosts | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-10-27 |
| [GHSA-6v38-4h7w-rj9h](../../2026/10/GHSA-6v38-4h7w-rj9h.md) (CVE-2026-96760) | CRITICAL | Authlib: empty signatures validation in JWS JSON deserialization | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-10-27 |
| [GHSA-6m87-8wg6-hh8w](https://github.com/advisories/GHSA-6m87-8wg6-hh8w) (withdrawn) | CRITICAL | Duplicate Advisory: Authlib: empty signatures validation in JWS JSON deserialization | introduced 0 |  | 2026-09-28 |
| [GHSA-w8p2-r796-3vmq](https://github.com/advisories/GHSA-w8p2-r796-3vmq) (CVE-2026-41479) | MODERATE | Authlib OAuth 2.0 has Open Redirect in Authorization API that allows attacker-controlled redirect_uri through unsupported response_type | introduced 0, fixed 1.6.10 | 1.6.10 | 2026-06-08 |
| [GHSA-w8p2-r796-3vmq](https://github.com/advisories/GHSA-w8p2-r796-3vmq) (CVE-2026-41479) | MODERATE | Authlib OAuth 2.0 has Open Redirect in Authorization API that allows attacker-controlled redirect_uri through unsupported response_type | introduced 1.7.0, fixed 1.7.1; versions 1.7.0 | 1.7.1 | 2026-06-08 |
| [GHSA-r95x-qfjj-fjj2](https://github.com/advisories/GHSA-r95x-qfjj-fjj2) (CVE-2026-44681) | MODERATE | Authlib OIDC Implicit/Hybrid Authorization Vulnerable to Open Redirect | introduced 1.7.0, fixed 1.7.1; versions 1.7.0 | 1.7.1 | 2026-05-13 |
| [GHSA-r95x-qfjj-fjj2](https://github.com/advisories/GHSA-r95x-qfjj-fjj2) (CVE-2026-44681) | MODERATE | Authlib OIDC Implicit/Hybrid Authorization Vulnerable to Open Redirect | introduced 0, fixed 1.6.12 | 1.6.12 | 2026-05-13 |
| [GHSA-jj8c-mmj3-mmgv](https://github.com/advisories/GHSA-jj8c-mmj3-mmgv) (CVE-2026-41425) | MODERATE | Authlib: Cross-site request forging when using cache | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-04-16 |
| [GHSA-m344-f55w-2m6j](https://github.com/advisories/GHSA-m344-f55w-2m6j) (CVE-2026-28498) | HIGH | Authlib: Fail-Open Cryptographic Verification in OIDC Hash Binding | introduced 0, fixed 1.6.9 | 1.6.9 | 2026-03-16 |
| [GHSA-7432-952r-cw78](https://github.com/advisories/GHSA-7432-952r-cw78) (CVE-2026-28490) | HIGH | Authlib Vulnerable to JWE RSA1_5 Bleichenbacher Padding Oracle | introduced 0, fixed 1.6.9 | 1.6.9 | 2026-03-16 |
| [GHSA-wvwj-cvrp-7pv5](https://github.com/advisories/GHSA-wvwj-cvrp-7pv5) (CVE-2026-27962) | CRITICAL | Authlib JWS JWK Header Injection: Signature Verification Bypass | introduced 0, fixed 1.6.9 | 1.6.9 | 2026-03-16 |
| [GHSA-7wc2-qxgw-g8gg](https://github.com/advisories/GHSA-7wc2-qxgw-g8gg) (CVE-2026-28802) | HIGH | Authlib: Setting \`alg: none\` and a blank signature appears to bypass signature verification | introduced 1.6.5, fixed 1.6.7 | 1.6.7 | 2026-03-04 |
| [GHSA-fg6f-75jq-6523](https://github.com/advisories/GHSA-fg6f-75jq-6523) (CVE-2025-68158) | MODERATE | Authlib has 1-click Account Takeover vulnerability | introduced 1.0.0, fixed 1.6.6 | 1.6.6 | 2026-01-08 |
| [GHSA-g7f3-828f-7h7m](https://github.com/advisories/GHSA-g7f3-828f-7h7m) (CVE-2025-62706) | MODERATE | Authlib : JWE zip=DEF decompression bomb enables DoS | introduced 0, fixed 1.6.5 | 1.6.5 | 2025-10-10 |
| [GHSA-pq5p-34cr-23v9](https://github.com/advisories/GHSA-pq5p-34cr-23v9) (CVE-2025-61920) | HIGH | Authlib is vulnerable to Denial of Service via Oversized JOSE Segments | introduced 0, fixed 1.6.5 | 1.6.5 | 2025-10-10 |
| [GHSA-9ggr-2464-2j32](https://github.com/advisories/GHSA-9ggr-2464-2j32) (CVE-2025-59420) | HIGH | Authlib: JWS/JWT accepts unknown crit headers (RFC violation → possible authz bypass) | introduced 0, fixed 1.6.4 | 1.6.4 | 2025-09-22 |
| [GHSA-5357-c2jx-v7qh](https://github.com/advisories/GHSA-5357-c2jx-v7qh) (CVE-2024-37568) | HIGH | Authlib has algorithm confusion with asymmetric public keys | introduced 0, fixed 1.3.1 | 1.3.1 | 2024-06-09 |
