---
id: "ghsa-g8rx-f7m5-7794"
title: "GHSA-g8rx-f7m5-7794: Backstage has iImproper filesystem validation in Bitbucket pull-request scaffolder actions"
aliases:
  - "GHSA-g8rx-f7m5-7794"
  - "CVE-2026-106486"
order: 79738992
ghsa:
  id: "GHSA-g8rx-f7m5-7794"
  severity: "HIGH"
  published: "2026-10-07T18:01:26Z"
  modified: "2026-10-07T18:01:26Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend-module-bitbucket-cloud"
    - "@backstage/plugin-scaffolder-backend-module-bitbucket-server"
  cwes:
    - "CWE-22"
    - "CWE-59"
---

# GHSA-g8rx-f7m5-7794: Backstage has iImproper filesystem validation in Bitbucket pull-request scaffolder actions

| Field | Value |
| --- | --- |
| Advisory | GHSA-g8rx-f7m5-7794 |
| Aliases | CVE-2026-106486 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-10-07T18:01:26Z |
| Modified | 2026-10-07T18:01:26Z |
| Reviewed by GitHub | 2026-10-07T18:01:26Z |
| Published by NVD | 2026-10-06T21:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-scaffolder-backend-module-bitbucket-cloud | introduced 0, fixed 0.3.10 |  |
| npm | @backstage/plugin-scaffolder-backend-module-bitbucket-server | introduced 0, fixed 0.2.25 |  |

## Details

##### Impact

An authenticated user who can execute an eligible template and influence an allowed Bitbucket repository could affect filesystem paths outside the expected working area. Depending on the backend deployment, this could compromise backend confidentiality, integrity, or availability.

##### Patches

- `@backstage/plugin-scaffolder-backend-module-bitbucket-cloud` version `0.3.10`
- `@backstage/plugin-scaffolder-backend-module-bitbucket-server` version `0.2.25`

##### Workarounds

- Restrict execution of affected Scaffolder templates to trusted users.
- Avoid templates that accept user-controlled target repositories for these actions.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-g8rx-f7m5-7794>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106486>
- WEB: <https://github.com/backstage/backstage/commit/818528e112c36167d76187e9e63fb518399c4dd2>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
