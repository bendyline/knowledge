---
id: "ghsa-9q9j-q6p8-xq58"
title: "GHSA-9q9j-q6p8-xq58: fastify vulnerable to header validation bypass via incomplete schema case normalization"
aliases:
  - "GHSA-9q9j-q6p8-xq58"
  - "CVE-2026-84428"
order: 79739069
ghsa:
  id: "GHSA-9q9j-q6p8-xq58"
  severity: "HIGH"
  published: "2026-09-30T23:44:27Z"
  modified: "2026-09-30T23:44:27Z"
  ecosystems:
    - "npm"
  packages:
    - "fastify"
  cwes:
    - "CWE-178"
---

# GHSA-9q9j-q6p8-xq58: fastify vulnerable to header validation bypass via incomplete schema case normalization

| Field | Value |
| --- | --- |
| Advisory | GHSA-9q9j-q6p8-xq58 |
| Aliases | CVE-2026-84428 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-178](https://cwe.mitre.org/data/definitions/178.html) |
| Published | 2026-09-30T23:44:27Z |
| Modified | 2026-09-30T23:44:27Z |
| Reviewed by GitHub | 2026-09-30T23:44:27Z |
| Published by NVD | 2026-09-04T11:17:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | fastify | introduced 0, fixed 5.12.2 |  |

## Details

##### Impact

Fastify lowercases header-schema property names before compiling the schema, because Node.js stores request header names in lowercase. That normalization was incomplete: it lowercased only top-level `properties` keys and the root `required` array, and did not lowercase the JSON Schema Draft 7 `dependencies` keyword (its trigger keys and dependent property names) or names in nested subschemas. As a result, a header schema that uses `dependencies` to require one header when another is present (for example `X-Admin` requiring `X-Admin-Token`) never matches the lowercased request headers, so the dependency assertion is silently skipped. An unauthenticated remote client can send the header that activates a privileged path while omitting the header the dependency was meant to require, bypassing a schema-enforced security control. The header schema is idiomatic, valid JSON Schema Draft 7, and no custom validator, malformed request, or misconfiguration is required.

##### Patches

Header-schema names are now normalized across all schema positions (`properties`, `required`, `dependencies`, `dependentRequired`, `dependentSchemas`, and nested subschemas). Patched in fastify `5.12.2`. The fix is also included in the `6.0.0` release. Header schemas referenced through an external shared `$ref` (registered with `addSchema`) are not reached by this normalization and now emit an `FSTSEC002` startup warning; inline the header schema to keep case-insensitive assertions in effect.

##### Workarounds

If upgrading is not immediately possible, write header-schema names in lowercase so the `dependencies` and other case-sensitive assertions match Node's lowercased request headers, or enforce the cross-header requirement in an `onRequest` or `preValidation` hook instead of the schema.

## References

- WEB: <https://github.com/fastify/fastify/security/advisories/GHSA-9q9j-q6p8-xq58>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84428>
- WEB: <https://github.com/fastify/fastify/commit/179619c8e99d54924309b9933402151ef9af37e0>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fastify>
- WEB: <https://github.com/fastify/fastify/releases/tag/v5.12.2>
