---
id: "eol-mysql"
title: "MySQL end-of-life and support dates"
aliases:
  - "MySQL"
  - "mysql"
eol:
  product: "mysql"
  category: "database"
---

# MySQL end-of-life and support dates

> [MySQL](https://www.mysql.com/about/) is an open-source database developed by Oracle. With its
> proven performance, reliability, and ease-of-use, MySQL has become the leading database choice for
> web-based applications, used by high-profile web properties including Facebook, Twitter, YouTube,
> Yahoo! and many more.

Oracle offers two release streams for MySQL:
[**Innovation** and **LTS** releases](https://blogs.oracle.com/mysql/post/introducing-mysql-innovation-and-longterm-support-lts-versions).

Innovation releases are similar to MySQL 8.0 continuous development model (< 8.0.34) and include bugfixes,
security patches, and new features. Support for Innovation releases is limited until the next minor release
(Innovation or LTS). Patch releases within Innovation releases are possible but are less likely to happen.
Innovation releases are production-grade quality and can be safely used in production environments.

LTS releases have a 5-year premier and 3-year extended support, the same as the previously supported releases.
The last version of a major release cycle will be designated as LTS (except for 8.0).
Features can be removed (& added) only in the first LTS release (e.g., 8.4.0 LTS) but not later.

8.1 was the first Innovation release, and 8.0.34+ (LTS) only received bug fixes until 8.0 End-Of-Life (EOL)
in April 2026. 8.4 is the LTS release of the 8.x series, and 9.7 is the LTS release of the 9.x series.

## Release Cadence

- Innovation releases will likely happen quarterly.
- About every 2 years a new Long-Term Support version will be released.
  An exception is the 8.x LTS release, which will happen well before EOL of 8.0.

## Support Levels

[Oracle's Lifetime Support Policy](https://www.mysql.com/support/) has three options:

### Premier Support

5 years of updates, fixes (error correction), and security alerts.

### Extended Support

3 years of updates, fixes, security alerts, data fixes, and critical patch updates.

### Sustaining Support

Any time, beyond the Premier Support period. Support only. No new releases, no new fixes (no error
correction for new issues), no new updates. Only pre-existing updates, fixes, and alerts are
available.

## Community Edition

[MySQL Community Edition](https://www.mysql.com/products/community/) is freely available under GPLv2
licensing. Historically, patches have been released at the same time as for the commercial
offerings, but no official commitment is made that such a policy will remain.

*[GA]: General Availability

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Premier Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 26.10 | 2026-10-20 |  | No | No | 26.10.0 | 2026-10-20 | <https://dev.mysql.com/doc/relnotes/mysql/26.10/en/news-26-10-0.html> |
| 26.7 | 2026-07-28 |  | 2026-10-20 | 2026-10-20 | 26.7.1 | 2026-08-18 | <https://dev.mysql.com/doc/relnotes/mysql/26.7/en/news-26-7-0.html> |
| 9.7 | 2026-04-21 | Yes | 2031-04-30 | 2034-04-30 | 9.7.4 | 2026-10-20 | <https://dev.mysql.com/doc/relnotes/mysql/9.7/en/news-9-7-0.html> |
| 9.6 | 2026-01-20 |  | 2026-04-21 | 2026-04-21 | 9.6.1 | 2026-01-16 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-6-0.html> |
| 9.5 | 2025-10-21 |  | 2026-01-20 | 2026-01-20 | 9.5.2 | 2025-11-20 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-5-0.html> |
| 9.4 | 2025-07-22 |  | 2025-10-21 | 2025-10-21 | 9.4.2 | 2025-09-04 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-4-0.html> |
| 9.3 | 2025-04-15 |  | 2025-07-22 | 2025-07-22 | 9.3.2 | 2025-06-10 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-3-0.html> |
| 9.2 | 2025-01-21 |  | 2025-04-15 | 2025-04-15 | 9.2.2 | 2025-02-21 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-2-0.html> |
| 9.1 | 2024-10-15 |  | 2025-01-21 | 2025-01-21 | 9.1.2 | 2024-11-26 | <https://dev.mysql.com/doc/relnotes/mysql/9.6/en/news-9-1-0.html> |
| 9.0 | 2024-07-01 |  | 2024-10-15 | 2024-10-15 | 9.0.1 | 2024-07-12 |  |
| 8.4 | 2024-04-30 | Yes | 2029-04-30 | 2032-04-30 | 8.4.13 | 2026-09-30 |  |
| 8.3 | 2024-01-16 |  | 2024-04-30 | 2024-04-30 | 8.3.0 | 2023-12-14 |  |
| 8.2 | 2023-10-25 |  | 2024-01-16 | 2024-01-16 | 8.2.0 | 2023-10-12 |  |
| 8.1 | 2023-07-18 |  | 2023-10-25 | 2023-10-25 | 8.1.0 | 2023-06-21 |  |
| 8.0 | 2018-04-19 | 2023-07-18 | 2025-04-30 | 2026-04-30 | 8.0.46 | 2026-04-07 |  |
| 5.7 | 2015-10-09 |  | 2020-10-31 | 2023-10-31 | 5.7.44 | 2023-09-20 |  |
| 5.6 | 2013-02-01 |  | 2018-02-28 | 2021-02-28 | 5.6.51 | 2021-01-05 | <https://web.archive.org/web/20211229071247/https://dev.mysql.com/doc/relnotes/mysql/5.6/en/news-5-6-51.html> |
| 5.5 | 2010-12-03 |  | 2015-12-31 | 2018-12-31 | 5.5.63 | 2018-12-21 | None |
| 5.1 | 2008-12-08 |  | 2013-12-31 | 2013-12-31 | 5.1.73 | 2013-11-01 | None |
| 5.0 | 2005-10-24 |  | 2011-12-31 | 2011-12-31 | 5.0.96 | 2012-03-02 | None |
| 4.1 | 2004-10-23 |  | 2006-12-31 | 2009-12-31 | 4.1.24 | 2008-03-17 | None |
| 4.0 | 2003-03-15 |  | 2006-09-30 | 2008-09-30 | 4.0.30 | 2007-02-16 | None |
| 3.23 | 2001-01-17 |  | 2006-07-31 | 2006-12-31 | 3.23.58 | 2003-09-11 | None |

Changelog link template: `https://dev.mysql.com/doc/relnotes/mysql/__RELEASE_CYCLE__/en/news-{{'__LATEST__'|replace:'.','-'}}.html`

## Product details

- **addedAt**: 2021-05-12
- **category**: database
- **tags**: oracle
- **iconSlug**: mysql
- **permalink**: /mysql
- **versionCommand**: mysqld --version
- **releasePolicyLink**: <https://www.oracle.com/us/support/library/lifetime-support-technology-069183.pdf>
- **eoasColumn**: Premier Support
- **eolColumn**: Extended Support

### Auto

- **methods**:
  - **git**: <https://github.com/mysql/mysql-server.git>; **template**: `{{v}}`
    - **regex**:
      - `^mysql-(?P<v>5\.5\.([8-9]|\d{2}))$`
      - `^mysql-(?P<v>5\.6\.\d{2})$`
      - `^mysql-(?P<v>5\.7\.([9]|\d{2}))$`
      - `^mysql-(?P<v>8\.0\.(1[1-9]|[2-9]\d))$`
      - `^mysql-(?P<v>8\.[1-9]\.\d+)$`
      - `^mysql-(?P<v>9\.[0-9]\.[0-9]+)$`
      - `^mysql-(?P<v>26\.[1-9][0-9]?\.[0-9]+)$`

### Identifiers

- **repology**: mysql
- **purl**: `pkg:generic/mysql`
- **purl**: `pkg:docker/library/mysql`
- **purl**: `pkg:deb/ubuntu/mysql-server`
- **purl**: `pkg:deb/debian/mysql`
- **purl**: `pkg:winget/Oracle.MySQL`
- **purl**: `pkg:chocolatey/mysql`
- **purl**: `pkg:github/mysql/mysql-server`
- **cpe**: `cpe:2.3:a:oracle:mysql`
