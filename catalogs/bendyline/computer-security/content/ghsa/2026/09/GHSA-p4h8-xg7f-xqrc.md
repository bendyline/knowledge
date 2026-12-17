---
id: "ghsa-p4h8-xg7f-xqrc"
title: "GHSA-p4h8-xg7f-xqrc: Duplicate Advisory: Vikunja: Denial of service via decompression bomb in the data import"
aliases:
  - "GHSA-p4h8-xg7f-xqrc"
order: 79739084
ghsa:
  id: "GHSA-p4h8-xg7f-xqrc"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:52:45Z"
  withdrawn: "2026-10-09T20:52:45Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/go-vikunja/vikunja"
  cwes:
    - "CWE-400"
---

# GHSA-p4h8-xg7f-xqrc: Duplicate Advisory: Vikunja: Denial of service via decompression bomb in the data import

> This advisory was withdrawn on 2026-10-09T20:52:45Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-p4h8-xg7f-xqrc |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:52:45Z |
| Withdrawn | 2026-10-09T20:52:45Z |
| Reviewed by GitHub | 2026-10-09T20:52:45Z |
| Published by NVD | 2026-09-15T16:17:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/go-vikunja/vikunja | introduced 0, last_affected 2.5.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-w7jp-mf2v-8342. This link is maintained to preserve external references.

##### Original Description
Vikunja before 2.6.0 fails to limit archive expansion during data import, allowing authenticated users to cause denial of service. Attackers can upload highly compressed files that expand to tens of gigabytes in memory and disk, exhausting server resources and crashing the instance.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-w7jp-mf2v-8342>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91979>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-denial-of-service-via-decompression-bomb>

## Additional data

- **aliases**: (none)
