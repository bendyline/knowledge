---
id: "ghsa-5v7w-95g5-pj6q"
title: "GHSA-5v7w-95g5-pj6q: Duplicate Advisory: Default VM can mutate host TypedArray and ArrayBuffer intrinsics after the host-prototype pollution fix"
aliases:
  - "GHSA-5v7w-95g5-pj6q"
order: 79739082
ghsa:
  id: "GHSA-5v7w-95g5-pj6q"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-05T22:45:04Z"
  withdrawn: "2026-10-05T22:45:04Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-913"
---

# GHSA-5v7w-95g5-pj6q: Duplicate Advisory: Default VM can mutate host TypedArray and ArrayBuffer intrinsics after the host-prototype pollution fix

> This advisory was withdrawn on 2026-10-05T22:45:04Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-5v7w-95g5-pj6q |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:H/SC:N/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-913](https://cwe.mitre.org/data/definitions/913.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-05T22:45:04Z |
| Withdrawn | 2026-10-05T22:45:04Z |
| Reviewed by GitHub | 2026-10-05T22:45:04Z |
| Published by NVD | 2026-09-17T14:18:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.0, last_affected 3.11.7 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-3vgf-8m4q-q4qr. This link is maintained to preserve external references.

#### Original Description
vm2 versions from 3.11.0 before 3.11.8 fail to protect host TypedArray and ArrayBuffer prototypes from sandbox mutation. Attackers can use prototype-walking primitives to reach and modify host Uint8Array.prototype, %TypedArray%.prototype, and ArrayBuffer.prototype, causing host-created typed arrays to observe attacker-controlled properties after VM.run() returns.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-3vgf-8m4q-q4qr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92953>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.0-through-3.11.7-prototype-pollution-via-typedarray>

## Additional data

- **aliases**: (none)
