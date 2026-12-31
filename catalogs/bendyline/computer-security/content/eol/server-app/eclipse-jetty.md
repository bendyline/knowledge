---
id: "eol-eclipse-jetty"
title: "Eclipse Jetty end-of-life and support dates"
aliases:
  - "Eclipse Jetty"
  - "eclipse-jetty"
  - "jetty"
eol:
  product: "eclipse-jetty"
  category: "server-app"
---

# Eclipse Jetty end-of-life and support dates

> [Eclipse Jetty](https://jetty.org/) is an open-source (Apache-2.0 licensed) pure-Java
> HTTP web server environment. It implements various [Jakarta web specifications](https://projects.eclipse.org/projects/ee4j.jakartaee-platform),
> including [JSP](https://projects.eclipse.org/projects/ee4j.jsp "Jakarta Server Pages"),
> [Servlets](https://projects.eclipse.org/projects/ee4j.servlet "Jakarta Servlet"),
> and [WebSockets](https://projects.eclipse.org/projects/ee4j.websocket "Jakarta WebSocket").

Jetty does not have a fixed release and support policy. But a list of all versions, along with
their support status, is available [on Jetty website](https://jetty.org/download.html).

Support for Jetty is divided into two phases. The first phase, called _Community Support_,
comes with bug and security fixes. Once a release reaches its End of Community Support (EoCS), Jetty
enters the second phase of support with only security and critical issues fixes until the full End
of Life (EOL).

Jetty is compatible with the following Java versions and specifications:


Commercial extended support by the developers of Jetty is available through [Webtide Lifecycle
Support](https://webtide.com/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Open Source Support | End of life | Extended Support | Latest version | Latest release date | minJvmVersion | servletVersion | jspVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 12.1 | 2025-08-18 | No | No | No | 12.1.16 | 2026-12-04 | 17 | 3.1 - 6.1 | 2.3 - 3.1 | <https://github.com/jetty/jetty.project/releases/tag/jetty-12.1.16> |
| 12.0 | 2023-08-07 | No | No | No | 12.0.42 | 2026-12-04 | 17 | 3.1 - 6.0 | 2.3 - 3.1 | <https://github.com/jetty/jetty.project/releases/tag/jetty-12.0.42> |
| 11 | 2020-12-02 | 2024-01-01 | 2025-01-01 | No | 11.0.26 | 2025-08-18 | 11 | 5.0 | 3.0 | <https://github.com/jetty/jetty.project/releases/tag/jetty-11.0.26> |
| 10 | 2020-12-02 | 2024-01-01 | 2025-01-01 | No | 10.0.26 | 2025-08-18 | 11 | 4.0 | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-10.0.26> |
| 9.4 | 2016-12-07 | 2022-06-01 | 2025-08-14 | No | 9.4.58.v20250814 | 2025-08-14 | 1.8 | 3.1 | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-9.4.58.v20250814> |
| 9.3 | 2015-06-01 | 2020-12-07 | 2020-12-07 |  | 9.3.30.v20211001 | 2021-10-01 | 1.8 | 3.1 | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-9.3.30.v20211001> |
| 9.2 | 2014-05-23 | 2018-03-08 | 2018-03-08 |  | 9.2.30.v20200428 | 2020-04-28 | 1.7 | 3.1 | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-9.2.30.v20200428> |
| 9.1 | 2013-11-15 | 2014-12-31 | 2014-12-31 |  | 9.1.6.v20160112 | 2016-01-12 | 1.7 | 3.1 | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-9.1.6.v20160112> |
| 9.0 | 2013-03-08 | 2013-12-31 | 2013-12-31 |  | 9.0.7.v20131107 | 2013-11-07 | 1.7 | 3.1-beta | 2.3 | <https://github.com/jetty/jetty.project/releases/tag/jetty-9.0.7.v20131107> |
| 8 | 2011-09-01 | 2014-12-31 | 2014-12-31 |  | 8.2.0.v20160908 | 2016-09-08 | 1.6 | 3.0 | 2.2 | <https://github.com/jetty/jetty.project/releases/tag/jetty-8.2.0.v20160908> |
| 7 | 2009-10-05 | 2014-12-31 | 2014-12-31 |  | 7.6.21.v20160908 | 2016-09-08 | 1.5 | 2.5 | 2.1 | <https://github.com/jetty/jetty.project/releases/tag/jetty-7.6.21.v20160908> |

Changelog link template: `https://github.com/jetty/jetty.project/releases/tag/jetty-__LATEST__`

## Product details

- **addedAt**: 2023-12-26
- **category**: server-app
- **tags**: eclipse java-runtime web-server
- **iconSlug**: eclipsejetty
- **permalink**: /eclipse-jetty
- **releasePolicyLink**: <https://jetty.org/download.html>
- **eoasColumn**: Open Source Support
- **eolColumn**: true
- **eoesColumn**: Extended Support

### Alternate urls

- /jetty

### Custom fields

- **name**: minJvmVersion; **display**: api-only; **label**: JVM; **description**: Minimum required JVM version; **link**: <https://jetty.org/download.html>
- **name**: servletVersion; **display**: api-only; **label**: Servlet; **description**: Supported Servlet versions; **link**: <https://jetty.org/download.html>
- **name**: jspVersion; **display**: api-only; **label**: JSP; **description**: Supported JSP versions; **link**: <https://jetty.org/download.html>

### Identifiers

- **repology**: jetty
- **purl**: `pkg:maven/org.eclipse.jetty/jetty-server`
- **purl**: `pkg:github/jetty/jetty.project`
- **cpe**: `cpe:2.3:a:eclipse:jetty`
- **cpe**: `cpe:/a:eclipse:jetty`

### Auto

- **methods**:
  - github_releases: jetty/jetty.project; **regex**: `^jetty-(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
