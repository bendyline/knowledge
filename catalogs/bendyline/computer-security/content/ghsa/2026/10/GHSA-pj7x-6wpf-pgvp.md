---
id: "ghsa-pj7x-6wpf-pgvp"
title: "GHSA-pj7x-6wpf-pgvp: Payload: SQL injection in SQLite/Postgres"
aliases:
  - "GHSA-pj7x-6wpf-pgvp"
  - "CVE-2026-105856"
order: 79738992
ghsa:
  id: "GHSA-pj7x-6wpf-pgvp"
  severity: "HIGH"
  published: "2026-10-07T20:30:04Z"
  modified: "2026-10-07T20:30:04Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/db-sqlite"
    - "@payloadcms/db-d1-sqlite"
    - "@payloadcms/db-postgres"
    - "@payloadcms/db-vercel-postgres"
  cwes:
    - "CWE-89"
---

# GHSA-pj7x-6wpf-pgvp: Payload: SQL injection in SQLite/Postgres

| Field | Value |
| --- | --- |
| Advisory | GHSA-pj7x-6wpf-pgvp |
| Aliases | CVE-2026-105856 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-10-07T20:30:04Z |
| Modified | 2026-10-07T20:30:04Z |
| Reviewed by GitHub | 2026-10-07T20:30:04Z |
| Published by NVD | 2026-10-06T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/db-sqlite | introduced 3.0.0, fixed 3.90.0 |  |
| npm | @payloadcms/db-d1-sqlite | introduced 3.0.0, fixed 3.90.0 |  |
| npm | @payloadcms/db-postgres | introduced 3.0.0, fixed 3.73.0 |  |
| npm | @payloadcms/db-vercel-postgres | introduced 3.0.0, fixed 3.73.0 |  |
| npm | @payloadcms/db-sqlite | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |
| npm | @payloadcms/db-d1-sqlite | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact

An attacker who has read plus create or update access to a collection can submit a request that includes a SQL injection targeting a specific field path shape and operators in Payload's SQLite and Postgres.

###### You are affected if:

- You use `@payloadcms/db-sqlite` or `@payloadcms/db-d1-sqlite`.
- You use `@payloadcms/db-postgres` or `@payloadcms/db-vercel-postgres` `< 3.73.0`.
- A readable collection has a `json` field, or a` blocks` field with `blocksAsJSON: true`.
- The attacker has read plus create or update access on it.

###### You are not affected if:
- You have no `json or `blocksAsJSON` fields. `richText` is not affected.
- You run a patched version.

##### Patches

The patched version sanitizes the query input to prevent injection.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-pj7x-6wpf-pgvp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105856>
- WEB: <https://github.com/payloadcms/payload/commit/03b78c7e0901d19c67f07bdf6396a276010adbcc>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
