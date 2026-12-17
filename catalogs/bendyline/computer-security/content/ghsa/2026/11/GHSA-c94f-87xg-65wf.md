---
id: "ghsa-c94f-87xg-65wf"
title: "GHSA-c94f-87xg-65wf: Silverstripe Framework: RCE via i18nTextCollectorTask writer parameter"
aliases:
  - "GHSA-c94f-87xg-65wf"
  - "CVE-2026-91115"
order: 79738883
ghsa:
  id: "GHSA-c94f-87xg-65wf"
  severity: "HIGH"
  published: "2026-11-16T22:35:12Z"
  modified: "2026-11-16T22:35:12Z"
  ecosystems:
    - "Packagist"
  packages:
    - "silverstripe/framework"
  cwes:
    - "CWE-470"
---

# GHSA-c94f-87xg-65wf: Silverstripe Framework: RCE via i18nTextCollectorTask writer parameter

| Field | Value |
| --- | --- |
| Advisory | GHSA-c94f-87xg-65wf |
| Aliases | CVE-2026-91115 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-470](https://cwe.mitre.org/data/definitions/470.html) |
| Published | 2026-11-16T22:35:12Z |
| Modified | 2026-11-16T22:35:12Z |
| Reviewed by GitHub | 2026-11-16T22:35:12Z |
| Published by NVD | 2026-11-16T17:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | silverstripe/framework | introduced 6.0.0, fixed 6.2.13 |  |

## Details

##### Impact
The writer option of the i18nTextCollectorTask dev task was passed to the injector without validation. A crafted dev task URL could create arbitrary objects with attacker-controlled constructor arguments and run code on the server. Because the dev task did not ask for confirmation, an administrator could be tricked into running it by following a link. On a site in dev mode, no login was needed. CMS 5 is not affected.

##### Reported by
Jack Wallace

## References

- WEB: <https://github.com/silverstripe/silverstripe-framework/security/advisories/GHSA-c94f-87xg-65wf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-91115>
- WEB: <https://github.com/silverstripe/silverstripe-framework/pull/12035>
- WEB: <https://github.com/silverstripe/silverstripe-framework/commit/2df498b1fad25db95dbd882117dcd0527a5fdbfa>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/silverstripe/framework/CVE-2026-91115.yaml>
- PACKAGE: <https://github.com/silverstripe/silverstripe-framework>
- WEB: <https://github.com/silverstripe/silverstripe-framework/releases/tag/6.2.13>
- WEB: <https://www.silverstripe.org/download/security-releases/cve-2026-91115>
