---
id: "ghsa-84c9-qqpq-2pq5"
title: "GHSA-84c9-qqpq-2pq5: obsidian-tc tokens can access arbitrary configured vaults"
aliases:
  - "GHSA-84c9-qqpq-2pq5"
  - "CVE-2026-77366"
order: 79738976
ghsa:
  id: "GHSA-84c9-qqpq-2pq5"
  severity: "CRITICAL"
  published: "2026-10-23T17:29:17Z"
  modified: "2026-10-23T17:29:17Z"
  ecosystems:
    - "npm"
  packages:
    - "obsidian-tc"
  cwes:
    - "CWE-639"
    - "CWE-863"
---

# GHSA-84c9-qqpq-2pq5: obsidian-tc tokens can access arbitrary configured vaults

| Field | Value |
| --- | --- |
| Advisory | GHSA-84c9-qqpq-2pq5 |
| Aliases | CVE-2026-77366 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-23T17:29:17Z |
| Modified | 2026-10-23T17:29:17Z |
| Reviewed by GitHub | 2026-10-23T17:29:17Z |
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
Tool dispatch did not check the caller-supplied `input.vault` against the caller's bound vault (`ctx.vaultId`); the folder ACL was a single global instance and the JWT carried no vault claim. As a result, **any valid token could read, write, or delete any configured vault** by passing `input.vault`, defeating multi-tenant isolation across ~90 tool sites. (`resources/read` was the only surface that already guarded this.)

##### Patches
Fixed in **1.3.1** (the fix was developed on the `v1.3.0` tag, which never published to npm; 1.3.1 is the first published release with the fix). Upgrade to `>= 1.3.1`.

##### Workarounds
Run a single vault per server process, or isolate each tenant on a separate process/credential.

##### Fix
A central `input.vault === ctx.vaultId` guard was added in dispatch before the scope check.

## References

- WEB: <https://github.com/The-40-Thieves/obsidian-tc/security/advisories/GHSA-84c9-qqpq-2pq5>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/pull/72>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/commit/38b4992e87dc2715564236e1a42d005ab05a0194>
- PACKAGE: <https://github.com/The-40-Thieves/obsidian-tc>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/releases/tag/v1.3.1>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-77366>
