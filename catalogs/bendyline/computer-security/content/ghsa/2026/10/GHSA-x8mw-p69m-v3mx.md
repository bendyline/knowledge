---
id: "ghsa-x8mw-p69m-v3mx"
title: "GHSA-x8mw-p69m-v3mx: @fastify/busboy vulnerable to Denial of Service via prototype-named multipart part header"
aliases:
  - "GHSA-x8mw-p69m-v3mx"
  - "CVE-2026-19481"
order: 79738997
ghsa:
  id: "GHSA-x8mw-p69m-v3mx"
  severity: "HIGH"
  published: "2026-10-02T23:16:36Z"
  modified: "2026-10-02T23:16:36Z"
  ecosystems:
    - "npm"
  packages:
    - "@fastify/busboy"
  cwes:
    - "CWE-754"
---

# GHSA-x8mw-p69m-v3mx: @fastify/busboy vulnerable to Denial of Service via prototype-named multipart part header

| Field | Value |
| --- | --- |
| Advisory | GHSA-x8mw-p69m-v3mx |
| Aliases | CVE-2026-19481 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-754](https://cwe.mitre.org/data/definitions/754.html) |
| Published | 2026-10-02T23:16:36Z |
| Modified | 2026-10-02T23:16:36Z |
| Reviewed by GitHub | 2026-10-02T23:16:36Z |
| Published by NVD | 2026-08-13T09:17:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @fastify/busboy | introduced 1.0.0, fixed 3.2.1 |  |

## Details

##### Impact

Versions of `@fastify/busboy` from 1.0.0 and prior to 3.2.1 are vulnerable to a Denial of Service. The multipart header parser stores part-header names on a plain JavaScript object, so a part header named `__proto__` or `constructor` resolves to an inherited value that is not an array, and the parser throws `TypeError: this.header[h].push is not a function`. Through the documented `req.pipe(busboy)` integration this surfaces as an `error` event, while direct `write()`/`end()` usage throws synchronously and can terminate the Node.js process if uncaught. The parser runs before application middleware, so any unauthenticated client that can submit multipart/form-data is affected.

##### Patches

Fixed in version 3.2.1.

##### Workarounds

Attach an `error` listener to the Busboy stream so the parser failure is handled rather than crashing the process, and wrap direct `write()`/`end()` calls in a try/catch. Upgrading to 3.2.1 removes the failure entirely.

## References

- WEB: <https://github.com/fastify/busboy/security/advisories/GHSA-x8mw-p69m-v3mx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-19481>
- WEB: <https://github.com/fastify/busboy/commit/957a24b66d5915e6d0a6ac988c9dbcee86373e9b>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/busboy>
- WEB: <https://github.com/fastify/busboy/releases/tag/v3.2.1>
