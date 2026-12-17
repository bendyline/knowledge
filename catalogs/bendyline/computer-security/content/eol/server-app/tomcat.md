---
id: "eol-tomcat"
title: "Apache Tomcat end-of-life and support dates"
aliases:
  - "Apache Tomcat"
  - "tomcat"
eol:
  product: "tomcat"
  category: "server-app"
---

# Apache Tomcat end-of-life and support dates

> Apache Tomcat is an open-source (Apache-2.0 licensed) pure-Java HTTP web server environment. It
> implements various [Jakarta web specifications](https://projects.eclipse.org/projects/ee4j.jakartaee-platform),
> including [JSP](https://projects.eclipse.org/projects/ee4j.jsp "Jakarta Server Pages"),
> [Servlets](https://projects.eclipse.org/projects/ee4j.servlet "Jakarta Servlet"),
> and [WebSockets](https://projects.eclipse.org/projects/ee4j.websocket "Jakarta WebSocket").

## Stability

Initial releases of a new major version typically process from Alpha, through Beta to Stable over a
period of several months. However, the Stable level is only available once the Java specifications
the release implements have been finalized. This means a release that in all other respects is
considered stable may still be labeled as Beta if the specifications are not final.

## Lifecycle

Prior major releases have been supported for approximately 10 years. When a release is sunset and
moved to End-of-life status, a notice is provided roughly a year in advance.

Generally, three major versions of Tomcat are concurrently supported. When Tomcat 10.0 was released as
stable, Tomcat 7 became EOL. 8.5 is expected to become unsupported once Tomcat 11 becomes stable.

## Java Compatibility

Different versions of Apache Tomcat are available for different versions of the specifications,
and the Tomcat website has a [table](https://tomcat.apache.org/whichversion.html) documenting which
version of the specification is implemented by a given release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | minJavaVersion |
| --- | --- | --- | --- | --- | --- |
| 11.0 | 2024-10-03 | No | 11.0.30 | 2026-12-03 | 17 |
| 10.1 | 2022-09-23 | No | 10.1.63 | 2026-12-04 | 11 |
| 10.0 | 2020-12-03 | 2022-10-31 | 10.0.27 | 2022-10-03 | 8 |
| 9.0 | 2017-09-27 | 2027-03-31 | 9.0.125 | 2026-12-03 | 8 |
| 8.5 | 2016-03-17 | 2024-03-31 | 8.5.100 | 2024-03-19 | 7 |
| 8.0 | 2014-01-29 | 2018-06-30 | 8.0.53 | 2018-06-29 | 7 |
| 7 | 2010-06-13 | 2021-03-31 | 7.0.109 | 2021-04-22 | 6 |
| 6 | 2006-10-21 | 2016-12-31 | 6.0.53 | 2017-04-02 | 5 |
| 5 | 2003-09-06 | 2012-09-30 | 5.5.36 | 2012-10-10 | 1.4 |
| 4 | 2001-09-18 | 2009-06-25 | 4.1.40 | 2009-06-25 | 1.3 |

Changelog link template: `https://tomcat.apache.org/tomcat-{{'__LATEST__'|split:'.'|pop|join:'.'}}-doc/changelog.html`

## Product details

- **addedAt**: 2022-03-21
- **category**: server-app
- **tags**: apache web-server
- **iconSlug**: apachetomcat
- **permalink**: /tomcat
- **versionCommand**: ./bin/version.sh
- **releasePolicyLink**: <https://tomcat.apache.org/whichversion.html>

### Custom fields

- **name**: minJavaVersion; **display**: api-only; **label**: Java; **description**: Minimum required Java version; **link**: <https://tomcat.apache.org/whichversion.html>

### Identifiers

- **repology**: tomcat
- **purl**: `pkg:maven/org.apache.tomcat/tomcat`
- **purl**: `pkg:github/apache/tomcat`
- **cpe**: `cpe:2.3:a:apache:tomcat`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/tomcat.git>
