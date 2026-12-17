---
id: "eol-sqlite"
title: "SQLite end-of-life and support dates"
aliases:
  - "SQLite"
  - "sqlite"
  - "sqlite3"
eol:
  product: "sqlite"
  category: "database"
---

# SQLite end-of-life and support dates

> SQLite is an in-process library that implements a self-contained, serverless, zero-configuration,
> transactional SQL database engine. The code for SQLite is in the public domain and is thus free
> for use for any purpose, commercial or private.

SQLite follows [semantic versioning](https://semver.org) since [3.9.0](https://www.sqlite.org/versionnumbers.html).
Only the latest version is supported, but [various professional support options](https://www.sqlite.org/prosupport.html)
are available. The most notable one is the [Technical Support](https://sqlite.org/com/tech.html)
which gives access to support for any version of SQLite up to a year old.

Developers made a pledge to [_support SQLite through the year 2050_](https://www.sqlite.org/lts.html).
This doesn't mean they are supporting [all SQLite releases](https://www.sqlite.org/chronology.html);
it means they plan as if they will be supporting SQLite until 2050.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support Status | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 3 | 2004-09-18 | No | 3.55.0 | 2026-12-07 |
| 2 | 2001-09-28 | 2004-09-18 | 2.8.17 | 2005-12-19 |
| 1 | 2000-08-17 | 2001-09-28 | 1.0.32 | 2001-07-23 |

Changelog link template: `https://www.sqlite.org/changes.html#version_{{'__LATEST__'|replace:'.','_'}}`

## Product details

- **addedAt**: 2023-02-14
- **category**: database
- **iconSlug**: sqlite
- **permalink**: /sqlite
- **versionCommand**: sqlite3 --version
- **releasePolicyLink**: <https://www.sqlite.org/support.html>
- **eolColumn**: Support Status

### Alternate urls

- /sqlite3

### Identifiers

- **repology**: sqlite
- **purl**: `pkg:generic/sqlite`
- **purl**: `pkg:apk/alpine/sqlite`
- **purl**: `pkg:github/sqlite/sqlite`
- **cpe**: `cpe:2.3:a:sqlite:sqlite`

### Auto

- **methods**:
  - **git**: <https://github.com/sqlite/sqlite.git>; **regex**: `^version-(?P<major>\d+)\.(?P<minor>\d+)(\.(?P<patch>\d+))?$`
