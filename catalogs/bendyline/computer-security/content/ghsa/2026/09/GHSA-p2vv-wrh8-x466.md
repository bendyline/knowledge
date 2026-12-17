---
id: "ghsa-p2vv-wrh8-x466"
title: "GHSA-p2vv-wrh8-x466: Duplicate Advisory: Vikunja: CalDAV and feeds BasicAuth endpoints have no rate limit, bypassing the anti-brute-force floor on account passwords"
aliases:
  - "GHSA-p2vv-wrh8-x466"
order: 79739084
ghsa:
  id: "GHSA-p2vv-wrh8-x466"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:51:57Z"
  withdrawn: "2026-10-09T20:51:57Z"
  ecosystems:
    - "Go"
  packages:
    - "code.vikunja.io/api"
  cwes:
    - "CWE-307"
---

# GHSA-p2vv-wrh8-x466: Duplicate Advisory: Vikunja: CalDAV and feeds BasicAuth endpoints have no rate limit, bypassing the anti-brute-force floor on account passwords

> This advisory was withdrawn on 2026-10-09T20:51:57Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-p2vv-wrh8-x466 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-307](https://cwe.mitre.org/data/definitions/307.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:51:57Z |
| Withdrawn | 2026-10-09T20:51:57Z |
| Reviewed by GitHub | 2026-10-09T20:51:57Z |
| Published by NVD | 2026-09-15T16:17:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | code.vikunja.io/api | introduced 0, last_affected 2.5.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-m469-88xx-8rx2. This link is maintained to preserve external references.

##### Original Description
Vikunja before 2.6.0 contains an authentication bypass vulnerability in CalDAV BasicAuth endpoints that lack rate limiting protection. Remote unauthenticated attackers can issue unbounded credential-guessing requests against /dav, /.well-known, and /feeds routes to bypass the instance's anti-brute-force controls and compromise password-only accounts.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-m469-88xx-8rx2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91973>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-authentication-bypass-via-caldav-basicauth>

## Additional data

- **aliases**: (none)
