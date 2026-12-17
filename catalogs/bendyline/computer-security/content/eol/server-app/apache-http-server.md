---
id: "eol-apache-http-server"
title: "Apache HTTP Server end-of-life and support dates"
aliases:
  - "Apache HTTP Server"
  - "apache-http-server"
  - "apache"
  - "httpd"
eol:
  product: "apache-http-server"
  category: "server-app"
---

# Apache HTTP Server end-of-life and support dates

> [Apache HTTP Server](https://httpd.apache.org/) is a collaborative software development effort
> aimed at creating a robust, commercial-grade, feature-rich and freely available source code
> implementation of an HTTP (Web) server.

The update and release strategy is _complex_ and is best described on the
[Apache HTTP Server Release Guidelines](https://httpd.apache.org/dev/release.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.4 | 2012-02-21 | No | 2.4.72 | 2026-12-09 | <https://downloads.apache.org/httpd/CHANGES_2.4> |
| 2.2 | 2005-12-01 | 2017-07-11 | 2.2.34 | 2017-07-11 | <https://archive.apache.org/dist/httpd/CHANGES_2.2.34> |
| 2.0 | 2002-04-05 | 2013-07-10 | 2.0.65 | 2013-07-09 | <https://archive.apache.org/dist/httpd/CHANGES_2.0.65> |
| 1.3 | 1998-06-01 | 2010-02-03 | 1.3.42 | 2010-02-02 | <https://archive.apache.org/dist/httpd/CHANGES_1.3.42> |

## Product details

- **addedAt**: 2022-01-05
- **category**: server-app
- **tags**: apache web-server
- **iconSlug**: apache
- **permalink**: /apache-http-server
- **releasePolicyLink**: <https://httpd.apache.org/dev/release.html>
- **versionCommand**:

  httpd -v

  \# or for Debian-based systems\
  apachectl -v

### Alternate urls

- /apache
- /httpd

### Identifiers

- **repology**: apache
- **cpe**: `cpe:/a:apache:http_server`
- **cpe**: `cpe:2.3:a:apache:http_server`
- **purl**: `pkg:github/apache/httpd`
- **purl**: `pkg:rpm/fedora/httpd`
- **purl**: `pkg:rpm/redhat/httpd`

### Auto

- **methods**:
  - **apache-http-server**: <https://github.com/apache/httpd.git>
    - **regex**:
      - \\s+(?P\<version\>\\d+\\.\\d+\\.\\d+)\\s\*:.\*(?\:Released\|Announced\|Released and Retired)\\s(?\:on\\s)?(?P\<date\>\\w+\\s\\d\\d?,\\s\\d\{4\})
      - \\s+(?P\<version\>\\d+\\.\\d+\\.\\d+)\\s\*:.\*released\\s(?P\<date\>\\w+\\s\\d\\d?,\\s\\d\{4\}) as GA
      - \\s+(?P\<version\>\\d+\\.\\d+\\.\\d+)\\s\*:.\*Tagged and \[rR\]olled\\s(?\:on\\s)?(?P\<date\>\\w+\\.?\\s\\d\\d?,\\s\\d\{4\})
