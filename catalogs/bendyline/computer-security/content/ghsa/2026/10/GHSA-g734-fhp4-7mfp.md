---
id: "ghsa-g734-fhp4-7mfp"
title: "GHSA-g734-fhp4-7mfp: Backstage: Improper input validation in Sentry scaffolder actions"
aliases:
  - "GHSA-g734-fhp4-7mfp"
  - "CVE-2026-106459"
order: 79738992
ghsa:
  id: "GHSA-g734-fhp4-7mfp"
  severity: "HIGH"
  published: "2026-10-07T20:25:01Z"
  modified: "2026-10-07T20:25:01Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend-module-sentry"
  cwes:
    - "CWE-200"
    - "CWE-918"
---

# GHSA-g734-fhp4-7mfp: Backstage: Improper input validation in Sentry scaffolder actions

| Field | Value |
| --- | --- |
| Advisory | GHSA-g734-fhp4-7mfp |
| Aliases | CVE-2026-106459 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-10-07T20:25:01Z |
| Modified | 2026-10-07T20:25:01Z |
| Reviewed by GitHub | 2026-10-07T20:25:01Z |
| Published by NVD | 2026-10-06T21:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-scaffolder-backend-module-sentry | introduced 0.3.0, fixed 0.3.8 |  |

## Details

##### Impact

An authenticated internal user who can execute the affected actions may cause the backend to contact unintended destinations and disclose Sentry integration credentials. Subsequent impact depends on network reachability and the privileges granted to the configured token.

##### Patches

Upgrade `@backstage/plugin-scaffolder-backend-module-sentry` to version `0.3.8` or later. The fixed package is available in [Backstage v1.54.8](https://github.com/backstage/backstage/releases/tag/v1.54.8) and [Backstage v1.55.0](https://github.com/backstage/backstage/releases/tag/v1.55.0).

The update removes custom action-level `apiBaseUrl` values. Move any such value to `scaffolder.sentry.apiBaseUrl` before upgrading.

##### Workarounds

- Disable the affected actions until the patched package is deployed.
- Restrict `scaffolder.action.execute` permission for the affected Sentry actions to trusted users and templates.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-g734-fhp4-7mfp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106459>
- WEB: <https://github.com/backstage/backstage/commit/b0170fad7962fb8c3d71366b5265cf283c7bbcf7>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.8>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.55.0>
