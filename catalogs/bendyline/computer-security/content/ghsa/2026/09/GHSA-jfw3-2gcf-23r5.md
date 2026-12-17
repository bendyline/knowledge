---
id: "ghsa-jfw3-2gcf-23r5"
title: "GHSA-jfw3-2gcf-23r5: Duplicate Advisory: Vikunja: Unbounded nested task-filter recursion permits API process termination"
aliases:
  - "GHSA-jfw3-2gcf-23r5"
order: 79739084
ghsa:
  id: "GHSA-jfw3-2gcf-23r5"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:52:57Z"
  withdrawn: "2026-10-09T20:52:57Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-674"
---

# GHSA-jfw3-2gcf-23r5: Duplicate Advisory: Vikunja: Unbounded nested task-filter recursion permits API process termination

> This advisory was withdrawn on 2026-10-09T20:52:57Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-jfw3-2gcf-23r5 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:52:57Z |
| Withdrawn | 2026-10-09T20:52:57Z |
| Reviewed by GitHub | 2026-10-09T20:52:57Z |
| Published by NVD | 2026-09-15T16:17:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | versions 2.5.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-xxc3-xpmc-vmvr. This link is maintained to preserve external references.

##### Original Description
vikunja versions before 2.6.0 contain a resource exhaustion vulnerability in the task-filter endpoint that accepts deeply nested filter expressions without recursion depth limits. Authenticated attackers can supply thousands of nested parentheses in the filter query parameter to exhaust memory and terminate the API process.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-xxc3-xpmc-vmvr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91968>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-denial-of-service-via-unbounded-filter-recursion>

## Additional data

- **aliases**: (none)
