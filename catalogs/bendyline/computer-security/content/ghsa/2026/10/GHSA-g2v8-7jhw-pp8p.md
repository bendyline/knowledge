---
id: "ghsa-g2v8-7jhw-pp8p"
title: "GHSA-g2v8-7jhw-pp8p: Backstage: Sensitive information exposure in Scaffolder"
aliases:
  - "GHSA-g2v8-7jhw-pp8p"
  - "CVE-2026-106501"
order: 79738992
ghsa:
  id: "GHSA-g2v8-7jhw-pp8p"
  severity: "CRITICAL"
  published: "2026-10-07T17:59:19Z"
  modified: "2026-10-07T17:59:19Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend"
  cwes:
    - "CWE-200"
    - "CWE-201"
---

# GHSA-g2v8-7jhw-pp8p: Backstage: Sensitive information exposure in Scaffolder

| Field | Value |
| --- | --- |
| Advisory | GHSA-g2v8-7jhw-pp8p |
| Aliases | CVE-2026-106501 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-201](https://cwe.mitre.org/data/definitions/201.html) |
| Published | 2026-10-07T17:59:19Z |
| Modified | 2026-10-07T17:59:19Z |
| Reviewed by GitHub | 2026-10-07T17:59:19Z |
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

An authenticated Backstage user who can read another user's Scaffolder task may receive internal execution data. In deployments where that data contains credentials for an external service, this may permit disclosure and unauthorized changes in that external service.

##### Patches

Patched in `@backstage/plugin-scaffolder-backend` version `4.1.0`

##### Workarounds

- Configure `scaffolder.task.read` with the `isTaskOwner` condition so users can only read tasks they created.
- Restrict affected integrations and workflows to trusted operators until an upgrade is available.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-g2v8-7jhw-pp8p>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106501>
- WEB: <https://github.com/backstage/backstage/commit/66d2219edf0abe33ab7d0c1ced5d069d1e065be5>
- WEB: <https://github.com/backstage/backstage/commit/c19838870476a8e29144c84b1a5ac0654ec20fb5>
- WEB: <https://github.com/backstage/backstage/commit/e262d649981ff99bb01ca7077807ae3e25e85560>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.49.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
