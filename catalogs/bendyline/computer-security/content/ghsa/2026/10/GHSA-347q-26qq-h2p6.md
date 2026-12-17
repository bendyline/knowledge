---
id: "ghsa-347q-26qq-h2p6"
title: "GHSA-347q-26qq-h2p6: Ghost: Stored XSS via Bookmark Card Images"
aliases:
  - "GHSA-347q-26qq-h2p6"
  - "CVE-2026-105651"
order: 79738992
ghsa:
  id: "GHSA-347q-26qq-h2p6"
  severity: "HIGH"
  published: "2026-10-07T20:27:41Z"
  modified: "2026-10-07T20:27:41Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-434"
    - "CWE-79"
---

# GHSA-347q-26qq-h2p6: Ghost: Stored XSS via Bookmark Card Images

| Field | Value |
| --- | --- |
| Advisory | GHSA-347q-26qq-h2p6 |
| Aliases | CVE-2026-105651 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:27:41Z |
| Modified | 2026-10-07T20:27:41Z |
| Reviewed by GitHub | 2026-10-07T20:27:41Z |
| Published by NVD | 2026-10-05T20:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 5.94.0, fixed 6.64.0 |  |

## Details

##### Impact

When creating a bookmark card, Ghost could store non-image files fetched from an external website as bookmark icons or thumbnails. This allowed any staff user, including Contributors, to host arbitrary HTML on the site's domain, possibly resulting in compromise of other staff users' admin sessions.

##### Vulnerable versions

This vulnerability is present in Ghost from v5.94.0 up to v6.64.0.

##### Patches

v6.64.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [Thai Son Dinh](https://github.com/sondt99) of VinSOC Labs and [白墨](https://github.com/5255fgh) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-347q-26qq-h2p6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105651>
- WEB: <https://github.com/TryGhost/Ghost/issues/30761>
- WEB: <https://github.com/TryGhost/Ghost/pull/30761>
- WEB: <https://github.com/TryGhost/Ghost/commit/b41fe3f2c399cef058e6b487782a0b2263e86c03>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.64.0>
