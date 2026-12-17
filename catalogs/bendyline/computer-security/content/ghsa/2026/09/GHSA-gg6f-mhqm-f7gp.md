---
id: "ghsa-gg6f-mhqm-f7gp"
title: "GHSA-gg6f-mhqm-f7gp: Duplicate Advisory: Sandbox Escape (NodeVM)"
aliases:
  - "GHSA-gg6f-mhqm-f7gp"
order: 79739082
ghsa:
  id: "GHSA-gg6f-mhqm-f7gp"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-05T22:46:58Z"
  withdrawn: "2026-10-05T22:46:58Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-913"
---

# GHSA-gg6f-mhqm-f7gp: Duplicate Advisory: Sandbox Escape (NodeVM)

> This advisory was withdrawn on 2026-10-05T22:46:58Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-gg6f-mhqm-f7gp |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-913](https://cwe.mitre.org/data/definitions/913.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-05T22:46:58Z |
| Withdrawn | 2026-10-05T22:46:58Z |
| Reviewed by GitHub | 2026-10-05T22:46:58Z |
| Published by NVD | 2026-09-17T14:18:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, last_affected 3.11.7 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-88hf-g992-jg85. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.11.8 contains a sandbox escape vulnerability in NodeVM that allows attackers to access the host __proto__ getter/setter through console._stdout and console._stderr. Attackers can overwrite EventEmitter.prototype.emit and trigger process events to execute code with process context, bypassing code generation restrictions.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-88hf-g992-jg85>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92955>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.8-sandbox-escape-via-nodevm>

## Additional data

- **aliases**: (none)
