---
id: "ghsa-9hxx-m5g2-2q3h"
title: "GHSA-9hxx-m5g2-2q3h: Duplicate Advisory: vm2 contains a sandbox escape vulnerability"
aliases:
  - "GHSA-9hxx-m5g2-2q3h"
order: 79739081
ghsa:
  id: "GHSA-9hxx-m5g2-2q3h"
  severity: "CRITICAL"
  published: "2026-09-18T15:32:19Z"
  modified: "2026-10-07T18:04:50Z"
  withdrawn: "2026-10-07T18:04:50Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-693"
---

# GHSA-9hxx-m5g2-2q3h: Duplicate Advisory: vm2 contains a sandbox escape vulnerability

> This advisory was withdrawn on 2026-10-07T18:04:50Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-9hxx-m5g2-2q3h |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-18T15:32:19Z |
| Modified | 2026-10-07T18:04:50Z |
| Withdrawn | 2026-10-07T18:04:50Z |
| Reviewed by GitHub | 2026-10-07T18:04:50Z |
| Published by NVD | 2026-09-18T14:19:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, fixed 3.12.1 |  |

## Details

### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-pq68-rvw4-xp4r. This link is maintained to preserve external references.

### Original Description
vm2 NodeVM versions before 3.12.1 contain a sandbox escape vulnerability where the DANGEROUS_BUILTINS denylist omits child_process despite blocking other host-spawning modules. Attackers can require child_process and execute arbitrary commands on the host system when NodeVM is configured with builtin:['*'] or explicit child_process allowance.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-pq68-rvw4-xp4r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-93605>
- WEB: <https://www.vulncheck.com/advisories/vm2-nodevm-before-3.12.1-remote-code-execution-via-child-process>

## Additional data

- **aliases**: (none)
