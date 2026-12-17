---
id: "ghsa-c3rg-jwq9-3233"
title: "GHSA-c3rg-jwq9-3233: Convex Auth: Sign-in rate limiting bypass allows verification code brute force"
aliases:
  - "GHSA-c3rg-jwq9-3233"
  - "CVE-2026-141544"
order: 79738797
ghsa:
  id: "GHSA-c3rg-jwq9-3233"
  severity: "HIGH"
  published: "2026-12-02T21:14:18Z"
  modified: "2026-12-14T17:51:07Z"
  ecosystems:
    - "npm"
  packages:
    - "@convex-dev/auth"
  cwes:
    - "CWE-307"
---

# GHSA-c3rg-jwq9-3233: Convex Auth: Sign-in rate limiting bypass allows verification code brute force

| Field | Value |
| --- | --- |
| Advisory | GHSA-c3rg-jwq9-3233 |
| Aliases | CVE-2026-141544 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-307](https://cwe.mitre.org/data/definitions/307.html) |
| Published | 2026-12-02T21:14:18Z |
| Modified | 2026-12-14T17:51:07Z |
| Reviewed by GitHub | 2026-12-02T21:14:18Z |
| Published by NVD | 2026-12-11T23:17:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @convex-dev/auth | introduced 0, fixed 0.0.95 |  |

## Details

##### Impact
Apps using an Email or Phone OTP provider could allow an unauthenticated caller unlimited attempts at guessing a verification code.

Exposure depends on the length of the code the provider generates. Short numeric codes (fewer than 8 digits) are reachable by brute force within their lifetime; longer ones are much less so.

##### Patches
Upgrading to v0.0.95 closes the attack vector with no further changes required.

##### Workarounds
If unable to patch, ensuring `generateVerificationToken` returns a minimum 8 digit code greatly reduces risk.

## References

- WEB: <https://github.com/convex/convex-auth/security/advisories/GHSA-c3rg-jwq9-3233>
- WEB: <https://github.com/get-convex/convex-auth/security/advisories/GHSA-c3rg-jwq9-3233>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-141544>
- WEB: <https://github.com/convex/convex-auth/releases/tag/v0.0.95>
- PACKAGE: <https://github.com/get-convex/convex-auth>
