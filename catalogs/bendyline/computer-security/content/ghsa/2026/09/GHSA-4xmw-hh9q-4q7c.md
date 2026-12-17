---
id: "ghsa-4xmw-hh9q-4q7c"
title: "GHSA-4xmw-hh9q-4q7c: Duplicate Advisory: vm2 sandbox escape to host RCE via revisited host-wrapped AggregateError bypassing Error sanitization cycle short-circuit"
aliases:
  - "GHSA-4xmw-hh9q-4q7c"
order: 79739082
ghsa:
  id: "GHSA-4xmw-hh9q-4q7c"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-05T22:37:53Z"
  withdrawn: "2026-10-05T22:37:53Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-693"
---

# GHSA-4xmw-hh9q-4q7c: Duplicate Advisory: vm2 sandbox escape to host RCE via revisited host-wrapped AggregateError bypassing Error sanitization cycle short-circuit

> This advisory was withdrawn on 2026-10-05T22:37:53Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-4xmw-hh9q-4q7c |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-05T22:37:53Z |
| Withdrawn | 2026-10-05T22:37:53Z |
| Reviewed by GitHub | 2026-10-05T22:37:53Z |
| Published by NVD | 2026-09-17T14:17:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, last_affected 3.11.7 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-x965-fc75-jpqh. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.11.8 contains an incomplete fix for Error.cause sanitization that allows sandbox escape when revisited host-wrapped AggregateError objects are caught within a single exception handler traversal. Attackers can exploit cycle detection bypass in handleException to access unsanitized host proxies embedded in the errors array, enabling full remote code execution and process information disclosure from the sandbox.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-x965-fc75-jpqh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92934>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.8-sandbox-escape-rce-via-aggregateerror>

## Additional data

- **aliases**: (none)
