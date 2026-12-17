---
id: "ghsa-667r-xxjv-c9mm"
title: "GHSA-667r-xxjv-c9mm: fastify vulnerable to request body replacement via an async validation result collision"
aliases:
  - "GHSA-667r-xxjv-c9mm"
  - "CVE-2026-84504"
order: 79739069
ghsa:
  id: "GHSA-667r-xxjv-c9mm"
  severity: "HIGH"
  published: "2026-09-30T23:45:45Z"
  modified: "2026-09-30T23:45:45Z"
  ecosystems:
    - "npm"
  packages:
    - "fastify"
  cwes:
    - "CWE-20"
---

# GHSA-667r-xxjv-c9mm: fastify vulnerable to request body replacement via an async validation result collision

| Field | Value |
| --- | --- |
| Advisory | GHSA-667r-xxjv-c9mm |
| Aliases | CVE-2026-84504 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-09-30T23:45:45Z |
| Modified | 2026-09-30T23:45:45Z |
| Reviewed by GitHub | 2026-09-30T23:45:45Z |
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

Fastify runs a route's validator and, for a result shaped like `{ value, error }`, unwraps it: an `error` becomes a validation failure and `value` replaces the request part. This convention is intended for synchronous custom compilers (for example Joi). A JSON Schema `$async` validator, however, resolves with the validated data itself, so Fastify applied the same unwrapping to it. If a request part validated by an `$async` schema contains a `value` property, Fastify replaced the whole request part with that nested value before the handler ran, so a `value` or `error` property in the payload was attacker-controlled. An application that dispatches operations from the validated request body could then act on data that never satisfied the route schema, leading to unauthorized state changes or disclosure. Reaching the vulnerable path requires the route to use an `$async` request schema.

##### Patches

Fastify no longer treats an asynchronous validation result as a `{ value, error }` wrapper: an async validator's resolved value is used only to determine pass or fail, and it can no longer replace the request part or inject an error. The synchronous custom-compiler contract is unchanged. Patched in fastify `5.12.2` and `6.0.0`.

##### Workarounds

If upgrading is not immediately possible, avoid `$async` request schemas, or perform the security-sensitive check in an `onRequest` or `preHandler` hook rather than relying on the schema-validated request part. Custom async validator compilers should signal failure by throwing (rejecting) rather than returning an `{ error }` object.

## References

- WEB: <https://github.com/fastify/fastify/security/advisories/GHSA-667r-xxjv-c9mm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84504>
- WEB: <https://github.com/fastify/fastify/commit/f02d8d4ab1ab208f10819c4dc213595b06497833>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fastify>
- WEB: <https://github.com/fastify/fastify/releases/tag/v5.12.2>
