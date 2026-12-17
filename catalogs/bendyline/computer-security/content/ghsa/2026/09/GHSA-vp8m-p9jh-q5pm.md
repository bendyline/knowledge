---
id: "ghsa-vp8m-p9jh-q5pm"
title: "GHSA-vp8m-p9jh-q5pm: undici vulnerable to cross-origin cache poisoning via missing origin isolation in interceptors"
aliases:
  - "GHSA-vp8m-p9jh-q5pm"
  - "CVE-2026-85152"
order: 79739070
ghsa:
  id: "GHSA-vp8m-p9jh-q5pm"
  severity: "HIGH"
  published: "2026-09-29T18:15:13Z"
  modified: "2026-09-29T18:15:13Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-346"
---

# GHSA-vp8m-p9jh-q5pm: undici vulnerable to cross-origin cache poisoning via missing origin isolation in interceptors

| Field | Value |
| --- | --- |
| Advisory | GHSA-vp8m-p9jh-q5pm |
| Aliases | CVE-2026-85152 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html) |
| Published | 2026-09-29T18:15:13Z |
| Modified | 2026-09-29T18:15:13Z |
| Reviewed by GitHub | 2026-09-29T18:15:13Z |
| Published by NVD | 2026-09-04T17:17:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 8.10.0, fixed 8.10.2 |  |

## Details

#### Impact

When `interceptors.cache()` or `interceptors.deduplicate()` is used with a dispatcher that does not carry a single authoritative origin, or when a request supplies its own `origin`, undici builds the cache and deduplication keys without the actual destination origin. If a cache store or interceptor instance is shared across more than one origin, otherwise-identical requests to different origins are keyed together.

An attacker who controls the response from one origin can then have that response returned for a request to a different, trusted origin when the method, path, and relevant headers match. This allows cross-origin information disclosure and persistent cache poisoning, including chains such as JWKS cache poisoning where a token signed with an attacker-held key is accepted as belonging to a trusted issuer.

Applications that share `interceptors.cache()` or `interceptors.deduplicate()` state across origins are affected. An `Agent` is not affected, because its dispatch options include the request origin.

This was introduced in undici 8.10.0 and affects 8.10.0 and 8.10.1.

#### Patches

Upgrade to undici v8.10.2.

#### Workarounds

Use a separate cache store and a separate interceptor instance for each origin, and do not share them across origins.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-vp8m-p9jh-q5pm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85152>
- WEB: <https://github.com/nodejs/undici/commit/caf6194d3dae989b731ed87ab85f182befe5eb80>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.10.2>
