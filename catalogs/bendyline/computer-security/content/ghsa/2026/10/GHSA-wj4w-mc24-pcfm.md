---
id: "ghsa-wj4w-mc24-pcfm"
title: "GHSA-wj4w-mc24-pcfm: Duplicate Advisory: Ghost: Authorization Bypass in Comment Like Feature"
aliases:
  - "GHSA-wj4w-mc24-pcfm"
order: 79738998
ghsa:
  id: "GHSA-wj4w-mc24-pcfm"
  severity: "HIGH"
  published: "2026-10-01T12:31:19Z"
  modified: "2026-10-27T14:44:14Z"
  withdrawn: "2026-10-27T14:44:14Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-639"
---

# GHSA-wj4w-mc24-pcfm: Duplicate Advisory: Ghost: Authorization Bypass in Comment Like Feature

> This advisory was withdrawn on 2026-10-27T14:44:14Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wj4w-mc24-pcfm |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-10-01T12:31:19Z |
| Modified | 2026-10-27T14:44:14Z |
| Withdrawn | 2026-10-27T14:44:14Z |
| Reviewed by GitHub | 2026-10-27T14:44:14Z |
| Published by NVD | 2026-10-01T11:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 5.9.0, fixed 6.44.1 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-qrh6-cwg3-343x. This link is maintained to preserve external references.

#### Original Description
Ghost, an open-source publishing platform, contains an input validation flaw in its comment like feature in versions from 5.9.0 before 6.44.1. An authenticated member can delete comment likes or dislikes belonging to other users that they are not authorized to delete, resulting in an authorization bypass and unauthorized modification of comment engagement data.

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-qrh6-cwg3-343x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103288>
- WEB: <https://www.vulncheck.com/advisories/ghost-5.9.0-before-6.44.1-authorization-bypass-via-comment-like>

## Additional data

- **aliases**: (none)
