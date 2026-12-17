---
id: "ghsa-9j5h-q8xc-hppq"
title: "GHSA-9j5h-q8xc-hppq: GeoServer ACL Module Access Restriction Bypass via Spoofed Source IP"
aliases:
  - "GHSA-9j5h-q8xc-hppq"
  - "CVE-2026-120708"
order: 79738790
ghsa:
  id: "GHSA-9j5h-q8xc-hppq"
  severity: "HIGH"
  published: "2026-12-09T22:50:59Z"
  modified: "2026-12-09T22:51:00Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.community:gs-acl-plugin-accessmanager"
    - "org.geoserver.acl.plugin:gs-acl-plugin-accessmanager"
  cwes:
    - "CWE-200"
    - "CWE-346"
    - "CWE-863"
---

# GHSA-9j5h-q8xc-hppq: GeoServer ACL Module Access Restriction Bypass via Spoofed Source IP

| Field | Value |
| --- | --- |
| Advisory | GHSA-9j5h-q8xc-hppq |
| Aliases | CVE-2026-120708 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-09T22:50:59Z |
| Modified | 2026-12-09T22:51:00Z |
| Reviewed by GitHub | 2026-12-09T22:50:59Z |
| Published by NVD | 2026-12-08T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.community:gs-acl-plugin-accessmanager` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.acl.plugin:gs-acl-plugin-accessmanager` | introduced 0, fixed 2.3.3 | \<= 2.3.2 |
| Maven | `org.geoserver.acl.plugin:gs-acl-plugin-accessmanager` | introduced 2.4.0, fixed 2.4.1; versions 2.4.0 |  |

## Details

##### Description

The ACL community module provides fine-grained access control for GeoServer, deciding whether a request
is allowed based on users, roles, services, layers, source IP addresses, and other conditions.

The module supports source-IP rules, such as allowing only a specific internal address or subnet to access
a given layer. However, when determining the request source IP, the module prioritized the client-supplied
`X-Forwarded-For` header instead of the actual connection source address observed by the server.

##### Details

When a request contained `X-Forwarded-For`, the ACL module took the first IP address from that header as the
`sourceAddress`. Only when the header was absent did it use the remote address provided by the servlet container.
A client could therefore choose the source IP value used to match ACL `addressRange` rules.

##### Impact

When GeoServer is directly exposed to external users, or a front-end proxy does not clean or overwrite user-supplied
`X-Forwarded-For`, an attacker could impersonate an allowed internal source IP, bypass ACL rules, and read
protected maps or geospatial data.

This applied to installations where:

- GeoServer has the ACL community module installed and enabled.
- The administrator uses ACL `addressRange` / source-IP rules to protect layers or services.
- GeoServer is directly exposed, or a front-end proxy does not sanitize or overwrite `X-Forwarded-For`.

The issue did not allow data writes, workspace management, or other administrative operations.

##### Mitigation

Configure the proxy in front of GeoServer to overwrite `X-Forwarded-For` with the client address,
and do not allow direct access to GeoServer.

##### Resolution

Patched for:

* GeoServer 3.0.2
* GeoServer 2.28.6 (GeoServer ACL 2.3.3)
* GeoServer 2.27.7 (GeoServer ACL 2.3.3)

GeoServer now resolves the client address in one place, reading `X-Forwarded-For` only from trusted proxies.
If your proxy runs on another host or container, list it in the `GEOSERVER_TRUSTED_PROXIES` application property,
otherwise IP rules match the proxy address. A customized `web.xml` needs the new `Remote IP Resolution` filter,
see the upgrade notes.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-9j5h-q8xc-hppq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120708>
- WEB: <https://github.com/geoserver/geoserver/commit/197f4c0c99ef6060cc26f5f17d7abcbdae72b704>
- WEB: <https://github.com/geoserver/geoserver/commit/7627b56d44245925dcdc4843368809bb156215ed>
- WEB: <https://github.com/geoserver/geoserver/commit/9cc2e49b85a1c39f70464161ed5c19dae7ee25aa>
- WEB: <https://github.com/geoserver/geoserver/commit/d9e6ff08e90800963e3dffdeff275b4ea9d32d13>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12235>
