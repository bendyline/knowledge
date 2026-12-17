---
id: "eol-apache-hadoop"
title: "Apache Hadoop end-of-life and support dates"
aliases:
  - "Apache Hadoop"
  - "apache-hadoop"
  - "hadoop"
eol:
  product: "apache-hadoop"
  category: "database"
---

# Apache Hadoop end-of-life and support dates

> [The Apache Hadoop](https://hadoop.apache.org/) software library is a framework that allows for
> the distributed processing of large data sets across clusters of computers using simple
> programming models. It is designed to scale up from single servers to thousands of machines,
> each offering local computation and storage.

Apache Hadoop does not have a fixed release and support policy. All active and End-of-life release
lines are listed on <https://cwiki.apache.org/confluence/display/HADOOP/Hadoop+Active+Release+Lines>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 3.5 | 2026-04-02 | No | 3.5.0 | 2026-04-01 |  | <https://hadoop.apache.org/release/3.5.0.html> |
| 3.4 | 2024-03-17 | No | 3.4.3 | 2026-02-24 |  | <https://hadoop.apache.org/release/3.4.3.html> |
| 3.3 | 2020-07-15 | No | 3.3.6 | 2023-06-26 | 1500 | <https://hadoop.apache.org/release/3.3.6.html> |
| 2.10 | 2019-10-29 | No | 2.10.2 | 2022-05-31 | 2000 | <https://hadoop.apache.org/release/2.10.2.html> |
| 3.2 | 2019-01-21 | 2023-12-21 | 3.2.4 | 2022-07-22 |  | <https://hadoop.apache.org/release/3.2.4.html> |
| 3.1 | 2018-04-05 | 2020-08-18 | 3.1.4 | 2020-08-18 |  | <https://hadoop.apache.org/release/3.1.4.html> |
| 3.0 | 2017-12-18 | 2018-06-10 | 3.0.3 | 2018-06-10 |  | <https://hadoop.apache.org/release/3.0.3.html> |
| 2.9 | 2017-11-17 | 2018-11-20 | 2.9.2 | 2018-11-20 |  | <https://hadoop.apache.org/release/2.9.2.html> |
| 2.8 | 2017-03-24 | 2018-09-18 | 2.8.5 | 2018-09-18 |  | <https://hadoop.apache.org/release/2.8.5.html> |
| 2.7 | 2015-07-06 | 2018-07-18 | 2.7.7 | 2018-07-18 |  | <https://hadoop.apache.org/release/2.7.7.html> |
| 2.6 | 2014-11-30 | 2016-10-10 | 2.6.5 | 2016-10-10 |  | <https://hadoop.apache.org/release/2.6.5.html> |
| 2.5 | 2014-09-11 | 2015-11-19 | 2.5.2 | 2014-11-20 |  | <https://hadoop.apache.org/release/2.5.2.html> |
| 2.4 | 2014-04-10 | 2014-06-30 | 2.4.1 | 2014-06-30 |  | <https://hadoop.apache.org/release/2.4.1.html> |
| 2.3 | 2014-02-24 | 2014-02-24 | 2.3.0 | 2014-02-24 |  | <https://hadoop.apache.org/release/2.3.0.html> |
| 2.2 | 2013-10-16 | 2013-10-16 | 2.2.0 | 2013-10-16 |  | <https://hadoop.apache.org/release/2.2.0.html> |
| 1.2 | 2013-05-14 | 2013-08-04 | 1.2.1 | 2013-08-04 |  | <https://hadoop.apache.org/release/1.2.1.html> |
| 1.1 | 2012-10-15 | 2013-03-06 | 1.1.2 | 2013-03-06 |  | <https://hadoop.apache.org/release/1.1.2.html> |
| 1.0 | 2011-12-27 | 2012-10-12 | 1.0.4 | 2012-10-12 |  | <https://hadoop.apache.org/release/1.0.4.html> |

Changelog link template: `https://hadoop.apache.org/release/__LATEST__.html`

## Product details

- **addedAt**: 2023-09-24
- **category**: database
- **tags**: apache java-runtime
- **iconSlug**: apachehadoop
- **permalink**: /apache-hadoop
- **releasePolicyLink**: <https://cwiki.apache.org/confluence/spaces/HADOOP/pages/89071895/Hadoop+Active+Release+Lines>
- **eolColumn**: Support
- **versionCommand**: hadoop version

### Alternate urls

- /hadoop

### Identifiers

- **repology**: hadoop
- **cpe**: `cpe:/a:apache:hadoop`
- **cpe**: `cpe:2.3:a:apache:hadoop`
- **cpe**: `cpe:/a:cloudera:hadoop`
- **cpe**: `cpe:2.3:a:cloudera:hadoop`
- **purl**: `pkg:docker/apache/hadoop`
- **purl**: `pkg:github/apache/hadoop`
- **purl**: `pkg:maven/org.apache.hadoop/hadoop-core`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/hadoop.git>; **regex**: `^(rel\/)?release-(?P<major>[1-9][0-9]*)\.(?P<minor>[0-9]+)(\.(?P<patch>[0-9]+))?$`
