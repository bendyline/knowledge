---
id: "ghsa-69rj-q3v9-vffp"
title: "GHSA-69rj-q3v9-vffp: Duplicate Advisory: Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification"
aliases:
  - "GHSA-69rj-q3v9-vffp"
order: 79739084
ghsa:
  id: "GHSA-69rj-q3v9-vffp"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:52:09Z"
  withdrawn: "2026-10-09T20:52:09Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-400"
---

# GHSA-69rj-q3v9-vffp: Duplicate Advisory: Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification

> This advisory was withdrawn on 2026-10-09T20:52:09Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-69rj-q3v9-vffp |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:52:09Z |
| Withdrawn | 2026-10-09T20:52:09Z |
| Reviewed by GitHub | 2026-10-09T20:52:09Z |
| Published by NVD | 2026-09-15T16:17:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | introduced 0, last_affected 2.5.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-4vh2-39rq-rq8j. This link is maintained to preserve external references.

##### Original Description
Vikunja before 2.6.0 fails to apply pixel decode limits to avatar and project-background upload endpoints, allowing authenticated users to upload crafted images that decode to excessive pixel counts. Attackers can upload small images with extreme aspect ratios that consume significant CPU and memory during processing, causing denial of service through repeated or concurrent uploads.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-4vh2-39rq-rq8j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91971>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-denial-of-service-via-avatar-upload>

## Additional data

- **aliases**: (none)
