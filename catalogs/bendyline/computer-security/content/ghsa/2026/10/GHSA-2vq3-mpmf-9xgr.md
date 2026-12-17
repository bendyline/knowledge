---
id: "ghsa-2vq3-mpmf-9xgr"
title: "GHSA-2vq3-mpmf-9xgr: @justice8096/sagemath-mcp-server: executes arbitrary code via the escapeShellString and sanitizeCode functions"
aliases:
  - "GHSA-2vq3-mpmf-9xgr"
  - "CVE-2026-106763"
order: 79738976
ghsa:
  id: "GHSA-2vq3-mpmf-9xgr"
  severity: "HIGH"
  published: "2026-10-23T15:31:39Z"
  modified: "2026-10-29T20:57:50Z"
  ecosystems:
    - "npm"
  packages:
    - "@justice8096/sagemath-mcp-server"
---

# GHSA-2vq3-mpmf-9xgr: @justice8096/sagemath-mcp-server: executes arbitrary code via the escapeShellString and sanitizeCode functions

| Field | Value |
| --- | --- |
| Advisory | GHSA-2vq3-mpmf-9xgr |
| Aliases | CVE-2026-106763 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Published | 2026-10-23T15:31:39Z |
| Modified | 2026-10-29T20:57:50Z |
| Reviewed by GitHub | 2026-10-29T20:57:50Z |
| Published by NVD | 2026-10-23T15:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @justice8096/sagemath-mcp-server | introduced 0, last_affected 1.0.1 |  |

## Details

An issue in @justice8096/sagemath-mcp-server 1.0.1 allows a remote attacker to execute arbitrary code via the escapeShellString and sanitizeCode functions.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106763>
- WEB: <https://github.com/justice8096/sagemath-mcp-server/issues/1>
- PACKAGE: <https://github.com/justice8096/sagemath-mcp-server>
- WEB: <https://stillosdigitalholdings.com/advisories/CVE-2026-106763.cve.json>
- WEB: <https://www.npmjs.com/package/@justice8096/sagemath-mcp-server>

## Additional data

### Database specific

- cwe_ids: (none)
