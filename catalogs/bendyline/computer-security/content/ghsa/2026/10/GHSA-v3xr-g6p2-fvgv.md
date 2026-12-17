---
id: "ghsa-v3xr-g6p2-fvgv"
title: "GHSA-v3xr-g6p2-fvgv: Ghost: Stored XSS via oEmbed Photo Responses"
aliases:
  - "GHSA-v3xr-g6p2-fvgv"
  - "CVE-2026-105650"
order: 79738992
ghsa:
  id: "GHSA-v3xr-g6p2-fvgv"
  severity: "HIGH"
  published: "2026-10-07T20:27:46Z"
  modified: "2026-10-07T20:27:47Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-184"
    - "CWE-79"
---

# GHSA-v3xr-g6p2-fvgv: Ghost: Stored XSS via oEmbed Photo Responses

| Field | Value |
| --- | --- |
| Advisory | GHSA-v3xr-g6p2-fvgv |
| Aliases | CVE-2026-105650 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-184](https://cwe.mitre.org/data/definitions/184.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:27:46Z |
| Modified | 2026-10-07T20:27:47Z |
| Reviewed by GitHub | 2026-10-07T20:27:46Z |
| Published by NVD | 2026-10-05T20:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 2.5.0, fixed 6.64.0 |  |

## Details

##### Impact

Embedding a URL from an attacker-controlled website could result in untrusted scripts being stored in post content. These scripts could run in the Ghost editor, on the published site, and in newsletter emails, possibly resulting in compromise of a staff user's admin session.

##### Vulnerable versions

This vulnerability is present in Ghost from v2.1.0 up to v6.64.0.

##### Patches

v6.64.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [SecBuddyF](https://github.com/SecBuddyF) of [Tencent KeenLab](https://github.com/KeenSecurityLab) and [Nhat Anh Vu](https://github.com/nhattanhh) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-v3xr-g6p2-fvgv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105650>
- WEB: <https://github.com/TryGhost/Ghost/pull/30763>
- WEB: <https://github.com/TryGhost/Ghost/commit/d23d552e257e2696c60293bc5cd7898a49d6bd1f>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.64.0>
