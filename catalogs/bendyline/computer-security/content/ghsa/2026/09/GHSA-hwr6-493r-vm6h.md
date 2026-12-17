---
id: "ghsa-hwr6-493r-vm6h"
title: "GHSA-hwr6-493r-vm6h: fastify vulnerable to request validation bypass via skipped boolean false schemas"
aliases:
  - "GHSA-hwr6-493r-vm6h"
  - "CVE-2026-84469"
order: 79739069
ghsa:
  id: "GHSA-hwr6-493r-vm6h"
  severity: "HIGH"
  published: "2026-09-30T23:44:58Z"
  modified: "2026-09-30T23:44:58Z"
  ecosystems:
    - "npm"
  packages:
    - "fastify"
  cwes:
    - "CWE-20"
---

# GHSA-hwr6-493r-vm6h: fastify vulnerable to request validation bypass via skipped boolean false schemas

| Field | Value |
| --- | --- |
| Advisory | GHSA-hwr6-493r-vm6h |
| Aliases | CVE-2026-84469 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-09-30T23:44:58Z |
| Modified | 2026-09-30T23:44:58Z |
| Reviewed by GitHub | 2026-09-30T23:44:58Z |
| Published by NVD | 2026-09-04T10:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | fastify | introduced 0, fixed 5.12.2 |  |

## Details

##### Impact

Fastify decided whether to validate a request part by checking its schema for JavaScript truthiness. JSON Schema Draft 7 defines the boolean `false` as a valid schema that rejects every instance, but because `false` is falsy, a route that set `body`, `querystring`, `params`, or `headers` to `false` had that part left uncompiled: no validator was attached and the request reached the handler. An application that used `false` as a deny-all schema to make a route unreachable was therefore fully bypassed, and an unauthenticated remote client could reach the handler with any input. The same applied to the documented `query` alias for `querystring`. This is a complete bypass rather than a weak-schema issue, since `false` is the strongest JSON Schema assertion and must always fail.

##### Patches

Request-part schemas are now selected by an explicit presence check rather than truthiness, so a boolean `false` (or `true`) schema is compiled and enforced, including through the `query` alias. Patched in fastify `5.12.2`. The fix is also included in the `6.0.0` release.

##### Workarounds

If upgrading is not immediately possible, express a deny-all request schema with an always-failing object schema instead of the boolean `false` (for example `{ "not": {} }`), or reject the request in an `onRequest` hook.

## References

- WEB: <https://github.com/fastify/fastify/security/advisories/GHSA-hwr6-493r-vm6h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84469>
- WEB: <https://github.com/fastify/fastify/commit/7de6e81697778f9f41bd327a3b1c5c9a0d9637b4>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fastify>
- WEB: <https://github.com/fastify/fastify/releases/tag/v5.12.2>
