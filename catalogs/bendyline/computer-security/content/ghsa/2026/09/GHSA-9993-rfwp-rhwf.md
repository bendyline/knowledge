---
id: "ghsa-9993-rfwp-rhwf"
title: "GHSA-9993-rfwp-rhwf: ZITADEL: MFA bypass via session reuse in Login V2"
aliases:
  - "GHSA-9993-rfwp-rhwf"
  - "CVE-2026-85056"
order: 79739075
ghsa:
  id: "GHSA-9993-rfwp-rhwf"
  severity: "HIGH"
  published: "2026-09-24T18:19:35Z"
  modified: "2026-09-24T18:19:35Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/zitadel/zitadel"
---

# GHSA-9993-rfwp-rhwf: ZITADEL: MFA bypass via session reuse in Login V2

| Field | Value |
| --- | --- |
| Advisory | GHSA-9993-rfwp-rhwf |
| Aliases | CVE-2026-85056 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N` |
| Published | 2026-09-24T18:19:35Z |
| Modified | 2026-09-24T18:19:35Z |
| Reviewed by GitHub | 2026-09-24T18:19:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/zitadel/zitadel | introduced 0, fixed 1.80.0-v2.20.0.20260717062356-56f4798ed31f |  |

## Details

##### Summary

A vulnerability in ZITADEL’s Login V2 UI allowed a password-verified browser session to be reused for a new authentication request without re-checking a user’s enrolled second factor (TOTP, OTP, or U2F). An attacker who already knows valid credentials can fully authenticate to an application without completing MFA.

##### Impact

ZITADEL Login V2 issues a session as soon as the user’s password is verified, before the MFA challenge is completed. If the MFA step is abandoned (for example by navigating back) and login is started again, Login V2 may reuse that existing session instead of requiring the second factor.

Session validity checks only enforced MFA verification when the organization’s login policy had **Force MFA** (or **Force MFA for local users only**) enabled. They did not treat a voluntarily enrolled second factor as required. In the common case where MFA is available on the user but not organization-mandated, a password-only session was treated as fully authenticated and used to complete the OIDC or SAML callback, bypassing the user’s second factor.

**Scope note:** This issue affects **customer applications** that authenticate users through the hosted **Login V2** UI (OIDC/SAML). It does **not** affect Login V1. It also does **not** affect authentication to ZITADEL itself — including the Console, the Management/Admin APIs, and user self-management — even when Login V2 is enabled.

##### Affected Versions

Systems running one of the following versions are affected:

* **4.x:** `4.0.0` through `4.16.0` (including RC versions)

##### Patches

The vulnerability has been addressed in the latest releases. The patch ensures Login V2 validates that any second factor enrolled on the user has been verified before an existing session can be reused to complete authentication.

* **4.x**: Upgrade to \$\ge\$ [4.16.1](https://github.com/zitadel/zitadel/releases/tag/v4.16.1)

##### Workarounds

If an immediate upgrade is not possible, enable **Force MFA** (or **Force MFA for local users only**, if you want to exempt IdP/federated logins) in the affected organization’s — or the instance default — login policy. This makes second-factor verification mandatory for password logins and closes this session-reuse bypass.

Note that this is a broader policy change (MFA becomes mandatory for the scoped local logins) rather than a narrow fix limited to users who already self-enrolled a second factor.

##### Questions

If you have any questions or comments about this advisory, please email us at [security@zitadel.com](mailto:security@zitadel.com)

##### Credits

Thanks to Philippe Wechsler ([@MadMonkey87](https://github.com/MadMonkey87)) for finding and reporting the vulnerability.

## References

- WEB: <https://github.com/zitadel/zitadel/security/advisories/GHSA-9993-rfwp-rhwf>
- WEB: <https://github.com/zitadel/zitadel/commit/049dbb25a56587fb3980c85c99819cad69f637db>
- WEB: <https://github.com/zitadel/zitadel/commit/56f4798ed31fc1cfcd9a0e7f6f0152289d2fdc43>
- PACKAGE: <https://github.com/zitadel/zitadel>
- WEB: <https://github.com/zitadel/zitadel/releases/tag/v4.16.1>

## Additional data

### Database specific

- cwe_ids: (none)
