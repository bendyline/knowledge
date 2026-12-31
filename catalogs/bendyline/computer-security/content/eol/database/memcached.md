---
id: "eol-memcached"
title: "Memcached end-of-life and support dates"
aliases:
  - "Memcached"
  - "memcached"
eol:
  product: "memcached"
  category: "database"
---

# Memcached end-of-life and support dates

> [Memcached](https://www.memcached.org/) is a free and open source, high-performance, distributed
> memory object caching system, generic in nature, but intended for use in speeding up dynamic web
> applications by alleviating database load. Memcached is an in-memory key-value store for small
> chunks of arbitrary data (strings, objects) from results of database calls, API calls, or page
> rendering.

Memcached is community-supported and doesn't have a clearly defined release and support policy.
[Based on the latest releases](https://github.com/memcached/memcached/wiki/ReleaseNotes), it
appears that only the latest release is supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 1.6 | 2020-03-08 | No | 1.6.47 | 2026-12-12 |
| 1.5 | 2017-07-21 | 2020-03-09 | 1.5.22 | 2020-02-01 |
| 1.4 | 2009-07-09 | 2017-07-21 | 1.4.39 | 2017-07-04 |

Changelog link template: `https://github.com/memcached/memcached/wiki/ReleaseNotes{{'__LATEST__'|replace:'.',''}}`

## Product details

- **addedAt**: 2023-12-26
- **category**: database
- **permalink**: /memcached
- **versionCommand**: memcached -h

### Identifiers

- **purl**: `pkg:generic/memcached`
- **purl**: `pkg:deb/ubuntu/memcached`
- **purl**: `pkg:deb/debian/memcached`
- **purl**: `pkg:rpm/amzn/memcached`
- **purl**: `pkg:rpm/redhat/memcached`
- **purl**: `pkg:rpm/centos/memcached`
- **purl**: `pkg:docker/library/memcached`
- **purl**: `pkg:github/memcached/memcached`
- **repology**: memcached
- **cpe**: `cpe:2.3:a:memcached:memcached`

### Auto

- **methods**:
  - **git**: <https://github.com/memcached/memcached.git>
