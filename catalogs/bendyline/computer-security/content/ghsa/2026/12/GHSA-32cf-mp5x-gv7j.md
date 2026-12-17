---
id: "ghsa-32cf-mp5x-gv7j"
title: "GHSA-32cf-mp5x-gv7j: symbiote/silverstripe-advancedworkflow allows server-side code execution through Notify Users email templates"
aliases:
  - "GHSA-32cf-mp5x-gv7j"
  - "CVE-2026-88990"
order: 79738796
ghsa:
  id: "GHSA-32cf-mp5x-gv7j"
  severity: "HIGH"
  published: "2026-12-03T17:32:34Z"
  modified: "2026-12-03T17:32:34Z"
  ecosystems:
    - "Packagist"
  packages:
    - "symbiote/silverstripe-advancedworkflow"
  cwes:
    - "CWE-1336"
---

# GHSA-32cf-mp5x-gv7j: symbiote/silverstripe-advancedworkflow allows server-side code execution through Notify Users email templates

| Field | Value |
| --- | --- |
| Advisory | GHSA-32cf-mp5x-gv7j |
| Aliases | CVE-2026-88990 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1336](https://cwe.mitre.org/data/definitions/1336.html) |
| Published | 2026-12-03T17:32:34Z |
| Modified | 2026-12-03T17:32:34Z |
| Reviewed by GitHub | 2026-12-03T17:32:34Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | symbiote/silverstripe-advancedworkflow | introduced 0, fixed 6.4.6 |  |
| Packagist | symbiote/silverstripe-advancedworkflow | introduced 7.0.0-alpha1, fixed 7.2.4 |  |

## Details

##### Impact
The email template of an advanced workflow "Notify Users" action was rendered as a template when the action ran. A CMS user who can edit workflow definitions could use template code in this field to run code on the server.

##### Patches
This vulnerability has no commit of its own to resolve it. Instead, the fix for [SS-2026-002](https://www.silverstripe.org/download/security-releases/ss-2026-002) also fixes it.

##### Reported by
Jack Wallace from Bastion Security

## References

- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/security/advisories/GHSA-32cf-mp5x-gv7j>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/pull/639>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/pull/640>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/commit/5158e9f0f2acdbbcee9a6116bc9740009579b7e4>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/commit/de6f534a3f189fb77d2b2654719058da4aff7420>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symbiote/silverstripe-advancedworkflow/CVE-2026-88990.yaml>
- PACKAGE: <https://github.com/silverstripe/silverstripe-advancedworkflow>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/releases/tag/6.4.6>
- WEB: <https://github.com/silverstripe/silverstripe-advancedworkflow/releases/tag/7.2.4>
- WEB: <https://www.silverstripe.org/download/security-releases/cve-2026-88990>
- WEB: <https://www.silverstripe.org/download/security-releases/ss-2026-002>
