---
id: "ghsa-f9x3-7vq9-cph6"
title: "GHSA-f9x3-7vq9-cph6: Laravel TokenGuard authentication bypass through non-string API credentials"
aliases:
  - "GHSA-f9x3-7vq9-cph6"
  - "CVE-2026-114509"
order: 79738976
ghsa:
  id: "GHSA-f9x3-7vq9-cph6"
  severity: "CRITICAL"
  published: "2026-10-23T21:50:27Z"
  modified: "2026-11-10T19:03:11Z"
  ecosystems:
    - "Packagist"
  packages:
    - "laravel/framework"
  cwes:
    - "CWE-1287"
    - "CWE-287"
---

# GHSA-f9x3-7vq9-cph6: Laravel TokenGuard authentication bypass through non-string API credentials

| Field | Value |
| --- | --- |
| Advisory | GHSA-f9x3-7vq9-cph6 |
| Aliases | CVE-2026-114509 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1287](https://cwe.mitre.org/data/definitions/1287.html), [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-10-23T21:50:27Z |
| Modified | 2026-11-10T19:03:11Z |
| Reviewed by GitHub | 2026-10-23T21:50:27Z |
| Published by NVD | 2026-10-21T22:16:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | laravel/framework | introduced 13.0.0, fixed 13.27.0 |  |
| Packagist | laravel/framework | introduced 12.0.0, fixed 12.68.0 |  |
| Packagist | laravel/framework | introduced 11.0.0, fixed 11.56.1 |  |
| Packagist | laravel/framework | introduced 0, fixed 10.50.4 |  |

## Details

Laravel's built-in TokenGuard, **when configured with a standard token-based API guard**, may be bypassed to authenticate as an arbitrary existing user without knowledge of their valid API token. 

**Under certain database configurations (MySQL/MariaDB)** an attacker can submit a specially crafted, non-string credential value that is mishandled during the authentication lookup, causing the underlying query to match an unintended user record rather than failing authentication as expected.

##### Impact
An unauthenticated attacker may authenticate as another user without possessing that user's API token, leading to authentication bypass and account takeover on any route protected by the affected guard.

## References

- WEB: <https://github.com/laravel/framework/security/advisories/GHSA-f9x3-7vq9-cph6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114509>
- WEB: <https://github.com/laravel/framework/commit/47781ee0cc09940c2d706623160e14d7c6eb6b36>
- WEB: <https://github.com/laravel/framework/commit/5056ca53797eed9244749695c3bb3f015a38415c>
- WEB: <https://github.com/laravel/framework/commit/8dbb08bccac1be095dba4a9d259a419620f1e8a5>
- WEB: <https://github.com/laravel/framework/commit/9b21ce0a9bb2b2599978bc0b0df4abea952ad31c>
- PACKAGE: <https://github.com/laravel/framework>
- WEB: <https://github.com/laravel/framework/releases/tag/v10.50.4>
- WEB: <https://github.com/laravel/framework/releases/tag/v11.56.1>
- WEB: <https://github.com/laravel/framework/releases/tag/v12.68.0>
- WEB: <https://github.com/laravel/framework/releases/tag/v13.27.0>
