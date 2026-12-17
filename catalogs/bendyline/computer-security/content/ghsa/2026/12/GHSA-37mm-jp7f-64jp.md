---
id: "ghsa-37mm-jp7f-64jp"
title: "GHSA-37mm-jp7f-64jp: GeoServer GeoFence Access Control Bypass via Spoofed Source IP"
aliases:
  - "GHSA-37mm-jp7f-64jp"
  - "CVE-2026-120707"
order: 79738790
ghsa:
  id: "GHSA-37mm-jp7f-64jp"
  severity: "HIGH"
  published: "2026-12-09T22:50:23Z"
  modified: "2026-12-09T22:50:25Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.extension:gs-geofence"
  cwes:
    - "CWE-200"
    - "CWE-346"
    - "CWE-863"
---

# GHSA-37mm-jp7f-64jp: GeoServer GeoFence Access Control Bypass via Spoofed Source IP

| Field | Value |
| --- | --- |
| Advisory | GHSA-37mm-jp7f-64jp |
| Aliases | CVE-2026-120707 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-09T22:50:23Z |
| Modified | 2026-12-09T22:50:25Z |
| Reviewed by GitHub | 2026-12-09T22:50:23Z |
| Published by NVD | 2026-12-08T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.extension:gs-geofence` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.extension:gs-geofence` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.extension:gs-geofence` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

##### Description

GeoFence is an official GeoServer extension that provides fine-grained access control for layers, services, and
workspaces.

GeoFence supports source-IP-based access control rules, such as allowing only a specific internal address to access a
given layer. However, when processing requests, GeoFence trusted the user-supplied `X-Forwarded-For` header as the
source IP.

##### Impact

An unauthenticated attacker could spoof the source IP and bypass GeoFence source-address-based access control to read
protected map layer data.

This applies to installations where:
- GeoServer has the GeoFence extension installed and enabled.
- The administrator uses GeoFence `addressRange` / source-IP rules to protect layers or services.
- GeoServer is directly exposed, or a front-end proxy does not sanitize or overwrite `X-Forwarded-For`.

The issue did not allow data writes, workspace management, or other administrative operations.

##### Details

GeoFence uses the request source address as one of the conditions when evaluating access rules.

When a request contained an `X-Forwarded-For` header, GeoFence used the first IP address in that header. Only when the
header was absent did it use the remote address provided by the servlet container. A client could therefore choose the
source address used to match GeoFence rules.

##### Mitigation

Configure the proxy in front of GeoServer to overwrite `X-Forwarded-For` with the client address,
and do not allow direct access to GeoServer.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

GeoServer now resolves the client address in one place, reading `X-Forwarded-For` only from trusted proxies.
If your proxy runs on another host or container, list it in the `GEOSERVER_TRUSTED_PROXIES` application property,
otherwise IP rules match the proxy address. A customized `web.xml` needs the new `Remote IP Resolution` filter,
see the upgrade notes.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-37mm-jp7f-64jp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120707>
- WEB: <https://github.com/geoserver/geoserver/commit/197f4c0c99ef6060cc26f5f17d7abcbdae72b704>
- WEB: <https://github.com/geoserver/geoserver/commit/7627b56d44245925dcdc4843368809bb156215ed>
- WEB: <https://github.com/geoserver/geoserver/commit/9cc2e49b85a1c39f70464161ed5c19dae7ee25aa>
- WEB: <https://github.com/geoserver/geoserver/commit/d9e6ff08e90800963e3dffdeff275b4ea9d32d13>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12235>
