---
id: "ghsa-cjgj-2fwf-4c2w"
title: "GHSA-cjgj-2fwf-4c2w: Perses's project query parameter authorization bypass exposes cross-project resources"
aliases:
  - "GHSA-cjgj-2fwf-4c2w"
  - "CVE-2026-63458"
order: 79739081
ghsa:
  id: "GHSA-cjgj-2fwf-4c2w"
  severity: "HIGH"
  published: "2026-09-18T17:39:31Z"
  modified: "2026-09-18T17:40:32Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/perses/perses"
  cwes:
    - "CWE-639"
---

# GHSA-cjgj-2fwf-4c2w: Perses's project query parameter authorization bypass exposes cross-project resources

| Field | Value |
| --- | --- |
| Advisory | GHSA-cjgj-2fwf-4c2w |
| Aliases | CVE-2026-63458 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-09-18T17:39:31Z |
| Modified | 2026-09-18T17:40:32Z |
| Reviewed by GitHub | 2026-09-18T17:39:31Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/perses/perses | introduced 0, fixed 0.54.0-beta.3 |  |

## Details

##### Impact
_What kind of vulnerability is it?_

An authenticated user who is only a viewer on project team-a requests GET /api/v1/projects/team-a/dashboards?project=finance-secret (or simply GET /api/v1/datasources?project=finance-secret) and receives the full list of the finance-secret project's dashboards and datasource specifications, despite having no role on that project. This defeats Perses' project-level tenant isolation for all project-scoped read resources.

_Who is impacted?_

Any authenticated user reads every project's dashboards, datasources, variables across tenants.

##### Patches
_Has the problem been patched? What versions should users upgrade to?_

##### Workarounds
None

## References

- WEB: <https://github.com/perses/perses/security/advisories/GHSA-cjgj-2fwf-4c2w>
- WEB: <https://github.com/perses/perses/commit/8015fb340bdc625953e73a7a688be5b939159540>
- PACKAGE: <https://github.com/perses/perses>
- WEB: <https://github.com/perses/perses/releases/tag/v0.54.0-beta.3>
