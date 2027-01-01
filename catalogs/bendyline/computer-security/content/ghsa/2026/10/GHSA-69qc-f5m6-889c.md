---
id: "ghsa-69qc-f5m6-889c"
title: "GHSA-69qc-f5m6-889c: Ghost: Stored XSS via Embed Card Previews"
aliases:
  - "GHSA-69qc-f5m6-889c"
  - "CVE-2026-105643"
order: 79738992
ghsa:
  id: "GHSA-69qc-f5m6-889c"
  severity: "HIGH"
  published: "2026-10-07T20:43:05Z"
  modified: "2026-12-28T21:14:42Z"
  ecosystems:
    - "npm"
  packages:
    - "ghost"
  cwes:
    - "CWE-653"
    - "CWE-79"
---

# GHSA-69qc-f5m6-889c: Ghost: Stored XSS via Embed Card Previews

| Field | Value |
| --- | --- |
| Advisory | GHSA-69qc-f5m6-889c |
| Aliases | CVE-2026-105643 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-653](https://cwe.mitre.org/data/definitions/653.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:43:05Z |
| Modified | 2026-12-28T21:14:42Z |
| Reviewed by GitHub | 2026-10-07T20:43:05Z |
| Published by NVD | 2026-10-05T19:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ghost | introduced 6.34.0, fixed 6.67.0 | \<= 6.65.0 |

## Details

##### Impact

Embed cards in the Ghost editor could be used to bypass the fix for GHSA-8vhf-xxpj-4qrg. Any staff user, including Contributors, could store scripts in post content that ran when another staff user opened the post in the editor, possibly resulting in compromise of that user's admin session.

Self-hosted sites should leave the new `security.embedPreviewUrl` config option at its default. 

##### Vulnerable versions

This vulnerability is present in Ghost from v6.34.0 up to v6.65.0.

##### Patches

v6.67.0 contains a fix for this issue.

##### How to update

For self-hosters using Docker, find [Docker's official Ghost image here](https://hub.docker.com/_/ghost). Updating a Docker-based Ghost instance [is documented here](https://docs.ghost.org/install/docker#updating-ghost). 

If your Ghost is a Ghost-CLI install see our documentation on [updating it to the latest version here](https://docs.ghost.org/update). 

##### References

Ghost thanks [DONG2209 (Dong Nguyen)](https://github.com/DONG2209) and Pedro Pinho for disclosing this vulnerability responsibly.

##### For more information

If you have any questions or comments about this advisory, email us at [security@ghost.org](mailto:security@ghost.org).

## References

- WEB: <https://github.com/TryGhost/Ghost/security/advisories/GHSA-69qc-f5m6-889c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105643>
- WEB: <https://github.com/TryGhost/Ghost/commit/98ab498ae31d18796bce5872fe6f1d6bf017a019>
- WEB: <https://github.com/TryGhost/Ghost/commit/b4dc42f797c680b6e00e6eda5250267ce10315d0>
- PACKAGE: <https://github.com/TryGhost/Ghost>
