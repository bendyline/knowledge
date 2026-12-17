---
id: "ghsa-jj74-hc2q-xrvm"
title: "GHSA-jj74-hc2q-xrvm: Ghost: Remote Code Execution via Theme Translation Files"
aliases:
  - "GHSA-jj74-hc2q-xrvm"
  - "CVE-2026-105677"
order: 79738992
ghsa:
  id: "GHSA-jj74-hc2q-xrvm"
  severity: "HIGH"
  published: "2026-10-07T20:26:08Z"
  modified: "2026-10-07T20:26:09Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-22"
    - "CWE-829"
    - "CWE-94"
---

# GHSA-jj74-hc2q-xrvm: Ghost: Remote Code Execution via Theme Translation Files

| Field | Value |
| --- | --- |
| Advisory | GHSA-jj74-hc2q-xrvm |
| Aliases | CVE-2026-105677 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T20:26:08Z |
| Modified | 2026-10-07T20:26:09Z |
| Reviewed by GitHub | 2026-10-07T20:26:08Z |
| Published by NVD | 2026-10-05T20:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 6.10.3, fixed 6.64.0 |  |

## Details

##### Impact

A vulnerability in how Ghost loads theme translation files allowed an authenticated Administrator to execute arbitrary code on the server via a crafted theme.

##### Vulnerable versions

This vulnerability is present in Ghost from v6.10.3 up to v6.64.0.

##### Patches

v6.64.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost).

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update).

##### References

Ghost thanks [Miguel Segovia Gil](https://github.com/msegoviag) of KPMG, [Alemmi](https://github.com/Alemmi), and [Tomer-PL](https://github.com/Tomer-PL) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-jj74-hc2q-xrvm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105677>
- WEB: <https://github.com/TryGhost/Ghost/issues/30635>
- WEB: <https://github.com/TryGhost/Ghost/commit/d2f498694be549074dd5817fd0e8a1371b65df02>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.64.0>
