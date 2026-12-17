---
id: "ghsa-hmp2-4m7g-22cv"
title: "GHSA-hmp2-4m7g-22cv: Backstage: Scaffolder action input authorization bypass"
aliases:
  - "GHSA-hmp2-4m7g-22cv"
  - "CVE-2026-106503"
order: 79738992
ghsa:
  id: "GHSA-hmp2-4m7g-22cv"
  severity: "HIGH"
  published: "2026-10-07T17:59:08Z"
  modified: "2026-10-07T17:59:08Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend"
  cwes:
    - "CWE-178"
    - "CWE-284"
---

# GHSA-hmp2-4m7g-22cv: Backstage: Scaffolder action input authorization bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-hmp2-4m7g-22cv |
| Aliases | CVE-2026-106503 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-178](https://cwe.mitre.org/data/definitions/178.html), [CWE-284](https://cwe.mitre.org/data/definitions/284.html) |
| Published | 2026-10-07T17:59:08Z |
| Modified | 2026-10-07T17:59:08Z |
| Reviewed by GitHub | 2026-10-07T17:59:08Z |
| Published by NVD | 2026-10-06T22:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-scaffolder-backend | introduced 0, fixed 3.3.1 |  |
| npm | @backstage/plugin-scaffolder-backend | introduced 3.4.0, fixed 3.4.1 |  |
| npm | @backstage/plugin-scaffolder-backend | introduced 4.0.0, fixed 4.0.3 |  |
| npm | @backstage/plugin-scaffolder-backend | introduced 4.0.4, fixed 4.1.0 |  |

## Details

##### Impact

An authenticated user with access to affected Scaffolder templates could bypass configured action restrictions. Depending on integration credentials, this could grant unauthorized access to repositories and related source-control resources.

##### Patches

Patched in `@backstage/plugin-scaffolder-backend` version `4.1.0`

##### Workarounds

- Restrict affected Scaffolder actions to trusted users and configure source-control integrations with least-privilege credentials.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-hmp2-4m7g-22cv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106503>
- WEB: <https://github.com/backstage/backstage/commit/11c1384c0649b8ab26391c6a4e4f34b80ab0d188>
- WEB: <https://github.com/backstage/backstage/commit/a91ed72d540e80b62a73b39bb1563ff5018d52d1>
- WEB: <https://github.com/backstage/backstage/commit/e307e4f487103d815e484291b3fda778ab9983bf>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.49.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
