---
id: "ghsa-2q76-m6w6-qgc6"
title: "GHSA-2q76-m6w6-qgc6: Payload: Improper access control for MCP API keys"
aliases:
  - "GHSA-2q76-m6w6-qgc6"
  - "CVE-2026-105806"
order: 79738993
ghsa:
  id: "GHSA-2q76-m6w6-qgc6"
  severity: "HIGH"
  published: "2026-10-06T16:09:31Z"
  modified: "2026-10-06T16:09:31Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/plugin-mcp"
  cwes:
    - "CWE-862"
---

# GHSA-2q76-m6w6-qgc6: Payload: Improper access control for MCP API keys

| Field | Value |
| --- | --- |
| Advisory | GHSA-2q76-m6w6-qgc6 |
| Aliases | CVE-2026-105806 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-06T16:09:31Z |
| Modified | 2026-10-06T16:09:31Z |
| Reviewed by GitHub | 2026-10-06T16:09:31Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/plugin-mcp | introduced 3.61.0, fixed 3.88.0 |  |

## Details

##### Impact
Under certain conditions, an authenticated user could manage MCP API keys outside their intended account allowing an attacker to escalate privileges through account takeover.

Applications that do not use `@payloadcms/plugin-mcp` are not affected.

##### Patches
Users should upgrade to `@payloadcms/plugin-mcp` version `3.88.0` or later.

##### Workarounds
Upgrading is recommended. Until then, disable the MCP plugin or restrict MCP API-key management to trusted users.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-2q76-m6w6-qgc6>
- WEB: <https://github.com/payloadcms/payload/commit/025581d8c5ed836039ad85397288a30f0d3c11c1>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.88.0>
