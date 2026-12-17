---
id: "ghsa-4pxc-9x5p-39fc"
title: "GHSA-4pxc-9x5p-39fc: CircleCI MCP Server: Path Traversal / Arbitrary File Write"
aliases:
  - "GHSA-4pxc-9x5p-39fc"
  - "CVE-2026-95857"
order: 79738788
ghsa:
  id: "GHSA-4pxc-9x5p-39fc"
  severity: "HIGH"
  published: "2026-12-11T22:23:03Z"
  modified: "2026-12-11T22:23:04Z"
  ecosystems:
    - "npm"
  packages:
    - "@circleci/mcp-server-circleci"
  cwes:
    - "CWE-22"
---

# GHSA-4pxc-9x5p-39fc: CircleCI MCP Server: Path Traversal / Arbitrary File Write

| Field | Value |
| --- | --- |
| Advisory | GHSA-4pxc-9x5p-39fc |
| Aliases | CVE-2026-95857 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-11T22:23:03Z |
| Modified | 2026-12-11T22:23:04Z |
| Reviewed by GitHub | 2026-12-11T22:23:03Z |
| Published by NVD | 2026-12-09T23:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @circleci/mcp-server-circleci | introduced 0, fixed 0.19.1 |  |

## Details

##### Impact
The get_build_failure_logs and download_usage_api_data tools accept an outputDir parameter that is passed directly to fs.mkdirSync() and fs.writeFileSync() without path validation, allowing arbitrary directory creation and file writes anywhere the MCP server process has filesystem access. The find_underused_resource_classes tool has the same gap on the read side via csvFilePath.

Additionally, jobId, startDate, and endDate parameters are interpolated directly into output filenames without sanitization, allowing a caller to escape the output directory via filename components.

Any user running mcp-server-circleci is affected. Since MCP servers typically run with the invoking user's privileges, an attacker who controls tool input (for example, via prompt injection to the LLM client, or directly on the HTTP transport) can write files to any path writable by that user — potentially overwriting configuration files, injecting scripts, or writing to other sensitive locations.

##### Patches
The fix landed in [PR #183](https://github.com/CircleCI-Public/mcp-server-circleci/pull/183), which validates caller-supplied filesystem paths. Users should upgrade to 0.19.1 or later.

##### Workarounds
There is no workaround other than upgrading. Users who cannot upgrade immediately should avoid using the get_build_failure_logs and download_usage_api_data tools, or restrict the MCP server process's filesystem permissions.

## References

- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/security/advisories/GHSA-4pxc-9x5p-39fc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-95857>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/pull/183>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/commit/9455eb34c98dd9691e3fb510eddf63abffc4516d>
- PACKAGE: <https://github.com/CircleCI-Public/mcp-server-circleci>
