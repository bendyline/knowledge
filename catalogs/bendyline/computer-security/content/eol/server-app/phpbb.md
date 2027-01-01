---
id: "eol-phpbb"
title: "phpBB end-of-life and support dates"
aliases:
  - "phpBB"
  - "phpbb"
eol:
  product: "phpbb"
  category: "server-app"
---

# phpBB end-of-life and support dates

> [phpBB](https://www.phpbb.com/) is an open-source forum software written in PHP.

phpBB [follows semantic versioning](https://area51.phpbb.com/docs/dev/master/development/processes.html#target-versions).
The support policy is not clearly defined, but it seems only the latest minor release sees active
development and gets bug and security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3.3 | 2020-01-06 | No | No | 3.3.20 | 2026-12-12 | <https://www.phpbb.com/community/viewtopic.php?t=2661607> | 500 |
| 3.2 | 2017-01-07 | 2019-05-01 | 2019-11-01 | 3.2.11 | 2020-11-04 |  |  |
| 3.1 | 2014-10-28 | 2017-06-01 | 2018-11-01 | 3.1.12 | 2018-01-07 |  |  |
| 3.0 | 2007-12-12 | 2015-05-01 | 2015-11-01 | 3.0.14 | 2015-05-03 |  |  |

## Product details

- **addedAt**: 2023-06-11
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: phpbb
- **permalink**: /phpbb
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:github/phpbb/phpbb`
- **repology**: phpbb
- **cpe**: `cpe:/a:phpbb:phpbb`
- **cpe**: `cpe:2.3:a:phpbb:phpbb`

### Auto

- **methods**:
  - **git**: <https://github.com/phpbb/phpbb.git>; **regex**: `^release-(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
