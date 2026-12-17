---
id: "ghsa-qmw3-745m-w99g"
title: "GHSA-qmw3-745m-w99g: Backstage: Improper validation of TechDocs MkDocs configuration"
aliases:
  - "GHSA-qmw3-745m-w99g"
  - "CVE-2026-106558"
order: 79738992
ghsa:
  id: "GHSA-qmw3-745m-w99g"
  severity: "HIGH"
  published: "2026-10-07T18:03:12Z"
  modified: "2026-10-07T18:03:12Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-502"
---

# GHSA-qmw3-745m-w99g: Backstage: Improper validation of TechDocs MkDocs configuration

| Field | Value |
| --- | --- |
| Advisory | GHSA-qmw3-745m-w99g |
| Aliases | CVE-2026-106558 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-10-07T18:03:12Z |
| Modified | 2026-10-07T18:03:12Z |
| Reviewed by GitHub | 2026-10-07T18:03:12Z |
| Published by NVD | 2026-10-07T15:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0, fixed 1.15.4 |  |

## Details

##### Impact

An attacker who can provide configuration to a TechDocs build may execute code in the generator runtime. Impact is greatest when documentation generation runs with backend credentials or host access.

##### Patches

Patched in `@backstage/plugin-techdocs-node` version `1.15.4`.

##### Workarounds

Use external TechDocs generation in an isolated environment without sensitive credentials or host access. Restrict and review changes to documentation configuration before generation.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-qmw3-745m-w99g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106558>
- WEB: <https://github.com/backstage/backstage/commit/32723a0fe4e12ed80535fc65d5331765c55aa91b>
- WEB: <https://github.com/backstage/backstage/commit/944edb51c8524d3664b18f2d57ba101b1c93b709>
- WEB: <https://github.com/backstage/backstage/commit/f18e9abcc6051491862b15e4fc60e69f8d52310c>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.7>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.9>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.55.2>
