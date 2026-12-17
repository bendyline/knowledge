---
id: "eol-couchbase-server"
title: "Couchbase Server end-of-life and support dates"
aliases:
  - "Couchbase Server"
  - "couchbase-server"
  - "couchbase"
eol:
  product: "couchbase-server"
  category: "database"
---

# Couchbase Server end-of-life and support dates

> [Couchbase Server](https://www.couchbase.com/products/server) is a modern cloud-native,
> distributed database that fuses the strengths of relational databases such as SQL and ACID
> transactions with JSON flexibility and scale that defines NoSQL. It is available as a service in
> commercial clouds and supports hybrid and private cloud deployments.

Security updates stop when a release reaches end of "Full Maintenance". Major versions are supported
for the longer period between:

1. 30 months from its General Availability Date
2. 6 months after the next Major Release version release.

Limited Support is also available after the end of Full Maintenance. But this is only best effort
support without any code fixes nor security updates, so this page does not track it.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Full Maintenance | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 8.0 | 2025-10-21 | 2028-10-31 | 8.0.4 | 2026-11-01 | <https://docs.couchbase.com/server/8.0/release-notes/relnotes.html> |
| 7.6 | 2024-03-25 | 2027-03-31 | 7.6.13 | 2026-11-01 | <https://docs.couchbase.com/server/7.6/release-notes/relnotes.html> |
| 7.2 | 2023-06-01 | 2026-07-31 | 7.2.9 | 2026-01-01 | <https://docs.couchbase.com/server/7.2/release-notes/relnotes.html> |
| 7.1 | 2022-05-10 | 2024-01-31 | 7.1.6 | 2023-11-01 | <https://web.archive.org/web/20251008201114/https://docs.couchbase.com/server/7.1/release-notes/relnotes.html> |
| 7.0 | 2021-07-29 | 2023-01-31 | 7.0.5 | 2022-12-01 | <https://web.archive.org/web/20250916172610/https://docs.couchbase.com/server/7.0/release-notes/relnotes.html> |
| 6.6 | 2020-08-12 | 2023-01-31 | 6.6.6 | 2023-01-15 | <https://web.archive.org/web/20230519153917/https://docs.couchbase.com/server/6.6/release-notes/relnotes.html> |
| 6.5 | 2020-01-21 | 2021-02-28 | 6.5.2 | 2021-02-15 | <https://web.archive.org/web/20230519160357/https://docs.couchbase.com/server/6.5/release-notes/relnotes.html> |
| 6.0 | 2018-10-31 | 2020-07-31 | 6.0.5 | 2022-04-30 | <https://web.archive.org/web/20230519162206/https://docs.couchbase.com/server/6.0/release-notes/relnotes.html> |
| 5.5 | 2018-07-23 | 2020-07-31 | 5.5.6 | 2019-11-15 | <https://web.archive.org/web/20211016022911/https://docs.couchbase.com/server/5.5/release-notes/relnotes.html> |
| 5.1 | 2018-02-28 | 2019-01-31 | 5.1.3 | 2018-11-15 | <https://web.archive.org/web/20211021103137/https://docs.couchbase.com/server/5.1/release-notes/relnotes.html> |
| 5.0 | 2017-10-26 | 2018-08-31 | 5.0.1 | 2017-12-15 | <https://web.archive.org/web/20211207070105/https://docs.couchbase.com/server/5.0/release-notes/relnotes.html> |
| 4.6 | 2017-02-16 | 2018-08-31 | 5.0.1 | 2017-12-15 | None |
| 4.5 | 2016-06-27 | 2018-04-30 | 4.5.1 | 2016-10-05 | <https://web.archive.org/web/20250803112322/https://www.couchbase.com/blog/announcing-couchbase-server-4-5-1/> |
| 4.1 | 2015-12-10 | 2018-04-30 | 4.1.2 | 2016-08-15 | <https://web.archive.org/web/20250807032054/https://www.couchbase.com/blog/announcing-couchbase-server-4-1-2/> |
| 4.0 | 2015-10-06 | 2017-04-30 | 4.0.0 | 2015-10-06 | None |
| 3.1 | 2015-08-31 | 2017-02-28 | 3.1.3 | 2016-05-16 | <https://web.archive.org/web/20250816123113/https://www.couchbase.com/blog/couchbase-3.1.3-ce-is-now-available/> |
| 3.0 | 2014-12-17 | 2016-04-30 | 3.0.3 | 2015-03-30 | <https://www.couchbase.com/blog/announcing-couchbase-server-3.0.3/> |
| 2.5 | 2014-02-28 | 2015-12-31 | 2.5.0 | 2014-02-28 | None |
| 2.2 | 2013-09-30 | 2015-03-31 | 2.2.0 | 2013-09-30 | None |
| 2.1 | 2013-06-26 | 2014-12-31 | 2.1.0 | 2013-06-26 | None |
| 2.0 | 2012-12-31 | 2014-06-30 | 2.0.0 | 2012-12-31 | None |
| 1.8 | 2012-07-31 | 2014-01-31 | 1.8.0 | 2012-07-31 | None |

Changelog link template: `https://docs.couchbase.com/server/__RELEASE_CYCLE__/release-notes/relnotes.html`

## Product details

- **addedAt**: 2021-10-18
- **category**: database
- **iconSlug**: couchbase
- **permalink**: /couchbase-server
- **versionCommand**: cat /opt/couchbase/VERSION.txt
- **releasePolicyLink**: <https://www.couchbase.com/support-policy/enterprise-software/>
- **eolColumn**: Full Maintenance

### Alternate urls

- /couchbase

### Identifiers

- **repology**: couchbase-server-community
- **purl**: `pkg:docker/library/couchbase`
- **purl**: `pkg:docker/couchbase/server`
- **cpe**: `cpe:2.3:a:couchbase:couchbase_server`
- **cpe**: `cpe:/a:couchbase:couchbase_server`

### Auto

- **methods**:
  - **couchbase-server**: <https://docs.couchbase.com/server>; **regex**: ^Release (?P\<version\>\\d+\\.\\d+(\\.\\d+)?) \\((?P\<date\>.+)\\)\$
  - release_table: <https://www.couchbase.com/support-policy/EOL/>; **disabled**: true; render_javascript: true; render_javascript_headless: false
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: ^Couchbase Server (?P\<value\>\[0-9.\]+)\$
      - **releaseDate**: General Availability
      - **eol**: End of Full Maintenance
  - **declare**: couchbase-server
    - **releases**:
      - **name**: 8.0; **releaseDate**: 2025-10-21
      - **name**: 7.6; **releaseDate**: 2024-03-25
      - **name**: 7.2; **releaseDate**: 2023-06-01
      - **name**: 7.1; **releaseDate**: 2022-05-10
      - **name**: 7.0; **releaseDate**: 2021-07-29
      - **name**: 6.6; **releaseDate**: 2020-08-12
      - **name**: 6.5; **releaseDate**: 2020-01-21
      - **name**: 6.0; **releaseDate**: 2018-10-31
      - **name**: 5.5; **releaseDate**: 2018-07-23
      - **name**: 5.0; **releaseDate**: 2017-10-26
      - **name**: 4.6; **releaseDate**: 2017-02-16
      - **name**: 4.5; **releaseDate**: 2016-06-27
      - **name**: 4.1; **releaseDate**: 2015-12-10
      - **name**: 4.0; **releaseDate**: 2015-10-06
      - **name**: 3.0; **releaseDate**: 2014-12-17
      - **name**: 2.1; **releaseDate**: 2013-06-26
