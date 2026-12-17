---
id: "ghsa-xvgh-hmx8-9xxf"
title: "GHSA-xvgh-hmx8-9xxf: Backstage: Improper task state validation in Scaffolder backend"
aliases:
  - "GHSA-xvgh-hmx8-9xxf"
  - "CVE-2026-106500"
order: 79738992
ghsa:
  id: "GHSA-xvgh-hmx8-9xxf"
  severity: "HIGH"
  published: "2026-10-07T17:59:02Z"
  modified: "2026-10-07T17:59:02Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend"
  cwes:
    - "CWE-362"
    - "CWE-59"
---

# GHSA-xvgh-hmx8-9xxf: Backstage: Improper task state validation in Scaffolder backend

| Field | Value |
| --- | --- |
| Advisory | GHSA-xvgh-hmx8-9xxf |
| Aliases | CVE-2026-106500 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-362](https://cwe.mitre.org/data/definitions/362.html), [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-10-07T17:59:02Z |
| Modified | 2026-10-07T17:59:02Z |
| Reviewed by GitHub | 2026-10-07T17:59:02Z |
| Published by NVD | 2026-10-06T22:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-scaffolder-backend | introduced 0, fixed 4.1.0 |  |

## Details

##### Impact

An authenticated user with permission to create and access Scaffolder tasks may, under specific timing and deployment conditions, affect files accessible to the Backstage backend. If backend application files are writable, the confidentiality, integrity, and availability of the backend may be compromised.

##### Patches

Patched in `@backstage/plugin-scaffolder-backend` version `4.1.0`

##### Workarounds

- Restrict Scaffolder task creation and task-read permissions to trusted users through the permission policy.
- Limit who can register or modify templates and which Scaffolder actions may execute.
- Run backend application files read-only outside a dedicated, least-privilege Scaffolder working directory.

##### References

- [Authorizing Scaffolder tasks, parameters, steps, and actions](https://backstage.io/docs/features/software-templates/authorizing-scaffolder-template-details/)

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-xvgh-hmx8-9xxf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106500>
- WEB: <https://github.com/backstage/backstage/commit/0d24f1b8701f3dde6cd597f81997c1ea873a43ae>
- WEB: <https://github.com/backstage/backstage/commit/56be299dd3ef6706e13e76ea2f8a9b0dd0b6413d>
- WEB: <https://github.com/backstage/backstage/commit/9e86c95a1a3ddfd54db03731cd8678aa63495175>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.49.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
