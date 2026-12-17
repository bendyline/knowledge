---
id: "ghsa-vv34-hm2r-7h59"
title: "GHSA-vv34-hm2r-7h59: GeoServer JWT Headers Module Allows Low-Privilege Users to Forge Roles and Escalate to Administrator"
aliases:
  - "GHSA-vv34-hm2r-7h59"
  - "CVE-2026-120703"
order: 79738790
ghsa:
  id: "GHSA-vv34-hm2r-7h59"
  severity: "HIGH"
  published: "2026-12-09T22:48:08Z"
  modified: "2026-12-09T22:48:10Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.community.jwt-headers:gs-jwt-headers"
  cwes:
    - "CWE-287"
    - "CWE-863"
---

# GHSA-vv34-hm2r-7h59: GeoServer JWT Headers Module Allows Low-Privilege Users to Forge Roles and Escalate to Administrator

| Field | Value |
| --- | --- |
| Advisory | GHSA-vv34-hm2r-7h59 |
| Aliases | CVE-2026-120703 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-09T22:48:08Z |
| Modified | 2026-12-09T22:48:10Z |
| Reviewed by GitHub | 2026-12-09T22:48:08Z |
| Published by NVD | 2026-12-08T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.community.jwt-headers:gs-jwt-headers` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.community.jwt-headers:gs-jwt-headers` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.community.jwt-headers:gs-jwt-headers` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

##### Description

The JWT Headers community module identifies users and roles from JWT or JSON information in request headers.

When configured with separate user identity and roles headers, the module validated the identity JWT (signature,
expiration and audience), but trusted the roles header without the same validation.

##### Impact

A user with a valid low privilege identity JWT could send a forged roles header, including a role mapped to
`ROLE_ADMINISTRATOR`, and obtain GeoServer administrator privileges.

This applies to installations where:
- The JWT Headers community module is installed and enabled.
- The filter validates the identity JWT, and reads roles from a different header.
- A proxy in front of GeoServer does not remove or overwrite the roles header.

The default GeoServer configuration is not affected.

##### Mitigation

Configure the JWT Headers filter to read roles from the same header as the validated identity JWT, or from a role
service or user group service.

Alternatively configure the proxy in front of GeoServer to remove or overwrite the roles header, and do not allow
direct access to GeoServer.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

With token validation enabled, roles are now only taken from the validated token, or from a role service or user group
service. A filter saved with a separate roles header keeps authenticating its users, but takes no roles from that header,
and the GeoServer log reports it when the filter is loaded.

If roles are deliberately carried by a separate header that your proxy always removes or overwrites, check
**Trust a roles header that is not the validated token** in the filter configuration.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-vv34-hm2r-7h59>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120703>
- WEB: <https://github.com/geoserver/geoserver/pull/10037>
- WEB: <https://github.com/geoserver/geoserver/commit/2c00435a0a77c92d7231280f612a6b91e6fa2736>
- WEB: <https://github.com/geoserver/geoserver/commit/3cad6219eef81a51626eb25eaf02f850a9040342>
- WEB: <https://github.com/geoserver/geoserver/commit/4225d41addddfe521de9f9f61d0b6f4af287f8d5>
- WEB: <https://github.com/geoserver/geoserver/commit/692a05ba237e116d6b2ff63448fe85851e3b762f>
- WEB: <https://github.com/geoserver/geoserver/commit/822d144bf456419c3fdecd3a4e887675ebde4a40>
- WEB: <https://github.com/geoserver/geoserver/commit/881de34e5aea39640a83a6acf7e9a5b224e703a4>
- WEB: <https://github.com/geoserver/geoserver/commit/9d882daf53c14688c652ec7514c19aec0f23783b>
- WEB: <https://github.com/geoserver/geoserver/commit/e93d573c733138b320b5a5a6daaefe35a38e69fd>
- WEB: <https://github.com/geoserver/geoserver/commit/e9e4fc5c3a79f179d481697b5d64fd4d55e8d028>
- WEB: <https://github.com/geoserver/geoserver/commit/ed9322fd1ccfb948f21b858fcc5e47fd882bb9dd>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12222>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- PACKAGE: <https://github.com/geoserver/geoserver>
