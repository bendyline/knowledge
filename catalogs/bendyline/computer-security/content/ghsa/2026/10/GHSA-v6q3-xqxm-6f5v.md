---
id: "ghsa-v6q3-xqxm-6f5v"
title: "GHSA-v6q3-xqxm-6f5v: Ghost: Invite Token Disclosure in Ghost Admin API"
aliases:
  - "GHSA-v6q3-xqxm-6f5v"
  - "CVE-2026-105675"
order: 79738992
ghsa:
  id: "GHSA-v6q3-xqxm-6f5v"
  severity: "HIGH"
  published: "2026-10-07T20:26:19Z"
  modified: "2026-10-07T20:26:19Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-203"
    - "CWE-943"
---

# GHSA-v6q3-xqxm-6f5v: Ghost: Invite Token Disclosure in Ghost Admin API

| Field | Value |
| --- | --- |
| Advisory | GHSA-v6q3-xqxm-6f5v |
| Aliases | CVE-2026-105675 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-203](https://cwe.mitre.org/data/definitions/203.html), [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-10-07T20:26:19Z |
| Modified | 2026-10-07T20:26:19Z |
| Reviewed by GitHub | 2026-10-07T20:26:19Z |
| Published by NVD | 2026-10-05T20:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 4.39.0, fixed 6.64.0 |  |

## Details

##### Impact

Staff users with permission to view staff invites were able to discover the secret token of pending invites, including invites for roles with higher privileges than their own. This could allow a staff user to escalate their privileges by accepting a pending invite.

##### Vulnerable versions

This vulnerability is present in Ghost from v4.39.0 up to v6.64.0.

##### Patches

v6.64.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [CoryRoo](https://github.com/CoryRoo), Pedro Pinho, and [Nhat Anh Vu](https://github.com/nhattanhh) for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-v6q3-xqxm-6f5v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105675>
- WEB: <https://github.com/TryGhost/Ghost/pull/30760>
- WEB: <https://github.com/TryGhost/Ghost/commit/4fb587e4d49667f929b87f7d6a873ae5e9cc087f>
- PACKAGE: <https://github.com/TryGhost/Ghost>
- WEB: <https://github.com/TryGhost/Ghost/releases/tag/v6.64.0>
