---
id: "ghsa-65mr-5frw-93xf"
title: "GHSA-65mr-5frw-93xf: GeoServer: Two Chained Flaws → Unauthenticated Style Planting + Stored XSS Against Admin (GeoServer OGC API Styles + Web Admin)"
aliases:
  - "GHSA-65mr-5frw-93xf"
  - "CVE-2026-129294"
order: 79738790
ghsa:
  id: "GHSA-65mr-5frw-93xf"
  severity: "HIGH"
  published: "2026-12-09T23:01:48Z"
  modified: "2026-12-09T23:01:49Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.community:gs-ogcapi-styles"
  cwes:
    - "CWE-862"
---

# GHSA-65mr-5frw-93xf: GeoServer: Two Chained Flaws → Unauthenticated Style Planting + Stored XSS Against Admin (GeoServer OGC API Styles + Web Admin)

| Field | Value |
| --- | --- |
| Advisory | GHSA-65mr-5frw-93xf |
| Aliases | CVE-2026-129294 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-09T23:01:48Z |
| Modified | 2026-12-09T23:01:49Z |
| Reviewed by GitHub | 2026-12-09T23:01:48Z |
| Published by NVD | 2026-12-08T21:20:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.community:gs-ogcapi-styles` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.community:gs-ogcapi-styles` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.community:gs-ogcapi-styles` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

The OGC API Styles community module provides create, update and delete operations for styles. These operations were
available without any authorization, so an unauthenticated user could add a new style, overwrite any global style,
or remove any global style, including styles used by published layers. The equivalent REST API operations
(`/rest/styles`) are restricted to administrators.

##### Impact

When the OGC API Styles module is installed, an anonymous attacker can create, replace or delete styles, changing or
breaking the rendering of published layers.

A planted style name could also be used to reach the stored XSS in the style editor, [GHSA-3xvw-cfcr-v3h7](https://github.com/geoserver/geoserver/security/advisories/GHSA-3xvw-cfcr-v3h7), without
an account.

##### Details

Requests to `/ogc/styles/v1` fall under the default security filter chain, which allows anonymous access, and the
default `services.properties` has no `styles` rules. The `addStyle`, `updateStyle`, `deleteStyle`,
`updateStyleMetadata` and `patchStyleMetadata` handlers wrote to the catalog without any further access check.

##### Mitigation

Restrict OGC API Styles write operations to administrators by adding service security rules, in
**Security > Services** or `security/services.properties` in the data directory:

```
styles.addStyle=ROLE_ADMINISTRATOR
styles.updateStyle=ROLE_ADMINISTRATOR
styles.deleteStyle=ROLE_ADMINISTRATOR
styles.updateStyleMetadata=ROLE_ADMINISTRATOR
styles.patchStyleMetadata=ROLE_ADMINISTRATOR
```

Alternatively remove the OGC API Styles community module.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

OGC API Styles management (create, update, delete) is now disabled by default. To use it, enable the
"Manage styles" conformance class (GeoServer 3.0.2: **Services > Styles** page; GeoServer 2.28.6 and 2.27.7:
set `OGCAPI_STYLES_MANAGE=true`), and add the service security rules shown under Mitigation so only
administrators can manage styles.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-65mr-5frw-93xf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129294>
- WEB: <https://github.com/geoserver/geoserver/commit/02fff3f5ed3a70beac9f5a00bb907c1a6f0e2ae7>
- WEB: <https://github.com/geoserver/geoserver/commit/680c0bdfb6b1718f1e095a2b72cfb8fba66fd499>
- WEB: <https://github.com/geoserver/geoserver/commit/a2501e44210b6a8939a1bd101288bb3859a63f77>
- WEB: <https://github.com/geoserver/geoserver/commit/cdd4289ee07692806fce13362eb01dbdf061c08a>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12236>
