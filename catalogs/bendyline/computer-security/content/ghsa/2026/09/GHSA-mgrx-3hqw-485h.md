---
id: "ghsa-mgrx-3hqw-485h"
title: "GHSA-mgrx-3hqw-485h: Duplicate Advisory: INVITED users auto-promoted via SSO email match (invite-token bypass)"
aliases:
  - "GHSA-mgrx-3hqw-485h"
order: 79739073
ghsa:
  id: "GHSA-mgrx-3hqw-485h"
  severity: "CRITICAL"
  published: "2026-09-26T15:31:13Z"
  modified: "2026-11-05T15:18:06Z"
  withdrawn: "2026-11-05T15:18:06Z"
  ecosystems:
    - "npm"
  packages:
    - "flowise"
  cwes:
    - "CWE-287"
---

# GHSA-mgrx-3hqw-485h: Duplicate Advisory: INVITED users auto-promoted via SSO email match (invite-token bypass)

> This advisory was withdrawn on 2026-11-05T15:18:06Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-mgrx-3hqw-485h |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:L/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-09-26T15:31:13Z |
| Modified | 2026-11-05T15:18:06Z |
| Withdrawn | 2026-11-05T15:18:06Z |
| Reviewed by GitHub | 2026-11-05T15:18:06Z |
| Published by NVD | 2026-09-26T14:16:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | flowise | introduced 0, last_affected 3.1.4 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-vf3j-89vf-r697. This link is maintained to preserve external references.

##### Original Description
Flowise through 3.1.4 (Enterprise/platform mode with SSO enabled) contains an authentication bypass in the SSO login path. When an SSO callback arrives with an email matching a user whose status is INVITED, verifyAndLogin (SSOBase.ts:80-94) copies the user record from the database — including the server-stored single-use invitation tempToken — into the data passed to AccountService.register(). The register handler's token lookup, email match, and expiry checks therefore pass trivially against the server's own token instead of a caller-supplied one, and the account and its organization membership are flipped to ACTIVE. As a result, anyone able to authenticate at any configured SSO provider using a pending invitee's email address as the email claim can take over that invitation and obtain the invited user's access to the organization without ever possessing the emailed invitation token, for as long as the invitation is valid (24 hours by default). At the time of the advisory no patched version was available.

## References

- WEB: <https://github.com/FlowiseAI/Flowise/security/advisories/GHSA-vf3j-89vf-r697>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100606>
- PACKAGE: <https://github.com/FlowiseAI/Flowise>
- WEB: <https://www.vulncheck.com/advisories/flowise-through-3.1.4-authentication-bypass-via-sso-email-match>

## Additional data

- **aliases**: (none)
