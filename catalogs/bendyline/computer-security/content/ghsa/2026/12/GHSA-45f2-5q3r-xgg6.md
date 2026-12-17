---
id: "ghsa-45f2-5q3r-xgg6"
title: "GHSA-45f2-5q3r-xgg6: ZITADEL: Unauthenticated account takeover via passkey enrollment on Login V1 and Login V2"
aliases:
  - "GHSA-45f2-5q3r-xgg6"
  - "CVE-2026-110796"
order: 79738790
ghsa:
  id: "GHSA-45f2-5q3r-xgg6"
  severity: "CRITICAL"
  published: "2026-12-09T19:50:49Z"
  modified: "2026-12-09T19:50:50Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/zitadel/zitadel"
  cwes:
    - "CWE-287"
    - "CWE-306"
---

# GHSA-45f2-5q3r-xgg6: ZITADEL: Unauthenticated account takeover via passkey enrollment on Login V1 and Login V2

| Field | Value |
| --- | --- |
| Advisory | GHSA-45f2-5q3r-xgg6 |
| Aliases | CVE-2026-110796 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-306](https://cwe.mitre.org/data/definitions/306.html) |
| Published | 2026-12-09T19:50:49Z |
| Modified | 2026-12-09T19:50:50Z |
| Reviewed by GitHub | 2026-12-09T19:50:49Z |
| Published by NVD | 2026-12-08T19:17:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/zitadel/zitadel | introduced 1.80.0-v2.20.0.20250304110930-0c87a96e2c35, fixed 1.80.0-v2.20.0.20260729034556-6fa5c0e66275 |  |

## Details

##### Summary

ZITADEL’s hosted login UIs allowed an unauthenticated attacker who knows only a victim’s login name to register an attacker-controlled passkey (or other authenticator) on the victim’s account, then complete login as that user. Enrollment was accepted on an identify-only login session/request—after the username was submitted, but before any password or other primary factor was verified.

##### Impact

An attacker who knows a valid login name can take over the corresponding account without knowing the password, using an existing passkey, completing MFA, or interacting with the victim.

This affects applications that authenticate users through ZITADEL’s hosted **Login V2** and/or legacy **Login V1** UI (OIDC/SAML). Existing passwords or second factors on the account do not prevent enrollment of the additional attacker-controlled authenticator.

Legitimate passkey registration via emailed init/registration codes is unaffected in intent; the vulnerability was that login flows accepted enrollment without that proof of possession (or a prior authentication).

##### Affected Versions

Systems running one of the following versions are affected:

* **4.x:** `4.0.0` through `4.16.1` (including RC versions)
* **3.x:** `3.0.0` through `3.4.13` (including RC versions)

##### Patches

The vulnerability has been addressed in the latest releases. Login V2 now requires a verified primary factor (or a legitimate onboarding/user-verification path) before authenticator enrollment. Login V1 no longer allows passwordless setup from an auth request and only accepts the emailed init-code registration path.

* **4.x**: Upgrade to \$\ge\$ [4.16.2](https://github.com/zitadel/zitadel/releases/tag/v4.16.2)
* **3.x**: Upgrade to \$\ge\$ [3.4.14](https://github.com/zitadel/zitadel/releases/tag/v3.4.14)

##### Workarounds

The recommended solution is to upgrade to a patched version. There is no configuration that fully closes this gap on unpatched versions.

##### Questions

If you have any questions or comments about this advisory, please email us at [security@zitadel.com](mailto:security@zitadel.com)

##### Credits

Thanks to:

- Michael Wollner from Deutsche Telekom AG ([@Ibonok](https://github.com/Ibonok)) for reporting the Login V2 issue
- Lucas Dodgson from InfoGuard Labs ([@lucasdodgson](https://github.com/lucasdodgson)) for independently reporting the Login V1 and Login V2 issues
- [Dor Konis](http://github.com/dkonis), [Feras Daragma](http://github.com/FerasTr) and [Peleg Wasserman](http://github.com/pelegw) from GE Vernova
- Adam Korczynski from Ada Logics ([@AdamKorcz](https://github.com/AdamKorcz)) for reporting the Login V2 issue with the help of Anthropic

## References

- WEB: <https://github.com/zitadel/zitadel/security/advisories/GHSA-45f2-5q3r-xgg6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-110796>
- WEB: <https://github.com/zitadel/zitadel/commit/6fa5c0e662756d34b933a4eedc4a1ab8da72e596>
- WEB: <https://github.com/zitadel/zitadel/commit/c20d6132965654bb761cd9009a5f013be2b5cf68>
- WEB: <https://github.com/zitadel/zitadel/commit/dd975b8fc5bb20236b8ad535ebf4567d4e10f2f8>
- PACKAGE: <https://github.com/zitadel/zitadel>
- WEB: <https://github.com/zitadel/zitadel/releases/tag/v3.4.14>
- WEB: <https://github.com/zitadel/zitadel/releases/tag/v4.16.2>
