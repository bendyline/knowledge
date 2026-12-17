---
id: "ghsa-5v3x-f56f-2xm8"
title: "GHSA-5v3x-f56f-2xm8: GeoServer: Unauthenticated SSRF and Arbitrary File Read via WPS Inline VRT to Native GDAL"
aliases:
  - "GHSA-5v3x-f56f-2xm8"
  - "CVE-2026-120706"
order: 79738790
ghsa:
  id: "GHSA-5v3x-f56f-2xm8"
  severity: "HIGH"
  published: "2026-12-09T22:50:01Z"
  modified: "2026-12-09T22:50:03Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.extension:gs-wps-core"
  cwes:
    - "CWE-73"
    - "CWE-918"
---

# GHSA-5v3x-f56f-2xm8: GeoServer: Unauthenticated SSRF and Arbitrary File Read via WPS Inline VRT to Native GDAL

| Field | Value |
| --- | --- |
| Advisory | GHSA-5v3x-f56f-2xm8 |
| Aliases | CVE-2026-120706 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:L/SI:N/SA:N` |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-09T22:50:01Z |
| Modified | 2026-12-09T22:50:03Z |
| Reviewed by GitHub | 2026-12-09T22:50:01Z |
| Published by NVD | 2026-12-08T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.extension:gs-wps-core` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.extension:gs-wps-core` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.extension:gs-wps-core` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

##### Description

The WPS GeoTIFF input decoder wrote inline raster input to a temporary file, and offered it to every registered
raster format to find a reader. When the GDAL extension and native GDAL are installed, this includes GDAL formats,
which identify files by content.

A GDAL virtual raster (VRT) document supplied inline, but declared as `image/tiff`, was therefore opened by native GDAL
during format detection. GDAL processes VRT source references while opening the document, including `/vsicurl/` URLs
and local files.

Inline input contains no URL, so GeoServer URL checks are not applied.

##### Impact

An unauthenticated attacker could send a WPS Execute request that causes GeoServer to make HTTP requests to other
servers (SSRF), and read local files accessible to the GeoServer process.

This applies to installations where:
- The WPS extension is installed, and WPS allows anonymous access (the default).
- The GDAL extension is installed, with native GDAL available.

GeoServer installations without native GDAL are not affected.

##### Mitigation

Use one of:
* Remove the GDAL extension, or the native GDAL library.
* Restrict WPS to trusted roles with service security.
* Disable the GDAL VRT driver with the environment variable `GDAL_SKIP=VRT`.

GDAL 3.12 and newer restrict raw raster band sources to files next to the VRT by default
(`GDAL_VRT_RAWRASTERBAND_ALLOWED_SOURCE`), which limits the local file read, but not requests to other servers.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

WPS GeoTIFF inputs are now read with the GeoTIFF format only, input that is not a GeoTIFF is rejected.

##### Related

* [#10004](https://github.com/geoserver/geoserver/pull/10004)
* [GHSA-xqwh-vc83-cp7g](https://github.com/GeoWebCache/geowebcache/security/advisories/GHSA-xqwh-vc83-cp7g)
* [GDAL security considerations, VRT driver](https://gdal.org/en/stable/user/security.html#gdal-vrt-driver)

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-5v3x-f56f-2xm8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120706>
- WEB: <https://github.com/geoserver/geoserver/pull/10004>
- WEB: <https://github.com/geoserver/geoserver/commit/4cac11f1ffd9e7784dbba95abc5d5bea4405ad6a>
- WEB: <https://github.com/geoserver/geoserver/commit/5c22dcde605d3bbe3b241295c116e3ee4407833b>
- WEB: <https://github.com/geoserver/geoserver/commit/5db03eca7703897c8de7542b55b6f7246e2dad8c>
- WEB: <https://github.com/geoserver/geoserver/commit/5ea69345f4ea094a7450aab69117eb28636ad653>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
