---
id: "ghsa-3x82-qq72-g4p3"
title: "GHSA-3x82-qq72-g4p3: GeoServer: Unauthenticated SSRF via WPS `gs:DownloadMap` (`wps-download` extension)"
aliases:
  - "GHSA-3x82-qq72-g4p3"
  - "CVE-2026-120701"
order: 79738790
ghsa:
  id: "GHSA-3x82-qq72-g4p3"
  severity: "HIGH"
  published: "2026-12-09T22:47:14Z"
  modified: "2026-12-09T22:47:15Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.extension:gs-wps-download"
  cwes:
    - "CWE-918"
---

# GHSA-3x82-qq72-g4p3: GeoServer: Unauthenticated SSRF via WPS \`gs\:DownloadMap\` (\`wps-download\` extension)

| Field | Value |
| --- | --- |
| Advisory | GHSA-3x82-qq72-g4p3 |
| Aliases | CVE-2026-120701 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-09T22:47:14Z |
| Modified | 2026-12-09T22:47:15Z |
| Reviewed by GitHub | 2026-12-09T22:47:14Z |
| Published by NVD | 2026-12-08T21:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.extension:gs-wps-download` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |
| Maven | `org.geoserver.extension:gs-wps-download` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.extension:gs-wps-download` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |

## Details

GeoServer's `wps-download` extension provides the `gs:DownloadMap` and `gs:DownloadAnimation` processes, used to build a composite map image from a list of layers. Layers can reference the local WMS, or a remote WMS server by giving the process a `Capabilities` URL. The `Capabilities` URL was fetched directly, with no restriction enforced.

##### Impact

With the `wps` and `wps-download` extensions installed, anyone who can access the WPS endpoint can issue outbound requests to any address reachable by GeoServer, including internal-only infrastructure that was never meant to be exposed.

This can be used to:

* Scan the internal network to gain insight for further exploits
* Access internal WMS services

##### Details

`DownloadMapProcess.getServer()` fetched the caller supplied `Capabilities` URL without consulting URL Checks. The process is available to anonymous users unless WPS process security restricts it.

##### Mitigation

Use the WPS process security settings to disable `gs:DownloadMap` and `gs:DownloadAnimation`, or restrict them to trusted roles:

* [Setting access roles](https://docs.geoserver.org/3.0.x/en/user/services/wps/security/#setting-access-roles)

##### Resolution

The `Capabilities` URL is subject to URL Checks in GeoServer 2.27.7, 2.28.6 and 3.0.2.

Use URL Checks to allow access to trusted WMS service locations:

* [URL Checks](https://docs.geoserver.org/3.0.x/en/user/security/urlchecks/)

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-3x82-qq72-g4p3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120701>
- WEB: <https://github.com/geoserver/geoserver/pull/9755>
- WEB: <https://github.com/geoserver/geoserver/commit/555a1214a028fe74085ddae28151381e4d776c82>
- WEB: <https://github.com/geoserver/geoserver/commit/5b71c3786f70ff7c043a0b9ab31a85f41d5251c6>
- WEB: <https://github.com/geoserver/geoserver/commit/6ec4354e627bd29a25fc725e28641e4a5f71de22>
- WEB: <https://github.com/geoserver/geoserver/commit/85e1553b2b3fdb28c5958832bec6e87a6a2a022c>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12160>
