---
id: "eol-phpmyadmin"
title: "phpMyAdmin end-of-life and support dates"
aliases:
  - "phpMyAdmin"
  - "phpmyadmin"
eol:
  product: "phpmyadmin"
  category: "server-app"
---

# phpMyAdmin end-of-life and support dates

> [PHPMyAdmin](https://www.phpmyadmin.net/) is a free software tool written in PHP, intended to
> handle the administration of MySQL over the Web. phpMyAdmin supports a wide range of operations on
> MySQL and MariaDB.

Only the last release is usually supported. LTS branches are also maintained (security fixes only)
to support older PHP versions.

## Compatibility Matrix

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog | supportedPhpVersions | supportedMysqlMariadbVersions | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5.2 | 2022-05-11 |  | No | No | 5.2.3 | 2025-10-07 |  | `>=7.2` | `>=5.5` | 545 |
| 5.1 | 2021-02-24 |  | 2022-05-11 | 2022-05-11 | 5.1.4 | 2022-05-11 |  | `>=7.1` | `>=5.5` |  |
| 5.0 | 2019-12-26 |  | 2021-02-24 | 2021-02-24 | 5.0.4 | 2020-10-15 |  | `>=7.1` | `>=5.5` |  |
| 4.9 | 2019-06-04 | Yes | 2019-12-31 | No | 4.9.11 | 2023-02-07 |  | \>=5.5, \<=7.4 | `>=5.5` | 1460 |
| 4.8 | 2018-04-07 |  | 2019-06-04 | 2019-06-04 | 4.8.5 | 2019-01-25 |  | \>=5.5, \<=7.2 | `>=5.5` |  |
| 4.7 | 2017-03-29 |  | 2018-04-07 | 2018-04-07 | 4.7.9 | 2018-03-05 |  | \>=5.5, \<=7.1 | `>=5.5` |  |
| 4.6 | 2016-03-17 |  | 2017-04-01 | 2017-04-01 | 4.6.6 | 2017-01-23 |  | \>=5.5, \<=7.1 | `>=5.5` |  |
| 4.5 | 2015-09-23 |  | 2016-04-01 | 2016-04-01 | 4.5.5.1 | 2016-02-29 | <https://www.phpmyadmin.net/files/4.5.5.1/> | \>=5.5, \<=7.0 | `>=5.5` |  |
| 4.4 | 2015-04-01 |  | 2016-10-01 | 2016-10-01 | 4.4.15.10 | 2017-01-23 | <https://www.phpmyadmin.net/files/4.4.15.10/> | \>=5.3, \<=7.0 | `>=5.5` |  |
| 4.3 | 2014-12-05 |  | 2015-10-01 | 2015-10-01 | 4.3.13.3 | 2015-09-09 | <https://www.phpmyadmin.net/files/4.3.13.3/> | \>=5.3, \<=5.6 | `>=5.5` |  |
| 4.2 | 2014-05-08 |  | 2015-07-01 | 2015-07-01 | 4.2.13.3 | 2015-05-13 | <https://www.phpmyadmin.net/files/4.2.13.3/> | \>=5.3, \<=5.6 | `>=5.5` |  |
| 4.1 | 2013-12-11 |  | 2015-01-01 | 2015-01-01 | 4.1.14.8 | 2014-12-03 | <https://www.phpmyadmin.net/files/4.1.14.8/> | \>=5.3, \<=5.6 | `>=5.5` |  |
| 4.0 | 2013-05-03 | Yes | 2013-12-31 | 2017-04-01 | 4.0.10.20 | 2017-03-28 | <https://www.phpmyadmin.net/files/4.0.10.20/> | \>=5.2, \<=5.4 | `>=5` |  |

Changelog link template: `https://github.com/phpmyadmin/phpmyadmin/blob/QA_{{'__RELEASE_CYCLE__'|replace:'.','_'}}/ChangeLog`

## Product details

- **addedAt**: 2022-12-28
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: phpmyadmin
- **permalink**: /phpmyadmin
- **releasePolicyLink**: <https://www.phpmyadmin.net/downloads/#versions>
- **eoasColumn**: true

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions
- **name**: supportedMysqlMariadbVersions; **display**: api-only; **label**: MySQL/MariaDB; **description**: Supported MySQL/MariaDB versions

### Auto

- **methods**:
  - **git**: <https://github.com/phpmyadmin/phpmyadmin.git>; **regex**: `^RELEASE_(?P<major>\d+)_(?P<minor>\d+)_(?P<patch>\d+)(_(?P<tiny>\d+))?$`

### Identifiers

- **repology**: phpmyadmin
- **purl**: `pkg:apk/alpine/phpmyadmin`
- **purl**: `pkg:composer/phpmyadmin/phpmyadmin`
- **purl**: `pkg:deb/debian/phpmyadmin`
- **purl**: `pkg:deb/ubuntu/phpmyadmin`
- **purl**: `pkg:github/phpmyadmin/phpmyadmin`
- **purl**: `pkg:rpm/redhat/phpmyadmin`
- **purl**: `pkg:rpm/centos/phpmyadmin`
- **purl**: `pkg:docker/library/phpmyadmin`
- **cpe**: `cpe:2.3:a:phpmyadmin:phpmyadmin`
