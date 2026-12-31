---
id: "eol-cakephp"
title: "CakePHP end-of-life and support dates"
aliases:
  - "CakePHP"
  - "cakephp"
  - "cake-php"
  - "cake"
eol:
  product: "cakephp"
  category: "framework"
---

# CakePHP end-of-life and support dates

> [CakePHP](https://cakephp.org/) is a free and open-source PHP web development framework. It
> follows the model–view–controller (MVC) approach and is written in PHP, modeled after the
> concepts of Ruby on Rails.

CakePHP follows [Semantic Versioning](https://book.cakephp.org/4.x/release-policy.html). From 3.x
onward, major versions have a codename:




Support and EOL policy for 1.x [was not clearly defined](https://stackoverflow.com/questions/20162089/cakephp-1-x-end-of-support-date).
2.x and 3.x support and EOL policies are documented on <https://github.com/cakephp/cakephp/wiki>.
From 3.x onward, [it seems](https://bakery.cakephp.org/2023/01/01/cakephp_3_end_of_life_3105_released.html)
only the last major release will be actively developed, and older major releases will receive
bugfixes for 24 months and security fixes for 36 months.

Minor releases also do hold significance for the CakePHP project: the last three minor versions of
the last major release cycle have security support.

## PHP Support




See [Version map](https://github.com/cakephp/cakephp/wiki#version-map).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | Active support ends | End of life | Latest version | Latest release date | Changelog | supportedPhpVersions | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5.4 | Chiffon | 2026-07-19 | No | No | 5.4.6 | 2026-12-20 | <https://github.com/cakephp/cakephp/releases/5.4.6> | 8.2 - 8.5 |  |
| 5.3 | Chiffon | 2026-01-09 | 2026-07-20 | No | 5.3.10 | 2026-12-20 | <https://github.com/cakephp/cakephp/releases/5.3.10> | 8.2 - 8.5 |  |
| 5.2 | Chiffon | 2025-03-29 | 2026-01-10 | No | 5.2.18 | 2026-12-20 | <https://github.com/cakephp/cakephp/releases/5.2.18> | 8.1 - 8.5 |  |
| 4.6 | Strawberry | 2025-03-22 | 2025-09-09 | No | 4.6.8 | 2026-12-20 | <https://github.com/cakephp/cakephp/releases/4.6.8> | 7.4 - 8.3 |  |
| 5.1 | Chiffon | 2024-09-13 | 2025-03-30 | 2026-07-19 | 5.1.10 | 2026-07-16 | <https://github.com/cakephp/cakephp/releases/5.1.10> | 8.1 - 8.5 | 500 |
| 4.5 | Strawberry | 2023-10-14 | 2025-03-23 | 2026-09-09 | 4.5.12 | 2026-07-14 | <https://github.com/cakephp/cakephp/releases/4.5.12> | 7.4 - 8.3 |  |
| 5.0 | Chiffon | 2023-09-09 | 2024-09-14 | 2026-01-09 | 5.0.11 | 2024-09-12 | <https://github.com/cakephp/cakephp/releases/5.0.11> | 8.1 - 8.3 | 500 |
| 4.4 | Strawberry | 2022-06-06 | 2023-10-15 | 2026-09-09 | 4.4.18 | 2023-09-22 | <https://github.com/cakephp/cakephp/releases/4.4.18> | 7.4 - 8.2 |  |
| 4.3 | Strawberry | 2021-10-23 | 2022-06-07 | 2026-09-09 | 4.3.11 | 2023-01-05 | <https://github.com/cakephp/cakephp/releases/4.3.11> | 7.2 - 8.1 |  |
| 3.10 | Red Velvet | 2021-06-19 | 2021-12-15 | 2022-12-15 | 3.10.5 | 2023-01-01 | <https://github.com/cakephp/cakephp/releases/3.10.5> | 5.6 - 7.4 |  |
| 4.2 | Strawberry | 2020-12-20 | 2021-10-24 | 2023-10-14 | 4.2.12 | 2023-01-06 | <https://github.com/cakephp/cakephp/releases/4.2.12> | 7.2 - 8.1 |  |
| 4.1 | Strawberry | 2020-07-04 | 2020-12-21 | Yes | 4.1.7 | 2020-12-12 | <https://github.com/cakephp/cakephp/releases/4.1.7> | 7.2 - 7.4 |  |
| 3.9 | Red Velvet | 2020-06-20 | 2021-06-20 | Yes | 3.9.10 | 2021-05-30 | <https://github.com/cakephp/cakephp/releases/3.9.10> | 5.6 - 7.4 |  |
| 4.0 | Strawberry | 2019-12-15 | 2020-07-05 | Yes | 4.0.10 | 2020-12-07 | <https://github.com/cakephp/cakephp/releases/4.0.10> | 7.2 - 7.4 |  |
| 3.8 | Red Velvet | 2019-06-26 | 2020-06-21 | Yes | 3.8.13 | 2020-06-19 | <https://github.com/cakephp/cakephp/releases/3.8.13> | 5.6 - 7.4 |  |
| 3.7 | Red Velvet | 2018-12-08 | 2019-06-27 | Yes | 3.7.9 | 2019-06-19 | <https://github.com/cakephp/cakephp/releases/3.7.9> | 5.6 - 7.4 |  |
| 3.6 | Red Velvet | 2018-04-14 | 2018-12-09 | Yes | 3.6.15 | 2019-04-23 | <https://github.com/cakephp/cakephp/releases/3.6.15> | 5.6 - 7.4 |  |
| 3.5 | Red Velvet | 2017-08-18 | 2018-04-15 | Yes | 3.5.18 | 2019-04-23 | <https://github.com/cakephp/cakephp/releases/3.5.18> | 5.6 - 7.4 |  |
| 2.10 |  | 2017-07-22 | 2020-12-15 | 2021-06-15 | 2.10.24 | 2020-12-15 | <https://github.com/cakephp/cakephp/releases/2.10.24> | 5.4 - 7.4 |  |
| 3.4 | Red Velvet | 2017-02-12 | 2017-08-19 | Yes | 3.4.14 | 2018-05-20 | <https://github.com/cakephp/cakephp/releases/3.4.14> | 5.6 - 7.4 |  |
| 2.9 |  | 2016-09-18 | Yes | Yes | 2.9.9 | 2017-05-25 | <https://github.com/cakephp/cakephp/releases/2.9.9> | 5.4 - 7.4 |  |
| 3.3 | Red Velvet | 2016-08-12 | 2017-02-13 | Yes | 3.3.16 | 2017-04-06 | <https://github.com/cakephp/cakephp/releases/3.3.16> | 5.5 - 7.4 |  |
| 2.8 |  | 2016-02-06 | Yes | Yes | 2.8.9 | 2016-09-18 | <https://github.com/cakephp/cakephp/releases/2.8.9> | 5.4 - 7.4 |  |
| 3.2 | Red Velvet | 2016-01-29 | 2016-08-13 | Yes | 3.2.14 | 2016-08-12 | <https://github.com/cakephp/cakephp/releases/3.2.14> | 5.5 - 7.4 |  |
| 3.1 | Red Velvet | 2015-09-19 | 2016-01-16 | 2017-02-13 | 3.1.14 | 2016-11-25 | <https://github.com/cakephp/cakephp/releases/3.1.14> | 5.4 - 7.4 |  |
| 2.7 |  | 2015-07-11 | Yes | Yes | 2.7.11 | 2016-03-13 | <https://github.com/cakephp/cakephp/releases/2.7.11> | 5.4 - 7.4 |  |
| 3.0 | Red Velvet | 2015-03-22 | 2015-09-20 | Yes | 3.0.19 | 2016-11-25 | <https://github.com/cakephp/cakephp/releases/3.0.19> | 5.4 - 7.4 |  |
| 2.6 |  | 2014-12-23 | Yes | Yes | 2.6.13 | 2016-03-13 | <https://github.com/cakephp/cakephp/releases/2.6.13> | 5.4 - 7.4 |  |
| 2.5 |  | 2014-05-12 | Yes | Yes | 2.5.9 | 2015-08-06 | <https://github.com/cakephp/cakephp/releases/2.5.9> | 5.4 - 7.4 |  |
| 2.4 |  | 2013-08-30 | Yes | Yes | 2.4.10 | 2014-05-17 | <https://github.com/cakephp/cakephp/releases/2.4.10> | 5.4 - 7.4 |  |
| 2.3 |  | 2013-01-28 | Yes | Yes | 2.3.10 | 2013-08-30 | <https://github.com/cakephp/cakephp/releases/2.3.10> | 5.4 - 7.4 |  |
| 2.2 |  | 2012-07-01 | Yes | Yes | 2.2.9 | 2013-07-17 | <https://github.com/cakephp/cakephp/releases/2.2.9> | 5.4 - 7.4 |  |
| 2.1 |  | 2012-03-04 | Yes | Yes | 2.1.5 | 2012-07-14 | <https://bakery.cakephp.org/2012/07/14/Security-Release-CakePHP-2-1-5-2-2-1.html> | 5.4 - 7.4 |  |
| 2.0 |  | 2011-10-16 | Yes | Yes | 2.0.6 | 2012-02-05 | <https://bakery.cakephp.org/2012/02/06/CakePHP-2-0-6-released.html> | 5.4 - 7.4 |  |
| 1.3 |  | 2010-04-25 | 2015-11-01 | 2015-11-01 | 1.3.21 | 2015-10-31 | <https://github.com/cakephp/cakephp/releases/1.3.21> |  |  |

Changelog link template: `https://github.com/cakephp/cakephp/releases/__LATEST__`

## Product details

- **addedAt**: 2022-10-11
- **category**: framework
- **tags**: php-runtime
- **iconSlug**: cakephp
- **permalink**: /cakephp
- **versionCommand**: php bin/cake.php version
- **releasePolicyLink**: <https://github.com/cakephp/cakephp/wiki>
- **eoasColumn**: true

### Alternate urls

- /cake-php
- /cake

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions; **link**: <https://github.com/cakephp/cakephp/wiki#version-map>

### Identifiers

- **purl**: `pkg:composer/cakephp/cakephp`
- **purl**: `pkg:github/cakephp/cakephp`
- **repology**: cakephp
- **cpe**: `cpe:/a:cakephp:cakephp`
- **cpe**: `cpe:2.3:a:cakephp:cakephp`
- **cpe**: `cpe:/a:cakefoundation:cakephp`
- **cpe**: `cpe:2.3:a:cakefoundation:cakephp`

### Auto

- **methods**:
  - **git**: <https://github.com/cakephp/cakephp.git>
