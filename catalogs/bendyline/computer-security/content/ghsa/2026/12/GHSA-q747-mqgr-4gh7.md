---
id: "ghsa-q747-mqgr-4gh7"
title: "GHSA-q747-mqgr-4gh7: better-auth: Phone numbers can be claimed before they are verified"
aliases:
  - "GHSA-q747-mqgr-4gh7"
  - "CVE-2026-141323"
order: 79738777
ghsa:
  id: "GHSA-q747-mqgr-4gh7"
  severity: "HIGH"
  published: "2026-12-22T18:41:51Z"
  modified: "2026-12-22T18:41:52Z"
  ecosystems:
    - "npm"
  packages:
    - "better-auth"
  cwes:
    - "CWE-287"
    - "CWE-345"
    - "CWE-706"
---

# GHSA-q747-mqgr-4gh7: better-auth: Phone numbers can be claimed before they are verified

| Field | Value |
| --- | --- |
| Advisory | GHSA-q747-mqgr-4gh7 |
| Aliases | CVE-2026-141323 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-706](https://cwe.mitre.org/data/definitions/706.html) |
| Published | 2026-12-22T18:41:51Z |
| Modified | 2026-12-22T18:41:52Z |
| Reviewed by GitHub | 2026-12-22T18:41:51Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | better-auth | introduced 0.4.12-beta.7, fixed 1.7.16 |  |
| npm | better-auth | introduced 1.8.0-beta.0, fixed 1.8.0-beta.5 |  |

## Details

#### Am I affected?

You are affected if you use the phone number plugin from `better-auth` 0.4.12-beta.7 or later.

The shared code problem below affects 1.2.6-beta.8 and later, when you have not set a custom `verifyOTP` function.

#### Summary

**Unverified numbers.** Sign-up and other flows could save a phone number on an account before anyone proved they own it. Phone sign-in then picked whichever account held the number. A one-time code (OTP) proves who controls the phone, not who owns that account.

**Shared codes.** Phone verification codes were stored next to codes from other flows without a separate namespace. Wrong phone attempts could delete a pending code that another flow issued to a different user.

#### Impact

An attacker can save a victim's phone number on an account the attacker controls. When the victim later signs in with a valid OTP sent to their own phone, the victim gets a session for the attacker's account. Data the victim then enters may become available to the attacker. The attacker does not intercept or bypass the OTP, and does not get into the victim's own account.

With the shared code problem, anyone who can predict a pending code's record identifier can cancel it repeatedly. This blocks that user's sign-in or recovery attempt. It does not give access to the account.

#### Patches

Upgrade `better-auth` to 1.7.16, or to 1.8.0-beta.5 on the beta line.

1.7.16 stops new unverified numbers. Sign-up and sign-in requests that send a `phoneNumber` are rejected, and a number from a social profile is not stored, including on account linking. 1.8.0-beta.5 also requires proof of account ownership before a pending number is verified, which covers numbers saved before the upgrade.

On 1.7.16, clear numbers saved before the upgrade as shown in Workarounds.

#### Workarounds

Clear phone numbers that were never verified. For example, on PostgreSQL with the default schema names:

```sql
UPDATE "user" SET "phoneNumber" = NULL
WHERE "phoneNumber" IS NOT NULL AND "phoneNumberVerified" IS NOT TRUE;
```

Users who had not finished verification need to add their number again.

Until you upgrade, stop public flows from saving `phoneNumber` before verification, for example by removing it from sign-up request bodies. A strict `phoneNumberValidator` reduces the shared code problem but does not fix it.

#### Technical details

Phone OTP sign-in and verification looked up the account by `phoneNumber` without requiring `phoneNumberVerified`. 1.7.16 rejects a `phoneNumber` in sign-up and sign-in request bodies, drops an unverified number from `createUser` data and social profiles, and drops an unverified number written during a request outside the plugin's verification path and the admin update route. Verification codes now use a phone-specific identifier. With `requireVerification`, phone password reset now also needs a verified number.

## References

- WEB: <https://github.com/better-auth/better-auth/security/advisories/GHSA-q747-mqgr-4gh7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-141323>
- WEB: <https://github.com/better-auth/better-auth/pull/12198>
- WEB: <https://github.com/better-auth/better-auth/commit/f25081ac0476a9a4295f7a9736ae7239974c7b1e>
- PACKAGE: <https://github.com/better-auth/better-auth>
- WEB: <https://github.com/better-auth/better-auth/blob/v1.7.15/packages/better-auth/src/plugins/phone-number/routes.ts#L289-L292>
- WEB: <https://github.com/better-auth/better-auth/releases/tag/v1.7.16>
- WEB: <https://github.com/better-auth/better-auth/releases/tag/v1.8.0-beta.5>
- WEB: <https://www.vulncheck.com/advisories/better-auth-1.2.6-beta.8-before-1.7.16-authentication-bypass-via-phone-number-plugin-verification>
