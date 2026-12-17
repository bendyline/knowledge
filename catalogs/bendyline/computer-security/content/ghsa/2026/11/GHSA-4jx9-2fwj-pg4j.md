---
id: "ghsa-4jx9-2fwj-pg4j"
title: "GHSA-4jx9-2fwj-pg4j: mcp-ssh-manager: Command injection in database helpers (ssh_db_list / ssh_db_dump / ssh_db_import)"
aliases:
  - "GHSA-4jx9-2fwj-pg4j"
  - "CVE-2026-77383"
order: 79738869
ghsa:
  id: "GHSA-4jx9-2fwj-pg4j"
  severity: "HIGH"
  published: "2026-11-30T19:52:11Z"
  modified: "2026-11-30T19:52:12Z"
  ecosystems:
    - "npm"
  packages:
    - "mcp-ssh-manager"
  cwes:
    - "CWE-78"
---

# GHSA-4jx9-2fwj-pg4j: mcp-ssh-manager: Command injection in database helpers (ssh_db_list / ssh_db_dump / ssh_db_import)

| Field | Value |
| --- | --- |
| Advisory | GHSA-4jx9-2fwj-pg4j |
| Aliases | CVE-2026-77383 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-11-30T19:52:11Z |
| Modified | 2026-11-30T19:52:12Z |
| Reviewed by GitHub | 2026-11-30T19:52:11Z |
| Published by NVD | 2026-11-20T19:18:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mcp-ssh-manager | introduced 0, fixed 3.6.7 | \<= 3.6.6 |

## Details

##### Impact

Every `ssh_db_*` tool argument — `database`, `table`, `collection`, output/input file paths, and the `user` / `host` / `port` / `password` connection fields — arrives from tool-call parameters and was interpolated directly into a **shell-evaluated** command string in `src/database-manager.js`. A caller able to invoke a database tool with a crafted value (`$(...)`, backticks, `; cmd`, `| cmd`, `&& cmd`, bare `> file`) achieves **arbitrary command execution on the configured SSH target**, under the account the MCP server uses.

The strongest path is **`ssh_db_list`**: it is documented and classified as read-only, so it remained **allowed in the `readonly` and `restricted`** per-server security modes while still reaching an injectable builder — bypassing the boundary those modes are meant to enforce. `ssh_db_dump` / `ssh_db_import` are blocked in `readonly` but remain injectable in the default `unrestricted` mode.

The earlier v3.6.5 fix (#44) only hardened `ssh_db_query`'s query *text* via a single-quoted heredoc; the list/dump/import/restore builders — and the query builders' connection flags — were not covered.

##### Patches

Fixed in **3.6.7**. A centralized `shellQuote()` (single-quote wrapping + `'\''` escaping) now wraps every interpolated caller-controlled value across all 15 database builders. The MySQL list-tables database is passed as a shell-quoted positional argument instead of an interpolated `USE <db>` SQL clause.

##### Workarounds

Upgrade to 3.6.7. If applications cannot upgrade immediately, avoid exposing the `ssh_db_*` tools (disable the `database` tool group) and do not rely on `readonly` / `restricted` modes to contain a caller that can reach `ssh_db_list`.

##### Credits

Responsibly disclosed by **Ugur Ozer, Aeon AI Risk Management** (http://airiskmanagement.ca). mcp-ssh-manager thanks them for the private, well-documented report.

## References

- WEB: <https://github.com/bvisible/mcp-ssh-manager/security/advisories/GHSA-4jx9-2fwj-pg4j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77383>
- WEB: <https://github.com/bvisible/mcp-ssh-manager/pull/51>
- WEB: <https://github.com/bvisible/mcp-ssh-manager/commit/4c19b350f36f5f09f15662f8d19d2ba9cdf38bd0>
- PACKAGE: <https://github.com/bvisible/mcp-ssh-manager>
- WEB: <https://github.com/bvisible/mcp-ssh-manager/releases/tag/v3.6.7>
