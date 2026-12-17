---
id: "ghsa-jwj7-74jh-p5c4"
title: "GHSA-jwj7-74jh-p5c4: CircleCI MCP Server: DNS rebinding allows invocation of MCP tools using the server-held PAT"
aliases:
  - "GHSA-jwj7-74jh-p5c4"
  - "CVE-2026-95855"
order: 79738790
ghsa:
  id: "GHSA-jwj7-74jh-p5c4"
  severity: "CRITICAL"
  published: "2026-12-09T22:41:15Z"
  modified: "2026-12-09T22:41:16Z"
  ecosystems:
    - "npm"
  packages:
    - "@circleci/mcp-server-circleci"
  cwes:
    - "CWE-346"
    - "CWE-918"
---

# GHSA-jwj7-74jh-p5c4: CircleCI MCP Server: DNS rebinding allows invocation of MCP tools using the server-held PAT

| Field | Value |
| --- | --- |
| Advisory | GHSA-jwj7-74jh-p5c4 |
| Aliases | CVE-2026-95855 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-09T22:41:15Z |
| Modified | 2026-12-09T22:41:16Z |
| Reviewed by GitHub | 2026-12-09T22:41:15Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @circleci/mcp-server-circleci | introduced 0, fixed 0.17.0 |  |

## Details

##### Summary
The local MCP server did not validate the Host/Origin headers on incoming requests. A malicious webpage could use a DNS rebinding attack to bypass the browser-to-localhost boundary and reach a user's local MCP server endpoint, invoking MCP tools using the server-held Personal Access Token (PAT) without the user's knowledge or consent.

##### Impact
An attacker could invoke any MCP tool exposed by the local server, including pipeline execution, workflow reruns, and rollbacks, under the identity and permissions of the victim's CircleCI PAT, without direct network access to the victim's machine beyond getting them to visit a webpage.

##### Patches
Fixed in [PR #171](https://github.com/CircleCI-Public/mcp-server-circleci/pull/171) (merged June 29, commit e10e4a8), which added Host/Origin header validation, new environment variables (MCP_ALLOWED_HOSTS, MCP_ALLOWED_ORIGINS, MCP_BIND_HOST), and loopback restrictions.

##### Workarounds
Set REQUIRE_REQUEST_TOKEN=true and restrict MCP_ALLOWED_HOSTS/MCP_ALLOWED_ORIGINS if unable to upgrade immediately.

##### References
Reported by Avishai Gonen, Pluto Security.

## References

- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/security/advisories/GHSA-jwj7-74jh-p5c4>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/pull/171>
- WEB: <https://github.com/CircleCI-Public/mcp-server-circleci/commit/e10e4a8b823b044281c1dee599d9634f7f41ed2d>
- PACKAGE: <https://github.com/CircleCI-Public/mcp-server-circleci>
