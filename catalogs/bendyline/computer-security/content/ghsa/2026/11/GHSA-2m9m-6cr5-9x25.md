---
id: "ghsa-2m9m-6cr5-9x25"
title: "GHSA-2m9m-6cr5-9x25: mssql-mcp-core: SQL injection in mssql-mcp write tools via unparameterized table names and WHERE clauses"
aliases:
  - "GHSA-2m9m-6cr5-9x25"
  - "CVE-2026-63129"
order: 79738880
ghsa:
  id: "GHSA-2m9m-6cr5-9x25"
  severity: "HIGH"
  published: "2026-11-19T00:46:38Z"
  modified: "2026-11-19T00:46:38Z"
  ecosystems:
    - "npm"
  packages:
    - "@connorbritain/mssql-mcp-core"
    - "@connorbritain/mssql-mcp-reader"
    - "@connorbritain/mssql-mcp-writer"
    - "@connorbritain/mssql-mcp-server"
  cwes:
    - "CWE-89"
---

# GHSA-2m9m-6cr5-9x25: mssql-mcp-core: SQL injection in mssql-mcp write tools via unparameterized table names and WHERE clauses

| Field | Value |
| --- | --- |
| Advisory | GHSA-2m9m-6cr5-9x25 |
| Aliases | CVE-2026-63129 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-11-19T00:46:38Z |
| Modified | 2026-11-19T00:46:38Z |
| Reviewed by GitHub | 2026-11-19T00:46:38Z |
| Published by NVD | 2026-11-18T20:19:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @connorbritain/mssql-mcp-core | introduced 0, fixed 0.6.0 | \<= 0.5.0 |
| npm | @connorbritain/mssql-mcp-reader | introduced 0, fixed 0.5.0 | \<= 0.4.2 |
| npm | @connorbritain/mssql-mcp-writer | introduced 0, fixed 0.5.0 | \<= 0.4.2 |
| npm | @connorbritain/mssql-mcp-server | introduced 0, fixed 0.6.0 | \<= 0.5.2 |

## Details

Several tools in `mssql-mcp-core` built T-SQL by string-interpolating caller-supplied identifiers and predicates directly into the statement passed to the node-mssql `Request.query()` batch API. Only data values were parameterized.

Affected tools and inputs:
- `update_data`, `delete_data`: `tableName` and the free-form `whereClause` were interpolated raw.
- `insert_data`: `tableName` and column names (object keys) were interpolated raw.
- `execute_transaction`: the same raw `tableName`/`whereClause` interpolation per operation.
- `create_table`, `create_index`, `drop_table`: table/column/index/schema identifiers were interpolated with no or insufficient validation.
- `list_databases` (reader tier): the `stateFilter` argument was interpolated raw into the query, with only a non-enforced inputSchema enum guarding it.

The only check on `whereClause` was that it was non-empty. Because the row-count and preview queries run before the `confirmUpdate`/`confirmDelete` step, a malicious `whereClause` or `tableName` executed on the first call, bypassing the preview/confirmation and `maxRows` safety controls. `Request.query()` submits a multi-statement T-SQL batch, so a crafted input enabled stacked statements (arbitrary DDL/DML), sub-selects, and (with a privileged login and `xp_cmdshell` enabled) OS command execution. Because `list_databases` is a read-only tool, the `stateFilter` sink makes the reader package injectable as well.

#### Impact

An actor who can supply tool arguments (a malicious or compromised MCP client, or an LLM agent steered via indirect prompt injection) could read, modify, or drop arbitrary data, bypass the `read_data` allow/deny validation and the preview/confirmation/`maxRows` safeguards, and conditionally achieve OS command execution.

#### Patches

Fixed in `@connorbritain/mssql-mcp-core` 0.6.0:
- All identifiers are validated against a strict allowlist and bracket-quoted via a shared helper.
- The free-form `whereClause` string parameter is removed (breaking change) and replaced with structured, parameterized filters (`{ column, operator, value }`) using an operator allowlist. Values are always bound, never interpolated.
- `list_databases` validates `stateFilter` against a fixed allowlist before use.

Upgrade the consumer packages: `mssql-mcp-reader` 0.5.0, `mssql-mcp-writer` 0.5.0, `mssql-mcp-server` 0.6.0 (all depend on core `^0.6.0`).

#### Workarounds

Upgrading is the only complete fix; the `list_databases` (`stateFilter`) sink is reachable even under `READONLY=true` and in the reader package. As defense in depth, run the server under a least-privilege SQL login with `xp_cmdshell` disabled, and restrict which MCP clients can invoke the tools.

## References

- WEB: <https://github.com/ConnorBritain/mssql-mcp-core/security/advisories/GHSA-2m9m-6cr5-9x25>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63129>
- WEB: <https://github.com/ConnorBritain/mssql-mcp-core/pull/1>
- WEB: <https://github.com/ConnorBritain/mssql-mcp-core/commit/227e2efc4e3311c477b7ae509c3ae15437a4f815>
- WEB: <https://github.com/ConnorBritain/mssql-mcp-core/commit/a9727f83768598e4fdbddfbc717ccfebb84ae7af>
- PACKAGE: <https://github.com/ConnorBritain/mssql-mcp-core>
