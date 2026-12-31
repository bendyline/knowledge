---
id: "ghsa-788w-68h3-cvxp"
title: "GHSA-788w-68h3-cvxp: Ghost: Remote Code Execution via Bookmark Card Images"
aliases:
  - "GHSA-788w-68h3-cvxp"
  - "CVE-2026-105642"
order: 79738992
ghsa:
  id: "GHSA-788w-68h3-cvxp"
  severity: "HIGH"
  published: "2026-10-07T20:43:08Z"
  modified: "2026-12-28T21:09:50Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-1395"
    - "CWE-94"
---

# GHSA-788w-68h3-cvxp: Ghost: Remote Code Execution via Bookmark Card Images

| Field | Value |
| --- | --- |
| Advisory | GHSA-788w-68h3-cvxp |
| Aliases | CVE-2026-105642 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T20:43:08Z |
| Modified | 2026-12-28T21:09:50Z |
| Reviewed by GitHub | 2026-10-07T20:43:08Z |
| Published by NVD | 2026-10-05T19:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 6.56.0, fixed 6.67.0 | \<= 6.65.0 |

## Details

##### Impact

An image processing library bundled with Ghost contained a vulnerability in its SVG handling. Any staff user, including Contributors, could create a bookmark card for an attacker-controlled website, resulting in arbitrary commands being run on the Ghost server.

##### Vulnerable versions

This vulnerability is present in Ghost from v6.56.0 up to v6.65.0.

##### Patches

v6.67.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

We thank [Rafael B.](https://github.com/rafabd1) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-788w-68h3-cvxp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105642>
- WEB: <https://github.com/TryGhost/Ghost/commit/1be06f4e95a5eb159d14abda7660e689af13cff1>
- PACKAGE: <https://github.com/TryGhost/Ghost>
