---
id: "ghsa-g7vj-c29h-3h5m"
title: "GHSA-g7vj-c29h-3h5m: FriendsOfFlarum OAuth: Unauthenticated account takeover via unverified email trust in Discord OAuth provider"
aliases:
  - "GHSA-g7vj-c29h-3h5m"
  - "CVE-2026-92161"
order: 79739074
ghsa:
  id: "GHSA-g7vj-c29h-3h5m"
  severity: "CRITICAL"
  published: "2026-09-25T15:55:07Z"
  modified: "2026-09-25T20:30:07Z"
  ecosystems:
    - "Packagist"
  packages:
    - "fof/oauth"
  cwes:
    - "CWE-345"
---

# GHSA-g7vj-c29h-3h5m: FriendsOfFlarum OAuth: Unauthenticated account takeover via unverified email trust in Discord OAuth provider

| Field | Value |
| --- | --- |
| Advisory | GHSA-g7vj-c29h-3h5m |
| Aliases | CVE-2026-92161 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Published | 2026-09-25T15:55:07Z |
| Modified | 2026-09-25T20:30:07Z |
| Reviewed by GitHub | 2026-09-25T15:55:07Z |
| Published by NVD | 2026-09-25T16:17:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | fof/oauth | introduced 0, fixed 1.7.4 |  |
| Packagist | fof/oauth | introduced 2.0.0-beta.1, fixed 2.0.0-beta.4 |  |

## Details

##### Impact

An unauthenticated account takeover vulnerability exists in `fof/oauth` when the Discord OAuth provider is enabled.

Discord allows an account to use an unverified email address when its phone number has been verified. During OAuth authentication, Discord may return that email address with `"verified": false`.

Affected versions of `fof/oauth` did not validate this flag and passed the email address to Flarum core as trusted via `provideTrustedEmail()`. Flarum core could then match the trusted email address to an existing user, link the attacker-controlled Discord identity to that user, and authenticate the attacker as the victim.

An attacker who knows a user's email address can therefore take over the corresponding Flarum account without knowing its password or requiring any interaction from the victim. This includes administrator accounts.

###### Preconditions for exploitation

1. Discord sign-in is enabled on the forum.
2. The victim has a Flarum account with a known email address.
3. The victim's email address is not already associated with a Discord account.
4. The attacker creates or configures a Discord account using the victim's email address without verifying it and verifies a phone number instead.
5. The attacker authenticates to the forum using that Discord account.

The issue is specific to Discord's ability to return an unverified email address through OAuth. Other bundled providers were not confirmed to be practically exploitable through the same method because they only return verified or confirmed email addresses in the relevant authentication flow.

##### Patched Versions

- [1.7.4](https://github.com/FriendsOfFlarum/oauth/releases/tag/1.7.4)
- [2.0.0-beta.4](https://github.com/FriendsOfFlarum/oauth/releases/tag/2.0.0-beta.4)

##### Workarounds

Administrators who cannot update immediately should disable the Discord OAuth provider in the extension settings.

##### Credits

Reported by @faran1512

## References

- WEB: <https://github.com/FriendsOfFlarum/oauth/security/advisories/GHSA-g7vj-c29h-3h5m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92161>
- WEB: <https://github.com/FriendsOfFlarum/oauth/commit/baca3466b3b7be51c70a7e0ba966901aefeb344a>
- WEB: <https://github.com/FriendsOfFlarum/oauth/commit/bb4bf376832e6bb68c579715d2a4b5a92c4a2567>
- PACKAGE: <https://github.com/FriendsOfFlarum/oauth>
- WEB: <https://github.com/FriendsOfFlarum/oauth/releases/tag/1.7.4>
- WEB: <https://github.com/FriendsOfFlarum/oauth/releases/tag/2.0.0-beta.4>
