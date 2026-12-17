---
id: "ghsa-jwc4-922r-f2rw"
title: "GHSA-jwc4-922r-f2rw: @rog0x/mcp-git-tools executes arbitrary code via the resolveBaseBranch function"
aliases:
  - "GHSA-jwc4-922r-f2rw"
  - "CVE-2026-106764"
order: 79738976
ghsa:
  id: "GHSA-jwc4-922r-f2rw"
  severity: "HIGH"
  published: "2026-10-23T15:31:39Z"
  modified: "2026-10-29T20:58:04Z"
  ecosystems:
    - "npm"
  packages:
    - "@rog0x/mcp-git-tools"
  cwes:
    - "CWE-77"
    - "CWE-94"
---

# GHSA-jwc4-922r-f2rw: @rog0x/mcp-git-tools executes arbitrary code via the resolveBaseBranch function

| Field | Value |
| --- | --- |
| Advisory | GHSA-jwc4-922r-f2rw |
| Aliases | CVE-2026-106764 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-77](https://cwe.mitre.org/data/definitions/77.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-23T15:31:39Z |
| Modified | 2026-10-29T20:58:04Z |
| Reviewed by GitHub | 2026-10-29T20:58:04Z |
| Published by NVD | 2026-10-23T15:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @rog0x/mcp-git-tools | introduced 0, last_affected 1.0.1 |  |

## Details

An issue in @rog0x/mcp-git-tools 1.0.1 allows a remote attacker to execute arbitrary code via the resolveBaseBranch function.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106764>
- WEB: <https://github.com/rog0x/mcp-git-tools/issues/1>
- PACKAGE: <https://github.com/rog0x/mcp-git-tools>
- WEB: <https://stillosdigitalholdings.com/advisories/CVE-2026-106764.cve.json>
- WEB: <https://www.npmjs.com/package/@rog0x/mcp-git-tools>
