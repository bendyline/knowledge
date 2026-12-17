---
id: "ghsa-2gc7-j998-5xx6"
title: "GHSA-2gc7-j998-5xx6: Nginx UI: Account Takeover via Missing `RequireSecureSession` on User Management Endpoint"
aliases:
  - "GHSA-2gc7-j998-5xx6"
  - "CVE-2026-84314"
order: 79738984
ghsa:
  id: "GHSA-2gc7-j998-5xx6"
  severity: "HIGH"
  published: "2026-10-15T20:11:45Z"
  modified: "2026-10-15T20:11:45Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/0xJacky/Nginx-UI"
  cwes:
    - "CWE-285"
---

# GHSA-2gc7-j998-5xx6: Nginx UI: Account Takeover via Missing \`RequireSecureSession\` on User Management Endpoint

| Field | Value |
| --- | --- |
| Advisory | GHSA-2gc7-j998-5xx6 |
| Aliases | CVE-2026-84314 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html) |
| Published | 2026-10-15T20:11:45Z |
| Modified | 2026-10-15T20:11:45Z |
| Reviewed by GitHub | 2026-10-15T20:11:45Z |
| Published by NVD | 2026-10-12T21:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/0xJacky/Nginx-UI | introduced 0, fixed 1.9.10-0.20260703131214-23d1934099b0 |  |

## Details

##### Summary
`POST /api/users/:id` allows any authenticated user to change any other user's password without `RequireSecureSession` (2FA verification). In contrast, the self password change endpoint `POST /api/user/password` correctly requires `RequireSecureSession`. This inconsistency enables any authenticated user to take over the initial admin account (user ID 1) by simply changing its password.

##### Details
nginx-ui enforces `RequireSecureSession` middleware on sensitive operations such as self password change (`api/user/router.go:55`), self profile update (`api/user/router.go:54`), settings modification (`api/settings/router.go:12`), and config file deletion/rename (`api/config/router.go:16-21`).

However, the user management endpoint registered in `InitManageUserRouter` (`api/user/user.go:31-68`) is mounted on the `g` router group (`router/routers.go:92`) which only applies `middleware.AuthRequired()` and `middleware.Proxy()` — **no `RequireSecureSession()`**.

As a result, `POST /api/users/:id` with a `password` field in the JSON body updates the target user's password with only basic JWT authentication. No 2FA or secure session verification is performed, even if the target user has 2FA enabled.

The attack flow:

1. Attacker authenticates as any user (e.g., user ID 2).
2. Attacker sends `POST /api/users/1` with `{"password": "attacker-chosen"}`.
3. Admin (user ID 1) password is changed. All existing admin tokens are invalidated (`api/user/user.go:48-49`).
4. Attacker logs in as admin with the new password.
5. Admin is locked out.


##### PoC
[poc.zip](https://github.com/user-attachments/files/26971275/poc.zip)

Please extract the uploaded compressed file before proceeding

1. docker compose up -d
2. python3 poc.py

스크린샷 2026-04-22 오후 10 26 29


##### Impact
- Any authenticated user can change any other user's password, including the initial admin (user ID 1).
- Full account takeover of the admin account.

## References

- WEB: <https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-2gc7-j998-5xx6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84314>
- WEB: <https://github.com/0xJacky/nginx-ui/commit/23d1934099b05b2a01589b48129dc3d3159d91c2>
- PACKAGE: <https://github.com/0xJacky/nginx-ui>
- WEB: <https://github.com/0xJacky/nginx-ui/releases/tag/v2.4.1>
