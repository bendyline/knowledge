---
id: "ghsa-pqh8-4pj7-32xx"
title: "GHSA-pqh8-4pj7-32xx: obsidian-tc HTTP transport lacks Origin/DNS-rebinding protection, enabling drive-by vault access on loopback"
aliases:
  - "GHSA-pqh8-4pj7-32xx"
  - "CVE-2026-77363"
order: 79738976
ghsa:
  id: "GHSA-pqh8-4pj7-32xx"
  severity: "CRITICAL"
  published: "2026-10-23T18:29:02Z"
  modified: "2026-10-23T18:29:02Z"
  ecosystems:
    - "npm"
  packages:
    - "obsidian-tc"
  cwes:
    - "CWE-1385"
    - "CWE-346"
---

# GHSA-pqh8-4pj7-32xx: obsidian-tc HTTP transport lacks Origin/DNS-rebinding protection, enabling drive-by vault access on loopback

| Field | Value |
| --- | --- |
| Advisory | GHSA-pqh8-4pj7-32xx |
| Aliases | CVE-2026-77363 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-1385](https://cwe.mitre.org/data/definitions/1385.html), [CWE-346](https://cwe.mitre.org/data/definitions/346.html) |
| Published | 2026-10-23T18:29:02Z |
| Modified | 2026-10-23T18:29:02Z |
| Reviewed by GitHub | 2026-10-23T18:29:02Z |
| Published by NVD | 2026-10-12T18:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | obsidian-tc | introduced 0, fixed 1.3.1 |  |

## Details

##### Impact
The Streamable HTTP transport was constructed without `enableDnsRebindingProtection`/`allowedHosts`/`allowedOrigins` and performed no `Origin`-header validation. With the documented `auth.mode: "none"` loopback default, a **drive-by web page could `POST http://127.0.0.1/mcp`** and receive caller `http-local` with scopes `["*"]` — full vault read/write — via DNS rebinding / a forged Origin.

##### Patches
Fixed in **1.3.1**. Upgrade to `>= 1.3.1`. The transport now enables DNS-rebinding protection and allowed hosts/origins and returns HTTP 403 on an invalid Origin (per MCP 2025-11-25).

##### Workarounds
Do not expose the HTTP transport with `auth.mode: "none"`; require JWT auth, or bind to a non-loopback interface behind a proxy that validates `Origin`.

## References

- WEB: <https://github.com/The-40-Thieves/obsidian-tc/security/advisories/GHSA-pqh8-4pj7-32xx>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/pull/74>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/commit/6428bfe6fdfd43aa7b4b369be3aecd6a268fb928>
- PACKAGE: <https://github.com/The-40-Thieves/obsidian-tc>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/releases/tag/v1.3.1>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-77363>
