---
id: "ghsa-6fvh-fgmg-3x7v"
title: "GHSA-6fvh-fgmg-3x7v: Duplicate Advisory: vm2 Custom Module Resolver Can Bypass the External Package Allowlist by Loading a Colliding Host Package"
aliases:
  - "GHSA-6fvh-fgmg-3x7v"
order: 79739082
ghsa:
  id: "GHSA-6fvh-fgmg-3x7v"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-01T15:37:00Z"
  withdrawn: "2026-10-01T15:37:00Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-706"
---

# GHSA-6fvh-fgmg-3x7v: Duplicate Advisory: vm2 Custom Module Resolver Can Bypass the External Package Allowlist by Loading a Colliding Host Package

> This advisory was withdrawn on 2026-10-01T15:37:00Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-6fvh-fgmg-3x7v |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-706](https://cwe.mitre.org/data/definitions/706.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-01T15:37:00Z |
| Withdrawn | 2026-10-01T15:37:00Z |
| Reviewed by GitHub | 2026-10-01T15:37:00Z |
| Published by NVD | 2026-09-17T14:18:00Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-c48m-32m9-vx93. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.11.7 contains an incorrect authorization vulnerability in the external package allowlist check that uses non-exact substring matching instead of full package-name boundary validation. Attackers can bypass the allowlist by requiring a colliding package name that contains an allowlisted package substring, causing vm2 to load and execute unauthorized host packages in the host context.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-c48m-32m9-vx93>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92951>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.7-module-allowlist-bypass-via-custom-resolver>

## Additional data

- **aliases**: (none)
