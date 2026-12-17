---
id: "ghsa-96p7-33vc-xgf2"
title: "GHSA-96p7-33vc-xgf2: Agenta: SQL injection in tracing full-text content filter"
aliases:
  - "GHSA-96p7-33vc-xgf2"
  - "CVE-2026-142652"
order: 79738796
ghsa:
  id: "GHSA-96p7-33vc-xgf2"
  severity: "HIGH"
  published: "2026-12-03T17:59:37Z"
  modified: "2026-12-03T17:59:37Z"
  ecosystems:
    - "PyPI"
  packages:
    - "agenta"
  cwes:
    - "CWE-89"
---

# GHSA-96p7-33vc-xgf2: Agenta: SQL injection in tracing full-text content filter

| Field | Value |
| --- | --- |
| Advisory | GHSA-96p7-33vc-xgf2 |
| Aliases | CVE-2026-142652 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-12-03T17:59:37Z |
| Modified | 2026-12-03T17:59:37Z |
| Reviewed by GitHub | 2026-12-03T17:59:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | agenta | introduced 0, fixed 0.122.5 | \<= 0.122.4 |

## Details

##### Impact

The full-text `content` filter used by the span query endpoint (`POST /api/spans/query`) inserted the user-supplied search term into the SQL query without parameter binding or escaping. A single quote in the search term ends the SQL string literal, and the rest of the term runs as SQL.

Any authenticated user who can view spans in their own project can send this filter. The query runs against the tracing database, so an attacker can read tracing data from every project and every tenant, including other tenants' traces and spans. The attacker reads the data blind, for example through boolean or timing conditions.

The tracing data is stored in a separate Postgres database. Users, API keys and secrets are stored in a different database, and this query cannot reach them.

##### Affected code

`api/oss/src/dbs/postgres/tracing/utils.py`, function `_handle_fts_field`.

##### Patches

The issue is fixed in version 0.122.5. The search term is now passed to `websearch_to_tsquery` as a bound query parameter. A regression test covers quoted and SQL-like search terms.

##### Workarounds

There is no workaround. Upgrade to 0.122.5 or later. Self-hosted operators can reduce the impact by running the API with a database role that is not a superuser and that has access only to the Agenta databases.

##### Credits

Reported by Lee Zhi Yang ([@Xeraaaaaaa](https://github.com/Xeraaaaaaa)).

## References

- WEB: <https://github.com/Agenta-AI/agenta/security/advisories/GHSA-96p7-33vc-xgf2>
- WEB: <https://github.com/Agenta-AI/agenta/pull/7529>
- WEB: <https://github.com/Agenta-AI/agenta/commit/345d6d3e22bc0ece92ebefdf11d8e453c658e51c>
- PACKAGE: <https://github.com/Agenta-AI/agenta>
- WEB: <https://github.com/Agenta-AI/agenta/releases/tag/v0.122.5>
