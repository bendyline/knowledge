---
id: "ghsa-9wf2-fcgq-vxhq"
title: "GHSA-9wf2-fcgq-vxhq: GeoServer: Deserialization in JDBC user and role services allows administrator code execution"
aliases:
  - "GHSA-9wf2-fcgq-vxhq"
  - "CVE-2026-129242"
order: 79738790
ghsa:
  id: "GHSA-9wf2-fcgq-vxhq"
  severity: "HIGH"
  published: "2026-12-09T22:55:55Z"
  modified: "2026-12-09T22:55:57Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.security:gs-sec-jdbc"
  cwes:
    - "CWE-502"
---

# GHSA-9wf2-fcgq-vxhq: GeoServer: Deserialization in JDBC user and role services allows administrator code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-9wf2-fcgq-vxhq |
| Aliases | CVE-2026-129242 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-12-09T22:55:55Z |
| Modified | 2026-12-09T22:55:57Z |
| Reviewed by GitHub | 2026-12-09T22:55:55Z |
| Published by NVD | 2026-12-08T22:19:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

The JDBC user group and role services read user and role property values with `ResultSet.getObject()`. An
administrator could configure a service backed by an uploaded HSQLDB database whose property values are serialized
Java objects. These were deserialized when users or roles were loaded, executing code.

This was reported as step 5 of an unauthenticated remote command execution chain, see
[GHSA-hgm3-wq4h-8vvq](https://github.com/geoserver/geoserver/security/advisories/GHSA-hgm3-wq4h-8vvq).

##### Impact

An administrator, or anyone who takes over an administrator session, can execute code with the operating system
privileges of the GeoServer process.

##### Details

`JDBCUserGroupService` and `JDBCRoleService` read the property value column with `getObject()`. For an HSQLDB
`OTHER` column the driver deserializes the value with an unrestricted `ObjectInputStream`. The JDBC security module
and HSQLDB driver are part of the standard distribution, and the REST API allows an administrator to upload a
database file to the data directory and create a JDBC user group service that uses it.

##### Mitigation

Limit administrator access to trusted users, and restrict access to the REST API `/rest/resource` and
`/rest/security` endpoints to trusted networks.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

User and role property values are now read as text. No manual steps required.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-9wf2-fcgq-vxhq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129242>
- WEB: <https://github.com/geoserver/geoserver/commit/1501072adf8f45809da7a52118c56e51d09ff0af>
- WEB: <https://github.com/geoserver/geoserver/commit/5b701203b16424a756602264c7063f445ecea1b9>
- WEB: <https://github.com/geoserver/geoserver/commit/64d16ce80cfb9d0170301dc9ec6b5471c1564d07>
- WEB: <https://github.com/geoserver/geoserver/commit/a2ec17b738dfc2a51dc36f23eb5910ce5423a43c>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12239>
