---
id: "ghsa-6x95-wq6m-qwpf"
title: "GHSA-6x95-wq6m-qwpf: pygeoapi: SQL Injection in OGRProvider via unescaped attribute filter values and item identifiers"
aliases:
  - "GHSA-6x95-wq6m-qwpf"
  - "CVE-2026-77576"
order: 79738791
ghsa:
  id: "GHSA-6x95-wq6m-qwpf"
  severity: "HIGH"
  published: "2026-12-08T18:34:59Z"
  modified: "2026-12-08T18:35:00Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pygeoapi"
  cwes:
    - "CWE-89"
    - "CWE-943"
---

# GHSA-6x95-wq6m-qwpf: pygeoapi: SQL Injection in OGRProvider via unescaped attribute filter values and item identifiers

| Field | Value |
| --- | --- |
| Advisory | GHSA-6x95-wq6m-qwpf |
| Aliases | CVE-2026-77576 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:L` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html), [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-12-08T18:34:59Z |
| Modified | 2026-12-08T18:35:00Z |
| Reviewed by GitHub | 2026-12-08T18:34:59Z |
| Published by NVD | 2026-12-08T17:17:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pygeoapi | introduced 0.23.0, fixed 0.23.5 |  |

## Details

##### Impact
pygeoapi.provider.ogr.OGRProvider constructs `OGRLayer.SetAttributeFilter()` expressions by directly interpolating unescaped user input from OGC API - Features query parameters and item identifiers.  For SQLite/GeoPackage and relational database data sources, this allows SQL injection into the underlying database engine.

##### Patches
The issue has been patched in master branch and made available as part of the 0.23.5 release.

The commit/fix can be found in b96765c9d49945bf3c265fe37dcae5dd343e2be7

##### Workarounds
Users can safeguard existing applications by disabling collection based resources in their pygeoapi config which use the OGR feature provider defined with SQLite/GeoPackage and relational database data sources, until 0.23.5 can be installed and deployed.

## References

- WEB: <https://github.com/geopython/pygeoapi/security/advisories/GHSA-6x95-wq6m-qwpf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77576>
- WEB: <https://github.com/geopython/pygeoapi/pull/2391>
- WEB: <https://github.com/geopython/pygeoapi/commit/4d465396efd5b9acb04396868d74f01d92335f3a>
- WEB: <https://github.com/geopython/pygeoapi/commit/b96765c9d49945bf3c265fe37dcae5dd343e2be7>
- PACKAGE: <https://github.com/geopython/pygeoapi>
- WEB: <https://github.com/geopython/pygeoapi/releases/tag/0.23.5>
