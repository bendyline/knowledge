---
id: "ghsa-c2g7-39fr-cp8q"
title: "GHSA-c2g7-39fr-cp8q: Duplicate Advisory: Vikunja: Planka migration retains an unbounded aggregate of attacker-served attachments and can OOM the API"
aliases:
  - "GHSA-c2g7-39fr-cp8q"
order: 79739084
ghsa:
  id: "GHSA-c2g7-39fr-cp8q"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:53:17Z"
  withdrawn: "2026-10-09T20:53:17Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-770"
---

# GHSA-c2g7-39fr-cp8q: Duplicate Advisory: Vikunja: Planka migration retains an unbounded aggregate of attacker-served attachments and can OOM the API

> This advisory was withdrawn on 2026-10-09T20:53:17Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-c2g7-39fr-cp8q |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:53:17Z |
| Withdrawn | 2026-10-09T20:53:17Z |
| Reviewed by GitHub | 2026-10-09T20:53:17Z |
| Published by NVD | 2026-09-15T16:17:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | introduced 2.5.0 | \< 2.6.0 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-wq92-8x3r-fm38. This link is maintained to preserve external references.

##### Original Description
Vikunja versions before 2.6.0 contain a resource exhaustion vulnerability in the Planka migrator that fails to enforce aggregate memory budgets during migration jobs. Authenticated attackers can submit migration requests pointing to attacker-controlled servers advertising numerous size-compliant attachments, exhausting worker memory and causing denial of service for all users.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-wq92-8x3r-fm38>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91970>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-resource-exhaustion-via-planka-migration>

## Additional data

- **aliases**: (none)
