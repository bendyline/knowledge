---
id: "ghsa-29x6-9qh5-83gg"
title: "GHSA-29x6-9qh5-83gg: Duplicate Advisory: NodeVM `require.external` without an explicit `require.root` grants unrestricted host filesystem access and full RCE"
aliases:
  - "GHSA-29x6-9qh5-83gg"
order: 79739082
ghsa:
  id: "GHSA-29x6-9qh5-83gg"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:15Z"
  modified: "2026-10-05T22:34:43Z"
  withdrawn: "2026-10-05T22:34:43Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-913"
---

# GHSA-29x6-9qh5-83gg: Duplicate Advisory: NodeVM \`require.external\` without an explicit \`require.root\` grants unrestricted host filesystem access and full RCE

> This advisory was withdrawn on 2026-10-05T22:34:43Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-29x6-9qh5-83gg |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-913](https://cwe.mitre.org/data/definitions/913.html) |
| Published | 2026-09-17T15:32:15Z |
| Modified | 2026-10-05T22:34:43Z |
| Withdrawn | 2026-10-05T22:34:43Z |
| Reviewed by GitHub | 2026-10-05T22:34:43Z |
| Published by NVD | 2026-09-17T14:17:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-j3hm-6rg5-mchv. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.11.7 contains a remote code execution vulnerability when require.external is enabled without an explicit require.root that excludes node_modules. Sandboxed code can require vm2's own package, instantiate an unrestricted NodeVM instance, and execute arbitrary host OS commands via child_process.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-j3hm-6rg5-mchv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92946>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.7-remote-code-execution-via-require-external>

## Additional data

- **aliases**: (none)
