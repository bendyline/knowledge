---
id: "ghsa-p68q-wchp-6fh7"
title: "GHSA-p68q-wchp-6fh7: fastify vulnerable to authentication bypass via malformed URLs reaching encapsulated not-found handlers"
aliases:
  - "GHSA-p68q-wchp-6fh7"
  - "CVE-2026-76169"
order: 79739069
ghsa:
  id: "GHSA-p68q-wchp-6fh7"
  severity: "HIGH"
  published: "2026-09-30T23:45:34Z"
  modified: "2026-09-30T23:45:34Z"
  ecosystems:
    - "npm"
  packages:
    - "fastify"
  cwes:
    - "CWE-288"
---

# GHSA-p68q-wchp-6fh7: fastify vulnerable to authentication bypass via malformed URLs reaching encapsulated not-found handlers

| Field | Value |
| --- | --- |
| Advisory | GHSA-p68q-wchp-6fh7 |
| Aliases | CVE-2026-76169 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-288](https://cwe.mitre.org/data/definitions/288.html) |
| Published | 2026-09-30T23:45:34Z |
| Modified | 2026-09-30T23:45:34Z |
| Reviewed by GitHub | 2026-09-30T23:45:34Z |
| Published by NVD | 2026-09-04T10:17:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | fastify | introduced 4.0.0, fixed 5.12.2 |  |

## Details

##### Impact

Fastify routes a malformed URL under one plugin prefix to the custom not-found handler of a different sibling plugin, invoking the handler registered last and skipping the `preHandler` declared in its `setNotFoundHandler()`. When the request method has no route in the main router, a malformed request target reaches Fastify's internal not-found router before URL decoding and is dispatched through a single shared handler pointer, regardless of prefix and without the normal request lifecycle. An unauthenticated request to a public prefix can therefore reach an authentication-protected not-found handler registered under a different prefix and receive its full response, breaking prefix encapsulation and bypassing the authentication hook. Applications whose private or tenant fallbacks return protected data from a not-found handler are affected.

##### Patches

Patched in fastify 5.12.2. Malformed URLs are now routed through the configured `onBadUrl` and `onMaxParamLength` handlers so they fail closed before any application not-found handler runs, and the shared not-found handler pointer has been removed.

##### Workarounds

Reject malformed request targets before they reach the application, for example at an upstream proxy or gateway, and do not rely on a not-found handler to serve protected data. A global `onRequest` authentication hook does not mitigate this, because the malformed-URL path skips it.

## References

- WEB: <https://github.com/fastify/fastify/security/advisories/GHSA-p68q-wchp-6fh7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76169>
- WEB: <https://github.com/fastify/fastify/commit/93c239a380f3f2778bb7565fcdf777e91cfe1fbc>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fastify>
- WEB: <https://github.com/fastify/fastify/releases/tag/v5.12.2>
