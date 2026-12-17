---
id: "ghsa-8w7q-29mw-gf5c"
title: "GHSA-8w7q-29mw-gf5c: Backstage: Improper validation of MkDocs theme configuration in TechDocs"
aliases:
  - "GHSA-8w7q-29mw-gf5c"
  - "CVE-2026-106509"
order: 79738992
ghsa:
  id: "GHSA-8w7q-29mw-gf5c"
  severity: "HIGH"
  published: "2026-10-07T16:23:30Z"
  modified: "2026-10-07T16:23:30Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-1336"
    - "CWE-94"
---

# GHSA-8w7q-29mw-gf5c: Backstage: Improper validation of MkDocs theme configuration in TechDocs

| Field | Value |
| --- | --- |
| Advisory | GHSA-8w7q-29mw-gf5c |
| Aliases | CVE-2026-106509 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:L/A:L` |
| Weaknesses | [CWE-1336](https://cwe.mitre.org/data/definitions/1336.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T16:23:30Z |
| Modified | 2026-10-07T16:23:30Z |
| Reviewed by GitHub | 2026-10-07T16:23:30Z |
| Published by NVD | 2026-10-06T22:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0, fixed 1.15.4 |  |

## Details

##### Impact

When TechDocs is configured to build documentation locally or in a container, a user with write access to a registered repository can include configuration values in `mkdocs.yml` that cause arbitrary code execution during the documentation build process.

##### Patches

Patched in `@backstage/plugin-techdocs-node` version `1.15.4`

##### Workarounds

- Configure TechDocs with `techdocs.generator.runIn: 'docker'` instead of `'local'` to provide container isolation, though this does not fully mitigate the risk.
- Restrict write access to repositories registered in the Backstage catalog to trusted users.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-8w7q-29mw-gf5c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106509>
- WEB: <https://github.com/backstage/backstage/commit/02cd7cdbb18b687446277b5602adaee7f1d53cbb>
- WEB: <https://github.com/backstage/backstage/commit/a900a9953c8f7ad3ba1906d1d257725a9996cc9d>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
