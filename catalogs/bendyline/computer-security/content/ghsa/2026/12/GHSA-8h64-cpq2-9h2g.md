---
id: "ghsa-8h64-cpq2-9h2g"
title: "GHSA-8h64-cpq2-9h2g: Laravel: Denial of service via crafted JSON request body"
aliases:
  - "GHSA-8h64-cpq2-9h2g"
  - "CVE-2026-142612"
order: 79738796
ghsa:
  id: "GHSA-8h64-cpq2-9h2g"
  severity: "HIGH"
  published: "2026-12-03T00:09:18Z"
  modified: "2026-12-03T00:09:18Z"
  ecosystems:
    - "Packagist"
  packages:
    - "laravel/framework"
  cwes:
    - "CWE-770"
---

# GHSA-8h64-cpq2-9h2g: Laravel: Denial of service via crafted JSON request body

| Field | Value |
| --- | --- |
| Advisory | GHSA-8h64-cpq2-9h2g |
| Aliases | CVE-2026-142612 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-03T00:09:18Z |
| Modified | 2026-12-03T00:09:18Z |
| Reviewed by GitHub | 2026-12-03T00:09:18Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | laravel/framework | introduced 13.0.0, fixed 13.38.0 |  |
| Packagist | laravel/framework | introduced 0, fixed 12.74.0 |  |

## Details

A specially crafted JSON request of ordinary size can make a Laravel application use far too much CPU and memory while it handles the request. An unauthenticated attacker can send a small number of these requests at once to use up every PHP worker and take the application offline.

## References

- WEB: <https://github.com/laravel/framework/security/advisories/GHSA-8h64-cpq2-9h2g>
- WEB: <https://github.com/laravel/framework/pull/62582>
- WEB: <https://github.com/laravel/framework/commit/1b8b12d30748af0a1924d61a8061dd4336479459>
- WEB: <https://github.com/laravel/framework/commit/b7f41a9ca787edd345f3841d56a7397702b11ef9>
- PACKAGE: <https://github.com/laravel/framework>
- WEB: <https://github.com/laravel/framework/releases/tag/v12.74.0>
- WEB: <https://github.com/laravel/framework/releases/tag/v13.38.0>
