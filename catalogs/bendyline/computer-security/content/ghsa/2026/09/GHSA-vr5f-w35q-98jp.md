---
id: "ghsa-vr5f-w35q-98jp"
title: "GHSA-vr5f-w35q-98jp: Perses's unvalidated project parameter enables filesystem path traversal"
aliases:
  - "GHSA-vr5f-w35q-98jp"
  - "CVE-2026-63445"
order: 79739081
ghsa:
  id: "GHSA-vr5f-w35q-98jp"
  severity: "HIGH"
  published: "2026-09-18T17:40:03Z"
  modified: "2026-09-18T17:40:03Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/perses/perses"
  cwes:
    - "CWE-22"
---

# GHSA-vr5f-w35q-98jp: Perses's unvalidated project parameter enables filesystem path traversal

| Field | Value |
| --- | --- |
| Advisory | GHSA-vr5f-w35q-98jp |
| Aliases | CVE-2026-63445 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-09-18T17:40:03Z |
| Modified | 2026-09-18T17:40:03Z |
| Reviewed by GitHub | 2026-09-18T17:40:03Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/perses/perses | introduced 0, fixed 0.54.0-rc.0 |  |

## Details

##### Impact
When Perses is using the file system database, on  the list endpoints, the project value is bound from the request into the resource `Query` struct and is never validated against directory-traversal characters (validation/Flatten only runs for Create/Update bodies, not list queries). 

The path is then used to retrieve files in the database directly.

Attacker can read arbitrary YAML/JSON files from the server host and can bypass the security constraints to get access to other resources contained in the file database.

For example `https://localhost:8080/api/v1/dashboards?project=../projects` returns the list of the project while it must not return anything.

##### Patches
_Has the problem been patched? What versions should users upgrade to?_

##### Workarounds
Avoid using the file system database in production. Use SQL database instead.

## References

- WEB: <https://github.com/perses/perses/security/advisories/GHSA-vr5f-w35q-98jp>
- WEB: <https://github.com/perses/perses/commit/75e5471040ccb5674ea8d25c2aa16c80ccb70b2a>
- PACKAGE: <https://github.com/perses/perses>
- WEB: <https://github.com/perses/perses/releases/tag/v0.54.0-rc.0>
