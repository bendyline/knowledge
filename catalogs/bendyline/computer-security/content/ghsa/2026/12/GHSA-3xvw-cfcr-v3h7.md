---
id: "ghsa-3xvw-cfcr-v3h7"
title: "GHSA-3xvw-cfcr-v3h7: GeoServer: Stored XSS via style name in style editor Layer Preview"
aliases:
  - "GHSA-3xvw-cfcr-v3h7"
  - "CVE-2026-129293"
order: 79738790
ghsa:
  id: "GHSA-3xvw-cfcr-v3h7"
  severity: "HIGH"
  published: "2026-12-09T23:01:20Z"
  modified: "2026-12-09T23:01:21Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.web:gs-web-wms"
  cwes:
    - "CWE-79"
---

# GHSA-3xvw-cfcr-v3h7: GeoServer: Stored XSS via style name in style editor Layer Preview

| Field | Value |
| --- | --- |
| Advisory | GHSA-3xvw-cfcr-v3h7 |
| Aliases | CVE-2026-129293 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-12-09T23:01:20Z |
| Modified | 2026-12-09T23:01:21Z |
| Reviewed by GitHub | 2026-12-09T23:01:20Z |
| Published by NVD | 2026-12-08T22:19:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.web:gs-web-wms` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.web:gs-web-wms` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.web:gs-web-wms` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

The web administration style editor renders the style name into inline JavaScript when the "Layer Preview" tab is
selected. The style name was not escaped, so a style whose name contains JavaScript executed that JavaScript in the
browser of the administrator viewing it. This is part of core GeoServer and present on every installation.

##### Impact

A user able to create or edit styles, such as a workspace administrator, can plant a style name that runs JavaScript
in an administrator session when an administrator opens that style in the style editor and selects "Layer Preview",
allowing session hijack or any administrative action.

Where styles can be created without an account, as in GHSA-65mr-5frw-93xf (OGC API Styles), no account is needed.

##### Details

The style editor Layer Preview builds its OpenLayers script from a FreeMarker template (`ol-load.ftl`) with
auto-escaping off, and the style name was placed inside a JavaScript string literal as is.

##### Mitigation

Only allow trusted users to create or edit styles, and check style names for unexpected characters before opening
"Layer Preview".

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

The style editor now escapes values placed in the Layer Preview script. No manual steps required.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-3xvw-cfcr-v3h7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129293>
- WEB: <https://github.com/geoserver/geoserver/commit/459210eac23f8ebd36111daeba9e65c4f654079a>
- WEB: <https://github.com/geoserver/geoserver/commit/bb65cadfe9458a7819a0dbe35eb47cdca1aeacc4>
- WEB: <https://github.com/geoserver/geoserver/commit/c4f4dbe39d22dbd7248a9f2b0f6b79e5fdc87e9d>
- WEB: <https://github.com/geoserver/geoserver/commit/f2c1ad7ce46318b5db97c863eae449f192e49bb2>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12237>
