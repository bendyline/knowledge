---
id: "ghsa-g4c3-4g96-6g4m"
title: "GHSA-g4c3-4g96-6g4m: Chamilo LMS CStudio upload flow allows unauthenticated remote code execution"
aliases:
  - "GHSA-g4c3-4g96-6g4m"
  - "CVE-2026-45140"
order: 79739082
ghsa:
  id: "GHSA-g4c3-4g96-6g4m"
  severity: "CRITICAL"
  published: "2026-09-17T20:23:39Z"
  modified: "2026-09-17T20:23:39Z"
  ecosystems:
    - "Packagist"
  packages:
    - "chamilo/chamilo-lms"
  cwes:
    - "CWE-219"
    - "CWE-22"
    - "CWE-434"
    - "CWE-94"
---

# GHSA-g4c3-4g96-6g4m: Chamilo LMS CStudio upload flow allows unauthenticated remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-g4c3-4g96-6g4m |
| Aliases | CVE-2026-45140 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-219](https://cwe.mitre.org/data/definitions/219.html), [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-434](https://cwe.mitre.org/data/definitions/434.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-09-17T20:23:39Z |
| Modified | 2026-09-17T20:23:39Z |
| Reviewed by GitHub | 2026-09-17T20:23:39Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | chamilo/chamilo-lms | introduced 0, fixed 2.0.1 | \<= 2.0.0 |

## Details

##### Impact
Ability to run arbitrary code on the server without authentication.

## References

- WEB: <https://github.com/chamilo/chamilo-lms/security/advisories/GHSA-g4c3-4g96-6g4m>
- WEB: <https://github.com/chamilo/chamilo-lms/commit/4bdba1b9a8820bd70c0809317775d7f6eaa79844>
- PACKAGE: <https://github.com/chamilo/chamilo-lms>
- WEB: <https://github.com/chamilo/chamilo-lms/releases/tag/v2.0.1>
