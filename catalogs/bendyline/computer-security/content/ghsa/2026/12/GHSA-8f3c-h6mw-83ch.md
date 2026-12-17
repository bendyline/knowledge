---
id: "ghsa-8f3c-h6mw-83ch"
title: "GHSA-8f3c-h6mw-83ch: silverstripe/userforms allows server-side template injection in email subjects"
aliases:
  - "GHSA-8f3c-h6mw-83ch"
  - "CVE-2026-88991"
order: 79738796
ghsa:
  id: "GHSA-8f3c-h6mw-83ch"
  severity: "HIGH"
  published: "2026-12-03T17:41:03Z"
  modified: "2026-12-03T17:41:03Z"
  ecosystems:
    - "Packagist"
  packages:
    - "silverstripe/userforms"
  cwes:
    - "CWE-1336"
---

# GHSA-8f3c-h6mw-83ch: silverstripe/userforms allows server-side template injection in email subjects

| Field | Value |
| --- | --- |
| Advisory | GHSA-8f3c-h6mw-83ch |
| Aliases | CVE-2026-88991 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1336](https://cwe.mitre.org/data/definitions/1336.html) |
| Published | 2026-12-03T17:41:03Z |
| Modified | 2026-12-03T17:41:03Z |
| Reviewed by GitHub | 2026-12-03T17:41:03Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | silverstripe/userforms | introduced 0, fixed 6.4.10 |  |
| Packagist | silverstripe/userforms | introduced 7.0.0-alpha1, fixed 7.1.4 |  |
| Packagist | silverstripe/userforms | versions 8.x-dev |  |

## Details

##### Impact
The email subject of a user-defined form email recipient was rendered as a template when the form was submitted. A CMS author who can edit user defined forms could use template code in this field to run code on the server.

##### Patches
This vulnerability has no commit of its own to resolve it. Instead, the fix for [SS-2026-001](https://www.silverstripe.org/download/security-releases/ss-2026-001) also fixes it.

##### Reported by
Jack Wallace from Bastion Security

## References

- WEB: <https://github.com/silverstripe/silverstripe-userforms/security/advisories/GHSA-8f3c-h6mw-83ch>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/pull/1462>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/pull/1466>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/commit/ab4eb7d1a13bf654ffe24f0218e6c645fa443a9e>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/commit/d96ed13ca087c6048390485fe02b9a9505294c78>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/silverstripe/userforms/CVE-2026-88991.yaml>
- PACKAGE: <https://github.com/silverstripe/silverstripe-userforms>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/blob/7fc4015000be4d45714b0f843400b8dfbacc76fb/code/Control/UserDefinedFormController.php>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/releases/tag/6.4.10>
- WEB: <https://github.com/silverstripe/silverstripe-userforms/releases/tag/7.1.4>
- WEB: <https://www.silverstripe.org/download/security-releases/cve-2026-88991>
- WEB: <https://www.silverstripe.org/download/security-releases/ss-2026-001>
