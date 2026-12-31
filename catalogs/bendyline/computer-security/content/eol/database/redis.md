---
id: "eol-redis"
title: "Redis end-of-life and support dates"
aliases:
  - "Redis"
  - "redis"
eol:
  product: "redis"
  category: "database"
---

# Redis end-of-life and support dates

> [Redis](https://redis.io/) is an in-memory data structure store, used
> as a database, cache and message broker. It supports data structures such as strings, hashes,
> lists, sets, sorted sets with range queries, bitmaps, hyperloglogs, geospatial indexes with radius
> queries and streams. Redis has built-in replication, Lua scripting, LRU eviction, transactions and
> different levels of on-disk persistence, and provides high availability via
> [Redis Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/) and automatic partitioning with
> [Redis Cluster](https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/).

A new major version is planned for release once a year. Generally, every major release is followed
by a minor version after six months. The latest stable release is always fully supported and
maintained.

Two additional versions receive maintenance only, meaning that only fixes for critical bugs and
major security issues are committed and released as patches:

- The previous minor version of the latest stable release.
- The previous stable major release.

Open Source Redis releases are subject to the following licenses:

- Version 7.2.x and prior releases are subject to BSDv3.
- Versions 7.4.x to 7.8.x are subject to your choice of RSALv2 or SSPLv1; and
- Version 8.0.x and subsequent releases are subject to the tri-license RSALv2/SSPLv1/AGPLv3 at your option.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 8.12 | 2026-11-22 | No | No | 8.12.2 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.12/00-RELEASENOTES> |
| 8.10 | 2026-07-29 | 2026-11-22 | No | 8.10.5 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.10/00-RELEASENOTES> |
| 8.8 | 2026-05-25 | 2026-07-29 | 2027-01-29 | 8.8.6 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.8/00-RELEASENOTES> |
| 8.6 | 2026-02-11 | 2026-05-25 | 2026-11-25 | 8.6.10 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.6/00-RELEASENOTES> |
| 8.4 | 2025-11-18 | 2026-02-11 | 2026-08-10 | 8.4.10 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.4/00-RELEASENOTES> |
| 8.2 | 2025-08-04 | 2025-11-18 | 2030-09-01 | 8.2.13 | 2026-12-08 | <https://raw.githubusercontent.com/redis/redis/8.2/00-RELEASENOTES> |
| 8.0 | 2025-05-02 | 2025-08-04 | 2026-12-01 | 8.0.6 | 2026-02-22 | <https://raw.githubusercontent.com/redis/redis/8.0/00-RELEASENOTES> |
| 7.4 | 2024-07-29 | 2025-05-02 | 2029-12-01 | 7.4.12 | 2026-10-26 | <https://raw.githubusercontent.com/redis/redis/7.4/00-RELEASENOTES> |
| 7.2 | 2023-08-15 | 2024-07-29 | 2029-12-01 | 7.2.17 | 2026-10-26 | <https://raw.githubusercontent.com/redis/redis/7.2/00-RELEASENOTES> |
| 7.0 | 2022-04-27 | 2023-08-15 | 2024-07-29 | 7.0.15 | 2024-01-09 | <https://raw.githubusercontent.com/redis/redis/7.0/00-RELEASENOTES> |
| 6.2 | 2021-02-22 | 2022-04-27 | 2027-04-01 | 6.2.24 | 2026-08-17 | <https://raw.githubusercontent.com/redis/redis/6.2/00-RELEASENOTES> |
| 6.0 | 2020-04-30 | 2021-02-22 | 2022-05-31 | 6.0.20 | 2023-07-10 | <https://raw.githubusercontent.com/redis/redis/6.0/00-RELEASENOTES> |
| 5.0 | 2018-10-17 | 2020-04-30 | 2022-04-27 | 5.0.14 | 2021-10-04 | <https://raw.githubusercontent.com/redis/redis/5.0/00-RELEASENOTES> |

Changelog link template: `https://raw.githubusercontent.com/redis/redis/__RELEASE_CYCLE__/00-RELEASENOTES`

## Product details

- **addedAt**: 2019-05-30
- **category**: database
- **iconSlug**: redis
- **permalink**: /redis
- **versionCommand**: redis-server --version
- **releasePolicyLink**: <https://redis.io/docs/latest/operate/oss_and_stack/install/version-mgmt/>
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:generic/redis`
- **purl**: `pkg:deb/ubuntu/redis`
- **purl**: `pkg:deb/debian/redis`
- **purl**: `pkg:rpm/amzn/redis`
- **purl**: `pkg:rpm/redhat/redis`
- **purl**: `pkg:rpm/centos/redis`
- **purl**: `pkg:docker/library/redis`
- **purl**: `pkg:docker/redislabs/redis`
- **purl**: `pkg:docker/bitnami/redis`
- **purl**: `pkg:docker/circleci/redis`
- **purl**: `pkg:docker/cimg/redis`
- **purl**: `pkg:docker/ubuntu/redis`
- **purl**: `pkg:brew/redis/redis`
- **purl**: `pkg:github/redis/redis`
- **repology**: redis
- **cpe**: `cpe:2.3:a:redis:redis`

### Auto

- **methods**:
  - **git**: <https://github.com/redis/redis.git>
  - release_table: <https://redis.io/docs/latest/operate/oss_and_stack/install/version-mgmt/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^Redis (?P\<value\>\\d+\\.\\d+)\$
      - **eol**: EOL Date
