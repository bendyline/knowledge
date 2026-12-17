---
id: "ghsa-v49j-62m6-pgrr"
title: "GHSA-v49j-62m6-pgrr: Payload: SQL Injection in SQLite and Postgres"
aliases:
  - "GHSA-v49j-62m6-pgrr"
  - "CVE-2026-105845"
order: 79738993
ghsa:
  id: "GHSA-v49j-62m6-pgrr"
  severity: "CRITICAL"
  published: "2026-10-06T16:09:17Z"
  modified: "2026-10-06T16:09:18Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-89"
---

# GHSA-v49j-62m6-pgrr: Payload: SQL Injection in SQLite and Postgres

| Field | Value |
| --- | --- |
| Advisory | GHSA-v49j-62m6-pgrr |
| Aliases | CVE-2026-105845 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-10-06T16:09:17Z |
| Modified | 2026-10-06T16:09:18Z |
| Reviewed by GitHub | 2026-10-06T16:09:17Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 3.0.0, fixed 3.88.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.27 |  |

## Details

##### Impact
A user can submit a request that exploits a SQL Injection vulnerability in Payload.

You are affected if:
- You use an affected Payload version.
- Untrusted users can query readable collections using dynamic filters or joins.

You are not affected if you use MongoDB (`@payloadcms/mongodb`).

##### Patches
Users should upgrade Payload packages to `>= 3.88.0` or `>= 4.0.0-canary.27`.

##### Workarounds
Upgrading to a patched version is recommended. Until you can upgrade, restrict untrusted users from supplying dynamic query filters or join parameters and limit read access to affected collections.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-v49j-62m6-pgrr>
- WEB: <https://github.com/payloadcms/payload/commit/a742140ab4fca3160f7f83e9e7d996552ffc3b5a>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.88.0>
