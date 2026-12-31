---
id: "eol-hbase"
title: "Apache HBase end-of-life and support dates"
aliases:
  - "Apache HBase"
  - "hbase"
  - "apache_hbase"
  - "apache-hbase"
eol:
  product: "hbase"
  category: "database"
---

# Apache HBase end-of-life and support dates

> [Apache HBase](https://hbase.apache.org/) is an open-source non-relational distributed database
> modeled after Google's Bigtable and written in Java. It's useful for random, real-time read/write
> access to Big Data. The project's goal is the hosting of huge tables — billions of rows X
> millions of columns — atop clusters of commodity hardware.

{: .note }
> Starting with version 3.0.0, the requirement has been updated to JDK 17. Support for JDK 8 and JDK 11 has been dropped.

You must pick a supported release of Hadoop as per the [compatibility matrix](https://hbase.apache.org/docs/configuration/basic-prerequisites#hadoop).

No releases are scheduled in advance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Service Status | Latest version | Latest release date | Changelog | outOfOrder |
| --- | --- | --- | --- | --- | --- | --- |
| 3.0 | 2026-08-05 | No | 3.0.1 | 2026-12-21 | <https://github.com/apache/hbase/releases/tag/rel%2F3.0.0> |  |
| 2.6 | 2024-05-17 | No | 2.6.7 | 2026-10-01 | <https://github.com/apache/hbase/blob/rel/2.6.7/RELEASENOTES.md> |  |
| 2.5 | 2022-08-31 | No | 2.5.16 | 2026-10-01 | <https://github.com/apache/hbase/blob/rel/2.5.16/RELEASENOTES.md> |  |
| 2.4 | 2020-12-15 | 2025-05-25 | 2.4.18 | 2024-05-25 | <https://github.com/apache/hbase/blob/rel/2.4.18/RELEASENOTES.md> |  |
| 2.3 | 2020-07-13 | 2021-10-19 | 2.3.7 | 2021-10-19 | <https://github.com/apache/hbase/blob/rel/2.3.7/RELEASENOTES.md> |  |
| 1.7 | 2021-06-12 | 2022-08-09 | 1.7.2 | 2022-08-09 | <https://github.com/apache/hbase/blob/rel/1.7.2/CHANGES.txt> | Yes |
| 2.2 | 2019-07-25 | 2021-04-19 | 2.2.7 | 2021-04-19 | <https://github.com/apache/hbase/blob/rel/2.2.7/RELEASENOTES.md> |  |

Changelog link template: `https://github.com/apache/hbase/blob/rel/__LATEST__/RELEASENOTES.md`

## Product details

- **addedAt**: 2022-07-27
- **category**: database
- **tags**: apache java-runtime
- **iconSlug**: apachehbase
- **permalink**: /hbase
- **releasePolicyLink**: <https://hbase.apache.org/downloads>
- **eolColumn**: Service Status

### Alternate urls

- /apache_hbase
- /apache-hbase

### Identifiers

- **purl**: `pkg:github/apache/hbase`
- **repology**: hbase
- **cpe**: `cpe:/a:apache:hbase`
- **cpe**: `cpe:2.3:a:apache:hbase`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/hbase.git>; **regex**: `^rel\/(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(\.(?P<tiny>\d+))?$`
