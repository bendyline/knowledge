---
id: "ghsa-p6vx-979v-rg4c"
title: "GHSA-p6vx-979v-rg4c: Seroval: `fromJSON()` Promise thenable assimilation invokes plugin-produced callables (bypass of GHSA-mv8w-475r-vwqw)"
aliases:
  - "GHSA-p6vx-979v-rg4c"
  - "CVE-2026-104846"
order: 79738994
ghsa:
  id: "GHSA-p6vx-979v-rg4c"
  severity: "CRITICAL"
  published: "2026-10-05T23:40:43Z"
  modified: "2026-12-01T14:51:27Z"
  ecosystems:
    - "npm"
  packages:
    - "seroval"
  cwes:
    - "CWE-843"
---

# GHSA-p6vx-979v-rg4c: Seroval: \`fromJSON()\` Promise thenable assimilation invokes plugin-produced callables (bypass of GHSA-mv8w-475r-vwqw)

| Field | Value |
| --- | --- |
| Advisory | GHSA-p6vx-979v-rg4c |
| Aliases | CVE-2026-104846 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-843](https://cwe.mitre.org/data/definitions/843.html) |
| Published | 2026-10-05T23:40:43Z |
| Modified | 2026-12-01T14:51:27Z |
| Reviewed by GitHub | 2026-10-05T23:40:43Z |
| Published by NVD | 2026-10-02T16:16:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | seroval | introduced 0.12.0, fixed 1.6.2 |  |

## Details

A fulfilled Promise node deserialized by `fromJSON()` can trigger unintended invocation of a plugin-produced callable through native ECMAScript thenable assimilation. This bypasses the type-confusion fix in `seroval@1.5.3` (GHSA-mv8w-475r-vwqw / CVE-2026-59940) and affects every plugin-capable release from `0.12.0` through the current `1.6.0`.

## References

- WEB: <https://github.com/lxsmnsyc/seroval/security/advisories/GHSA-p6vx-979v-rg4c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104846>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/f1ffcc96d259f9b5b3d71feb262b58240c90e7b7>
- PACKAGE: <https://github.com/lxsmnsyc/seroval>
