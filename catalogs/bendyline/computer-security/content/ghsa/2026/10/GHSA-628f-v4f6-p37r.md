---
id: "ghsa-628f-v4f6-p37r"
title: "GHSA-628f-v4f6-p37r: Contao: Cross-site scripting in the comments bundle"
aliases:
  - "GHSA-628f-v4f6-p37r"
  - "CVE-2026-107845"
order: 79738990
ghsa:
  id: "GHSA-628f-v4f6-p37r"
  severity: "CRITICAL"
  published: "2026-10-09T20:53:50Z"
  modified: "2026-10-09T20:53:51Z"
  ecosystems:
    - "Packagist"
  packages:
    - "contao/comments-bundle"
  cwes:
    - "CWE-116"
    - "CWE-79"
---

# GHSA-628f-v4f6-p37r: Contao: Cross-site scripting in the comments bundle

| Field | Value |
| --- | --- |
| Advisory | GHSA-628f-v4f6-p37r |
| Aliases | CVE-2026-107845 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-09T20:53:50Z |
| Modified | 2026-10-09T20:53:51Z |
| Reviewed by GitHub | 2026-10-09T20:53:50Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | contao/comments-bundle | introduced 4.0.0, fixed 5.3.50 |  |
| Packagist | contao/comments-bundle | introduced 5.4.0-RC1, fixed 5.7.12 |  |

## Details

An unauthenticated front end visitor can post a comment containing a XSS injection. The victim is any back end user who opens the Comments module, and moderation makes exposure certain rather than preventing it. No `Content-Security-Policy` header is sent on the Contao back end, so nothing mitigates the inline handler.

##### Impact

Anyone on the internet can inject script that executes in the Contao back end origin, under the session of whichever user opens the Comments module, with no click and no hover. From there the payload acts as that user through the back end: reading any module they can reach, creating a new administrator, or editing a template, which on Contao is a documented path from back end write access to code execution. Moderation does not help and in fact guarantees exposure, since unpublished comments are still inserted and a moderator has to open the list to act on them.

## References

- WEB: <https://github.com/contao/contao/security/advisories/GHSA-628f-v4f6-p37r>
- WEB: <https://github.com/contao/contao/commit/22505d5f79bc1a7f52e2cba5fddf6007e1f0408a>
- PACKAGE: <https://github.com/contao/contao>
- WEB: <https://github.com/contao/contao/releases/tag/5.3.50>
- WEB: <https://github.com/contao/contao/releases/tag/5.7.12>
