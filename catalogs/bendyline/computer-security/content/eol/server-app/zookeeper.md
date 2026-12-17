---
id: "eol-zookeeper"
title: "Apache ZooKeeper end-of-life and support dates"
aliases:
  - "Apache ZooKeeper"
  - "zookeeper"
  - "apache_zookeeper"
  - "apache-zookeeper"
eol:
  product: "zookeeper"
  category: "server-app"
---

# Apache ZooKeeper end-of-life and support dates

> [Apache ZooKeeper](https://zookeeper.apache.org/) is an open-source server for highly reliable
> distributed coordination of cloud applications.

The Apache ZooKeeper community supports two release branches at a time: **stable** and **current**.
Once a new minor version is released, the stable version is expected to be decommissioned soon and
in approximately half a year will be announced as End-of-Life. During the half-year grace period,
only security and critical fixes are expected to be released for the version. After EoL is
announced, no further patches are provided by the community. All ZooKeeper releases will remain
accessible from the official Apache Archives.

No releases are scheduled in advance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 3.10 | 2026-11-24 | No | No | 3.10.0 | 2026-11-24 |
| 3.9 | 2023-07-19 | No | No | 3.9.7 | 2026-10-30 |
| 3.8 | 2022-02-25 | 2026-11-24 | 2027-05-24 | 3.8.8 | 2026-10-30 |
| 3.7 | 2021-03-17 | 2023-07-19 | 2024-01-19 | 3.7.2 | 2023-10-09 |
| 3.6 | 2020-02-25 | 2022-03-07 | 2022-12-30 | 3.6.4 | 2022-12-30 |
| 3.5 | 2019-05-03 | 2021-03-27 | 2022-06-01 | 3.5.10 | 2022-06-04 |
| 3.4 | 2011-11-23 | 2020-03-27 | 2020-06-01 | 3.4.14 | 2019-04-01 |

Changelog link template: `https://zookeeper.apache.org/doc/r{{"__LATEST__"}}/releasenotes.html`

## Product details

- **addedAt**: 2022-07-27
- **category**: server-app
- **tags**: apache java-runtime
- **permalink**: /zookeeper
- **releasePolicyLink**: <https://zookeeper.apache.org/releases/>
- **eoasColumn**: true

### Alternate urls

- /apache_zookeeper
- /apache-zookeeper

### Identifiers

- **repology**: zookeeper
- **purl**: `pkg:maven/org.apache.zookeeper/zookeeper`
- **purl**: `pkg:github/apache/zookeeper`
- **purl**: `pkg:docker/library/zookeeper`
- **purl**: `pkg:deb/debian/zookeeper`
- **cpe**: `cpe:2.3:a:apache:zookeeper`
- **cpe**: `cpe:/a:apache:zookeeper`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/zookeeper.git>; **regex**: `^release-(?P<major>\d+).(?P<minor>\d+).(?P<patch>\d{1,3})$`
