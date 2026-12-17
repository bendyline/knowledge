---
id: "ghsa-m4vj-wr5q-cmvr"
title: "GHSA-m4vj-wr5q-cmvr: Duplicate Advisory: Vikunja: Every /api/v2 pre-auth endpoint is unthrottled on a stock install while its /api/v1 twin is rate limited"
aliases:
  - "GHSA-m4vj-wr5q-cmvr"
order: 79739084
ghsa:
  id: "GHSA-m4vj-wr5q-cmvr"
  severity: "HIGH"
  published: "2026-09-15T18:32:30Z"
  modified: "2026-10-09T20:50:59Z"
  withdrawn: "2026-10-09T20:50:59Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/go-vikunja/vikunja"
  cwes:
    - "CWE-307"
---

# GHSA-m4vj-wr5q-cmvr: Duplicate Advisory: Vikunja: Every /api/v2 pre-auth endpoint is unthrottled on a stock install while its /api/v1 twin is rate limited

> This advisory was withdrawn on 2026-10-09T20:50:59Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-m4vj-wr5q-cmvr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-307](https://cwe.mitre.org/data/definitions/307.html) |
| Published | 2026-09-15T18:32:30Z |
| Modified | 2026-10-09T20:50:59Z |
| Withdrawn | 2026-10-09T20:50:59Z |
| Reviewed by GitHub | 2026-10-09T20:50:59Z |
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
This advisory has been withdrawn because it is a duplicate of GHSA-6rvj-qwjf-3m4q. This link is maintained to preserve external references.

##### Original Description
Vikunja versions before 2.6.0 fail to apply rate limiting to /api/v2 public authentication endpoints including login, register, password-reset, and OAuth token routes. Remote unauthenticated attackers can perform unbounded credential guessing, account enumeration, and password-reset flooding attacks without throttling restrictions.

## References

- WEB: <https://github.com/go-vikunja/vikunja/security/advisories/GHSA-6rvj-qwjf-3m4q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91972>
- WEB: <https://www.vulncheck.com/advisories/vikunja-before-2.6.0-authentication-bypass-via-unthrottled-api>

## Additional data

- **aliases**: (none)
