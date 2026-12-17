---
id: "ghsa-hw87-7mx2-47cw"
title: "GHSA-hw87-7mx2-47cw: GeoServer: ImageMosaic Remote Code Execution vulnerability via file upload"
aliases:
  - "GHSA-hw87-7mx2-47cw"
  - "CVE-2024-35233"
order: 79738790
ghsa:
  id: "GHSA-hw87-7mx2-47cw"
  severity: "CRITICAL"
  published: "2026-12-09T19:22:31Z"
  modified: "2026-12-09T19:22:33Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver:gs-restconfig"
  cwes:
    - "CWE-22"
    - "CWE-434"
---

# GHSA-hw87-7mx2-47cw: GeoServer: ImageMosaic Remote Code Execution vulnerability via file upload

| Field | Value |
| --- | --- |
| Advisory | GHSA-hw87-7mx2-47cw |
| Aliases | CVE-2024-35233 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-434](https://cwe.mitre.org/data/definitions/434.html) |
| Published | 2026-12-09T19:22:31Z |
| Modified | 2026-12-09T19:22:33Z |
| Reviewed by GitHub | 2026-12-09T19:22:31Z |
| Published by NVD | 2026-12-08T21:18:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver:gs-restconfig` | introduced 0, fixed 2.27.6 | \<= 2.27.5 |
| Maven | `org.geoserver:gs-restconfig` | introduced 2.28.0, fixed 2.28.5 | \<= 2.28.4 |

## Details

An administrator could use the REST API to create an ImageMosaic coverage store whose location is any directory the
GeoServer process can write to, and then upload a file with an arbitrary name and content to that store. Uploading a
JSP file into a web application directory of the servlet container, for example the Tomcat `webapps/ROOT` folder,
allowed it to run as code.

##### Impact

A user with administrator access to the REST API can execute code with the operating system privileges of the
servlet container.

##### Details

`POST /rest/workspaces/{workspace}/coveragestores/{store}/file.{format}?filename={name}` writes the request body into
the coverage store directory using the requested file name. The file content was not checked, so any file type could
be written.

GeoServer 2.24.1 limited this for some deployments by the location of the internal data directory, but Tomcat on
Windows remained affected.

##### Mitigation

Restrict the directories administrators can use with the [filesystem sandbox](https://docs.geoserver.org/stable/en/user/security/sandbox/)
(`GEOSERVER_FILESYSTEM_SANDBOX`), keeping web application folders outside it.

Use an [external data directory](https://docs.geoserver.org/stable/en/user/datadirectory/setting/), and run the
servlet container so it cannot write to its own web application folders.

##### Resolution

Patched for:
* GeoServer 3.0.0
* GeoServer 2.28.5
* GeoServer 2.27.6

Uploaded coverage store files are now checked for type before they are written, rejecting scripts and other files
that are not supported data formats. No manual steps required. The check can be turned off with
`GS_FILETYPES_UNRESTRICTED=true`, which is not recommended.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-hw87-7mx2-47cw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2024-35233>
- WEB: <https://github.com/geoserver/geoserver/pull/9401>
- WEB: <https://github.com/geoserver/geoserver/commit/10dbca069709e0c56b8f50751b25fbccac13a107>
- WEB: <https://github.com/geoserver/geoserver/commit/d37b5a5742cc61ee4d9f761ba36b7dad3d70aea0>
- WEB: <https://github.com/geoserver/geoserver/commit/e88578e2e65fa16789696831181b0f0ef31cd83c>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.5>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.0>
- WEB: <https://osgeo-org.atlassian.net/jira/browse/GEOS-12082>
