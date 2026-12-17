---
id: "ghsa-37rx-7pj5-p885"
title: "GHSA-37rx-7pj5-p885: Duplicate Advisory: Vikunja: Read-only project members can obtain any link share's access hash via the single-share read endpoint (v1 and v2) and escalate to the share's permission level"
aliases:
  - "GHSA-37rx-7pj5-p885"
order: 79739084
ghsa:
  id: "GHSA-37rx-7pj5-p885"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:51:22Z"
  withdrawn: "2026-10-09T20:51:22Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-200"
---

# GHSA-37rx-7pj5-p885: Duplicate Advisory: Vikunja: Read-only project members can obtain any link share's access hash via the single-share read endpoint (v1 and v2) and escalate to the share's permission level

> This advisory was withdrawn on 2026-10-09T20:51:22Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-37rx-7pj5-p885 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:51:22Z |
| Withdrawn | 2026-10-09T20:51:22Z |
| Reviewed by GitHub | 2026-10-09T20:51:22Z |
| Published by NVD | 2026-09-15T16:17:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | introduced 0, last_affected 2.5.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-qfwc-vx6f-3g6g. This link is maintained to preserve external references.

##### Original Description
Vikunja before 2.6.0 fails to properly restrict access to the link-share hash field in single-share read endpoints, allowing read-only members to obtain the share's secret credential. Attackers can exchange the disclosed hash for a link-share JWT at the share's permission level to escalate privileges and perform unauthorized writes or administrative actions.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-qfwc-vx6f-3g6g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91985>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-privilege-escalation-via-link-share-hash>

## Additional data

- **aliases**: (none)
