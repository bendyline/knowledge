---
id: "ghsa-p75x-jh7p-ppcx"
title: "GHSA-p75x-jh7p-ppcx: Backstage: Bypass of MkDocs configuration sanitizer in TechDocs backend"
aliases:
  - "GHSA-p75x-jh7p-ppcx"
  - "CVE-2026-106505"
order: 79738992
ghsa:
  id: "GHSA-p75x-jh7p-ppcx"
  severity: "HIGH"
  published: "2026-10-07T16:23:52Z"
  modified: "2026-10-07T16:23:52Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-426"
    - "CWE-436"
---

# GHSA-p75x-jh7p-ppcx: Backstage: Bypass of MkDocs configuration sanitizer in TechDocs backend

| Field | Value |
| --- | --- |
| Advisory | GHSA-p75x-jh7p-ppcx |
| Aliases | CVE-2026-106505 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:L/A:L` |
| Weaknesses | [CWE-426](https://cwe.mitre.org/data/definitions/426.html), [CWE-436](https://cwe.mitre.org/data/definitions/436.html) |
| Published | 2026-10-07T16:23:52Z |
| Modified | 2026-10-07T16:23:52Z |
| Reviewed by GitHub | 2026-10-07T16:23:52Z |
| Published by NVD | 2026-10-06T22:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0, fixed 1.15.4 |  |

## Details

##### Impact

Users with the ability to commit changes to a repository that uses TechDocs can circumvent the MkDocs configuration file sanitizer introduced in response to CVE-2026-25153 and execute arbitrary code on the TechDocs backend host during documentation generation.

##### Patches

Patched in`@backstage/plugin-techdocs-node` version `1.15.4`

##### Workarounds

If you cannot upgrade immediately:

- Use Docker mode with restricted access: Configure TechDocs with `runIn: docker` instead of `runIn: local`. This provides container isolation, though it does not fully mitigate the risk.
- Limit repository write access to trusted parties, since exploitation requires the ability to commit files to a repository with TechDocs enabled.
- Review incoming changes to MkDocs configuration files as part of your code review process.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-p75x-jh7p-ppcx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106505>
- WEB: <https://github.com/backstage/backstage/commit/a7d995f11a5d27f0efbdbe8bb6c21b06988c79c9>
- WEB: <https://github.com/backstage/backstage/commit/ef92d3d2b76046205c580e7152956514c15640db>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
