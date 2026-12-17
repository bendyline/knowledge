---
id: "ghsa-gfjp-2p8f-94qv"
title: "GHSA-gfjp-2p8f-94qv: Ghost: Stored XSS via File Uploads on Local Storage"
aliases:
  - "GHSA-gfjp-2p8f-94qv"
  - "CVE-2026-105679"
order: 79738992
ghsa:
  id: "GHSA-gfjp-2p8f-94qv"
  severity: "HIGH"
  published: "2026-10-07T20:25:58Z"
  modified: "2026-10-07T20:25:58Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-434"
    - "CWE-79"
---

# GHSA-gfjp-2p8f-94qv: Ghost: Stored XSS via File Uploads on Local Storage

| Field | Value |
| --- | --- |
| Advisory | GHSA-gfjp-2p8f-94qv |
| Aliases | CVE-2026-105679 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:25:58Z |
| Modified | 2026-10-07T20:25:58Z |
| Reviewed by GitHub | 2026-10-07T20:25:58Z |
| Published by NVD | 2026-10-05T20:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 6.22.1, fixed 6.64.0 |  |

## Details

##### Impact

Ghost restricts the content type that uploaded files are served with, to prevent browsers from executing them. On sites using the default local storage adapter, this restriction was not applied, so files uploaded by any staff user were served with a content type derived from their file extension. This could be used to host scripts on the site's domain, possibly resulting in compromise of other staff users' admin sessions.

##### Vulnerable versions

This vulnerability is present in Ghost from v6.22.1 up to v6.64.0.

##### Patches

v6.64.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [evertrustai](https://github.com/evertrustai), [Thai Son Dinh](https://github.com/sondt99) of VinSOC Labs, [Enis Atılgan](https://github.com/Enis-Atilgan), [Doan Manh Duc](https://github.com/doanmanhducz), [Harshit Gupta (Mr HAX)](https://www.linkedin.com/in/iam-harshit-gupta/), [白墨](https://github.com/5255fgh), and Mukul of [Parameter](https://www.parameter.ai/) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-gfjp-2p8f-94qv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105679>
- WEB: <https://github.com/TryGhost/Ghost/pull/30762>
- WEB: <https://github.com/TryGhost/Ghost/commit/58669d5c8b898f8b69c1287c2779b29ecc7eb918>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.64.0>
