---
id: "ghsa-fq6x-j3g6-xx83"
title: "GHSA-fq6x-j3g6-xx83: @rog0x/mcp-docker-tools: executes arbitrary code via the handleImageList function"
aliases:
  - "GHSA-fq6x-j3g6-xx83"
  - "CVE-2026-106765"
order: 79738976
ghsa:
  id: "GHSA-fq6x-j3g6-xx83"
  severity: "HIGH"
  published: "2026-10-23T15:31:40Z"
  modified: "2026-10-30T15:29:22Z"
  ecosystems:
    - "npm"
  packages:
    - "@rog0x/mcp-docker-tools"
  cwes:
    - "CWE-77"
---

# GHSA-fq6x-j3g6-xx83: @rog0x/mcp-docker-tools: executes arbitrary code via the handleImageList function

| Field | Value |
| --- | --- |
| Advisory | GHSA-fq6x-j3g6-xx83 |
| Aliases | CVE-2026-106765 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-77](https://cwe.mitre.org/data/definitions/77.html) |
| Published | 2026-10-23T15:31:40Z |
| Modified | 2026-10-30T15:29:22Z |
| Reviewed by GitHub | 2026-10-30T15:29:22Z |
| Published by NVD | 2026-10-23T15:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @rog0x/mcp-docker-tools | introduced 0, last_affected 1.0.1 |  |

## Details

An issue in @rog0x/mcp-docker-tools 1.0.1 allows a remote attacker to execute arbitrary code via the handleImageList function.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106765>
- WEB: <https://github.com/rog0x/mcp-git-tools/issues/1>
- PACKAGE: <https://github.com/rog0x/mcp-docker-tools>
- WEB: <https://stillosdigitalholdings.com/advisories/CVE-2026-106765.cve.json>
- WEB: <https://www.npmjs.com/package/@rog0x/mcp-docker-tools>
