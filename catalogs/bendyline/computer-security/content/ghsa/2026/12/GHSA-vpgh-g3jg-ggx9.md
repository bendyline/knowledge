---
id: "ghsa-vpgh-g3jg-ggx9"
title: "GHSA-vpgh-g3jg-ggx9: codebase-memory-mcp: Stack out-of-bounds write in query_graph via a RETURN or WITH clause with more than 32 items"
aliases:
  - "GHSA-vpgh-g3jg-ggx9"
  - "CVE-2026-114494"
order: 79738798
ghsa:
  id: "GHSA-vpgh-g3jg-ggx9"
  severity: "HIGH"
  published: "2026-12-01T00:37:12Z"
  modified: "2026-12-01T00:37:12Z"
  ecosystems:
    - "npm"
    - "PyPI"
  packages:
    - "codebase-memory-mcp"
  cwes:
    - "CWE-121"
    - "CWE-787"
---

# GHSA-vpgh-g3jg-ggx9: codebase-memory-mcp: Stack out-of-bounds write in query_graph via a RETURN or WITH clause with more than 32 items

| Field | Value |
| --- | --- |
| Advisory | GHSA-vpgh-g3jg-ggx9 |
| Aliases | CVE-2026-114494 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-121](https://cwe.mitre.org/data/definitions/121.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Published | 2026-12-01T00:37:12Z |
| Modified | 2026-12-01T00:37:12Z |
| Reviewed by GitHub | 2026-12-01T00:37:12Z |
| Published by NVD | 2026-11-20T20:17:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | codebase-memory-mcp | introduced 0, fixed 0.9.0 |  |
| PyPI | codebase-memory-mcp | introduced 0, fixed 0.9.0 |  |

## Details

##### Summary

Before 0.9.0 the Cypher parser did not bound the number of projection items in a `RETURN` or `WITH` clause, while the projection executors indexed fixed 32-element stack arrays with a loop bounded by the parsed count. A query with more than 32 projection items written through the `query_graph` tool wrote past those arrays. A related path read uninitialized stack slots when building result columns, even when no node matched.

##### Impact

Stack memory corruption in the server process from a single tool argument: a reliable crash, and potentially worse depending on layout. Reachable by any caller of `query_graph`, including an agent whose queries are influenced by untrusted content.

##### Patches

Fixed in stable 0.9.0. Projection counts are checked before execution. In the verified v0.12.1 release, RETURN is bounded to 32 items and WITH to 16 items; oversized clauses are rejected rather than silently truncated. Both projection-limit regressions passed in the release-source verification.

##### Workarounds

Upgrade to a fixed release. codebase-memory-mcp recommends v0.12.1, which has been verified to contain this fix.

##### Credit

Reported privately by Aaron (@aaronjmars). codebase-memory-mcpthanks them for the thorough report and re-verification.

## References

- WEB: <https://github.com/DeusData/codebase-memory-mcp/security/advisories/GHSA-vpgh-g3jg-ggx9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114494>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/pull/941>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/commit/e69e0844dbc1c737ebd3d17e97007d0f5cf16beb>
- PACKAGE: <https://github.com/DeusData/codebase-memory-mcp>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/releases/tag/v0.9.0>
