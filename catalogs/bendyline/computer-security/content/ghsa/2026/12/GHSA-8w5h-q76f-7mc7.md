---
id: "ghsa-8w5h-q76f-7mc7"
title: "GHSA-8w5h-q76f-7mc7: GeoServer Raw Data Can Still Be Directly Downloaded After Raw Data Download Is Disabled"
aliases:
  - "GHSA-8w5h-q76f-7mc7"
  - "CVE-2026-120702"
order: 79738790
ghsa:
  id: "GHSA-8w5h-q76f-7mc7"
  severity: "HIGH"
  published: "2026-12-09T22:47:38Z"
  modified: "2026-12-09T22:47:40Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.csw:gs-csw-core"
  cwes:
    - "CWE-200"
    - "CWE-863"
---

# GHSA-8w5h-q76f-7mc7: GeoServer Raw Data Can Still Be Directly Downloaded After Raw Data Download Is Disabled

| Field | Value |
| --- | --- |
| Advisory | GHSA-8w5h-q76f-7mc7 |
| Aliases | CVE-2026-120702 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-09T22:47:38Z |
| Modified | 2026-12-09T22:47:40Z |
| Reviewed by GitHub | 2026-12-09T22:47:38Z |
| Published by NVD | 2026-12-08T21:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.csw:gs-csw-core` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.csw:gs-csw-core` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.csw:gs-csw-core` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

##### Description

The CSW extension DirectDownload operation can be disabled globally or per layer. When disabled, the
download link was removed from CSW records, but a DirectDownload request for the layer still worked.

##### Impact

A user able to access a file based raster layer can download its original raster files even when the
administrator has disabled DirectDownload for that layer. Layer access security is still enforced.

Only affects installations with the CSW extension installed.

##### Mitigation

Use **Service security** to restrict the DirectDownload operation to administrators:

```
csw.DirectDownload=ADMIN
```

Alternatively remove the CSW extension.

##### Resolution

Patched for:

* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-8w5h-q76f-7mc7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120702>
- WEB: <https://github.com/geoserver/geoserver/commit/00bdfbdd5f5a4eee76f7405e4c708e796a28f42c>
- WEB: <https://github.com/geoserver/geoserver/commit/2e676b6c3b2bb14ad8a64bd556ab6ce17f9cdd87>
- WEB: <https://github.com/geoserver/geoserver/commit/367d25f836370c38bd99bb5ad79ee36f3031af42>
- WEB: <https://github.com/geoserver/geoserver/commit/ea31dbe29d915a514a085ef1c9479db618bf5a1b>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12238>
