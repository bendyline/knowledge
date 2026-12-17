---
id: "ghsa-82w8-65qw-gch6"
title: "GHSA-82w8-65qw-gch6: ALTCHA PHP: verifySolution bypasses HMAC signature check when challenge signature is absent"
aliases:
  - "GHSA-82w8-65qw-gch6"
  - "CVE-2026-71481"
order: 79738881
ghsa:
  id: "GHSA-82w8-65qw-gch6"
  severity: "HIGH"
  published: "2026-11-18T20:48:18Z"
  modified: "2026-11-18T20:48:18Z"
  ecosystems:
    - "Packagist"
  packages:
    - "altcha-org/altcha"
  cwes:
    - "CWE-347"
---

# GHSA-82w8-65qw-gch6: ALTCHA PHP: verifySolution bypasses HMAC signature check when challenge signature is absent

| Field | Value |
| --- | --- |
| Advisory | GHSA-82w8-65qw-gch6 |
| Aliases | CVE-2026-71481 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-18T20:48:18Z |
| Modified | 2026-11-18T20:48:18Z |
| Reviewed by GitHub | 2026-11-18T20:48:18Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | altcha-org/altcha | introduced 2.0.0, fixed 2.0.3 |  |

## Details

In altcha-org/altcha v2, the verifySolution method skips HMAC signature verification when the signature field is absent from the challenge payload, even when hmacSignatureSecret is configured.

An attacker who strips the signature key from the challenge JSON passes the condition as false, bypassing tamper-detection entirely. The PoW solution check then runs against unverified parameters — allowing an attacker to self-issue a low-difficulty challenge, solve it trivially, and submit a payload that verifies as true.

Impact:
Complete CAPTCHA bypass on any deployment that sets hmacSignatureSecret (the recommended production configuration).

Fix:
The check was split so that a missing signature is explicitly rejected when a secret is configured.

## References

- WEB: <https://github.com/altcha-org/altcha-lib-php/security/advisories/GHSA-82w8-65qw-gch6>
- WEB: <https://github.com/altcha-org/altcha-lib-php/commit/8b02ad2c9b82998613bac4d093517d457061cbbe>
- PACKAGE: <https://github.com/altcha-org/altcha-lib-php>
- WEB: <https://github.com/altcha-org/altcha-lib-php/releases/tag/v2.0.3>
