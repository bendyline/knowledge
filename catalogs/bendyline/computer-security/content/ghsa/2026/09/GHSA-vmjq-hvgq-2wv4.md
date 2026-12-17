---
id: "ghsa-vmjq-hvgq-2wv4"
title: "GHSA-vmjq-hvgq-2wv4: 9router: Mass assignment in PATCH /api/settings allows authenticated authorization downgrade"
aliases:
  - "GHSA-vmjq-hvgq-2wv4"
  - "CVE-2026-56679"
order: 79739076
ghsa:
  id: "GHSA-vmjq-hvgq-2wv4"
  severity: "HIGH"
  published: "2026-09-23T18:12:33Z"
  modified: "2026-09-23T18:12:33Z"
  ecosystems:
    - "npm"
  packages:
    - "9router"
  cwes:
    - "CWE-915"
---

# GHSA-vmjq-hvgq-2wv4: 9router: Mass assignment in PATCH /api/settings allows authenticated authorization downgrade

| Field | Value |
| --- | --- |
| Advisory | GHSA-vmjq-hvgq-2wv4 |
| Aliases | CVE-2026-56679 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-09-23T18:12:33Z |
| Modified | 2026-09-23T18:12:33Z |
| Reviewed by GitHub | 2026-09-23T18:12:33Z |
| Published by NVD | 2026-07-15T21:16:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | 9router | introduced 0, fixed 0.5.4 | \<= 0.5.2 |

## Details

##### Summary
The `PATCH /api/settings` endpoint writes the entire request body to persistent settings without a field whitelist. An authenticated user can set security-critical fields that are not meant to be modifiable here — notably `requireLogin`. Setting `requireLogin: false` disables authentication for the whole application, exposing all protected routes (e.g. `/api/keys`, `/api/providers`) to unauthenticated access.

##### Details
Root cause is unfiltered mass assignment (CWE-915):

- `src/app/api/settings/route.js` (PATCH handler) parses the body and passes it to `updateSettings(body)`, with special handling only for `newPassword` and `oidcClientSecret`. All other fields pass through.
- `src/lib/db/repos/settingsRepo.js` — `updateSettings` does `next = { ...current, ...updates }`, so any key in the body overwrites stored settings, including `requireLogin`, `tunnelDashboardAccess`, `authMode`.
- `src/dashboardGuard.js` — `isAuthenticated` returns `true` whenever `settings.requireLogin === false`, bypassing auth on all protected routes.

This is distinct from CVE-2026-5842 (CWE-285, pre-auth bypass on `/api`, patched in 0.3.75). This finding requires a valid authenticated session and abuses input handling, not missing authentication.

##### PoC
Instance on `localhost:20128`, default password `123456`.

1. Authenticate, capture session:
   `POST /api/auth/login` body `{"password":"123456"}` → `200 {"success":true}`
2. Mass-assign with the authenticated session:
   `PATCH /api/settings` body `{"requireLogin":false}` → `200`, response confirms `"requireLogin":false`
3. Verify bypass with NO session/credentials:
   `GET /api/keys` → `200`, returns full API key list unauthenticated
4. Cleanup (authenticated): `PATCH /api/settings` body `{"requireLogin":true}` → `GET /api/keys` returns `401` again

##### Impact
Post-authentication mass assignment. Any authenticated user (including one using the default password) can disable authentication globally, then read all stored API keys and provider connection data without credentials, and toggle tunnel/dashboard exposure. Escalates to remote full compromise when chained with the default password `123456` on an instance exposed via tunnel (`tunnelDashboardAccess` defaults to `true`).

##### Suggested fix
Whitelist user-configurable fields in the PATCH handler; move security-critical fields (`requireLogin`, `tunnelDashboardAccess`, `authMode`) to a dedicated endpoint requiring re-authentication (current-password re-entry), mirroring the existing DB export/import re-auth flow.

## References

- WEB: <https://github.com/decolua/9router/security/advisories/GHSA-vmjq-hvgq-2wv4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-56679>
- PACKAGE: <https://github.com/decolua/9router>
