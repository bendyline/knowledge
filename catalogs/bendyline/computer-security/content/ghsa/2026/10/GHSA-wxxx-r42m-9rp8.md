---
id: "ghsa-wxxx-r42m-9rp8"
title: "GHSA-wxxx-r42m-9rp8: Duplicate Advisory: Nodemailer: Quadratic (O(n^2)) DKIM header unfolding lets a large folded header cause remote denial of service during signing"
aliases:
  - "GHSA-wxxx-r42m-9rp8"
order: 79738984
ghsa:
  id: "GHSA-wxxx-r42m-9rp8"
  severity: "HIGH"
  published: "2026-10-15T00:31:19Z"
  modified: "2026-10-22T16:06:03Z"
  withdrawn: "2026-10-22T16:06:03Z"
  ecosystems:
    - "npm"
  packages:
    - "nodemailer"
  cwes:
    - "CWE-400"
---

# GHSA-wxxx-r42m-9rp8: Duplicate Advisory: Nodemailer: Quadratic (O(n^2)) DKIM header unfolding lets a large folded header cause remote denial of service during signing

> This advisory was withdrawn on 2026-10-22T16:06:03Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wxxx-r42m-9rp8 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-15T00:31:19Z |
| Modified | 2026-10-22T16:06:03Z |
| Withdrawn | 2026-10-22T16:06:03Z |
| Reviewed by GitHub | 2026-10-22T16:06:03Z |
| Published by NVD | 2026-10-14T23:17:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | nodemailer | introduced 3.0.0, last_affected 10.0.9 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-39m8-27wv-hr27. This link is maintained to preserve external references.

#### Original Description
Nodemailer from 3.0.0 before 10.0.10 contains a denial of service vulnerability in MessageParser.parseHeaders that allows users to exhaust CPU through quadratic header unfolding. Attackers can supply large recipient lists or long headers that fold into tens of thousands of continuation lines, blocking the Node.js event loop during DKIM signing.

## References

- WEB: <https://github.com/nodemailer/nodemailer/security/advisories/GHSA-39m8-27wv-hr27>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-110871>
- WEB: <https://www.vulncheck.com/advisories/nodemailer-3.0.0-before-10.0.10-quadratic-dkim-header-unfolding-denial-of-service>

## Additional data

- **aliases**: (none)
