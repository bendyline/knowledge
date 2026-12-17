---
id: "ghsa-8575-cr6v-7jh4"
title: "GHSA-8575-cr6v-7jh4: Ghost: Stored XSS via SVG Uploads Bypassing Sanitization"
aliases:
  - "GHSA-8575-cr6v-7jh4"
  - "CVE-2026-105649"
order: 79738992
ghsa:
  id: "GHSA-8575-cr6v-7jh4"
  severity: "HIGH"
  published: "2026-10-07T20:35:22Z"
  modified: "2026-10-07T20:35:22Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-434"
    - "CWE-79"
---

# GHSA-8575-cr6v-7jh4: Ghost: Stored XSS via SVG Uploads Bypassing Sanitization

| Field | Value |
| --- | --- |
| Advisory | GHSA-8575-cr6v-7jh4 |
| Aliases | CVE-2026-105649 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:35:22Z |
| Modified | 2026-10-07T20:35:22Z |
| Reviewed by GitHub | 2026-10-07T20:35:22Z |
| Published by NVD | 2026-10-05T20:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 4.22.0, fixed 6.65.0 |  |

## Details

##### Impact

SVG media thumbnails, and SVG images uploaded with a non-SVG file extension, were stored without sanitization. This allowed any staff user, including Contributors, to host scripts on the site's domain, possibly resulting in compromise of other staff users' admin sessions.

##### Vulnerable versions

This vulnerability is present in Ghost from v4.22.0 up to v6.64.0.

##### Patches

v6.65.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [Ibrahim AlJaafreh](https://cystack.ps) of Cystack Red Team, [Anand Prajapati](https://www.linkedin.com/in/anand-prajapati-7a265a369/), [白墨](https://github.com/5255fgh), and [Nhat Anh Vu](https://github.com/nhattanhh) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-8575-cr6v-7jh4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105649>
- WEB: <https://github.com/TryGhost/Ghost/issues/30919>
- WEB: <https://github.com/TryGhost/Ghost/commit/80686226d23df56749f6b7ebb484850a8eba8072>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.65.0>
