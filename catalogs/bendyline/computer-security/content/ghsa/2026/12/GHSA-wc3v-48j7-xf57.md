---
id: "ghsa-wc3v-48j7-xf57"
title: "GHSA-wc3v-48j7-xf57: GeoServer: Remote Code Execution via SQLite JDBC Extension Loading in GeoServer JDBC Security Configuration"
aliases:
  - "GHSA-wc3v-48j7-xf57"
  - "CVE-2026-120704"
order: 79738790
ghsa:
  id: "GHSA-wc3v-48j7-xf57"
  severity: "HIGH"
  published: "2026-12-09T22:49:25Z"
  modified: "2026-12-09T22:49:26Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver.security:gs-sec-jdbc"
  cwes:
    - "CWE-94"
---

# GHSA-wc3v-48j7-xf57: GeoServer: Remote Code Execution via SQLite JDBC Extension Loading in GeoServer JDBC Security Configuration

| Field | Value |
| --- | --- |
| Advisory | GHSA-wc3v-48j7-xf57 |
| Aliases | CVE-2026-120704 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-12-09T22:49:25Z |
| Modified | 2026-12-09T22:49:26Z |
| Reviewed by GitHub | 2026-12-09T22:49:25Z |
| Published by NVD | 2026-12-08T21:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver.security:gs-sec-jdbc` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |

## Details

GeoServer's JDBC user/group service, role service and authentication provider accepted an administrator supplied JDBC connection URL and DML/DDL property file paths without validation. Choosing the SQLite driver with the `enable_load_extension=true` connection parameter, together with a DML file containing `SELECT load_extension(...)`, loads a native library of the attacker's choice into the GeoServer process.

##### Impact

An administrator, or anyone with access to an administrator session, can execute arbitrary code as the user running GeoServer.

* On Windows both the DML file and the extension library can be loaded from an SMB share (UNC path), so no files need to be staged on the server.
* On other platforms the attacker must first place the DML file and library on the server file system.

##### Details

`AbstractJDBCService.initializeDSFromConfig()` passed the configured driver class and connection URL directly to the connection pool. `checkORCreateJDBCPropertyFile()` accepted absolute paths for the DML and DDL property files, including UNC paths. The DML statements run when the service is used, for example when listing users.

##### Mitigation

Restrict access to the GeoServer administration console and REST API to trusted administrators, and do not install JDBC drivers that are not required (such as SQLite) on the GeoServer classpath.

##### Resolution

JDBC security services now accept only known drivers and connection parameters for each driver, and reject absolute DML/DDL file paths. Additional parameters can be allowed with the `GEOSERVER_JDBC_EXTRA_PARAMETERS` property.

* GeoServer 2.27.7, 2.28.6, 3.0.2

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-wc3v-48j7-xf57>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120704>
- WEB: <https://github.com/geoserver/geoserver/commit/02ca48ccec0beae8a22affd28ba55b84f2dbc8b8>
- WEB: <https://github.com/geoserver/geoserver/commit/88e95ca418db7324b9b752bf58820e20c743e995>
- WEB: <https://github.com/geoserver/geoserver/commit/ba9fdd0fe8cf310dc3ee4721733b34b9cfcebc4c>
- WEB: <https://github.com/geoserver/geoserver/commit/ebeaaa5e80d36dc161f7d1f9431345682a124200>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12234>
