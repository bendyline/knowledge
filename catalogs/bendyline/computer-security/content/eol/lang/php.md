---
id: "eol-php"
title: "PHP end-of-life and support dates"
aliases:
  - "PHP"
  - "php"
eol:
  product: "php"
  category: "lang"
---

# PHP end-of-life and support dates

> [PHP](https://www.php.net/): Hypertext Preprocessor (or simply PHP) is a general-purpose
> programming language originally designed for web development.

Each release branch of PHP is fully supported for two years from its initial stable release.
During this period, bugs and security issues that have been reported are fixed and are released in
regular point releases.

After this two-year period of active support, each branch is then supported for an additional two years
for critical security issues only. Releases during this period are made on an as-needed basis:
there may be multiple point releases, or none, depending on the number of reports.

The PHP Release Cycle was [extended in March 2024](https://wiki.php.net/rfc/release_cycle_update)
from 3 to 4 years: 2 years of bug fixes, and 2 years of security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 8.6 | 2026-11-19 | 2028-12-31 | 2030-12-31 | 8.6.0 | 2026-11-19 |
| 8.5 | 2025-11-20 | 2027-12-31 | 2029-12-31 | 8.5.13 | 2026-11-19 |
| 8.4 | 2024-11-21 | 2026-12-31 | 2028-12-31 | 8.4.28 | 2026-11-19 |
| 8.3 | 2023-11-23 | 2025-12-31 | 2027-12-31 | 8.3.37 | 2026-11-19 |
| 8.2 | 2022-12-08 | 2024-12-31 | 2026-12-31 | 8.2.36 | 2026-11-19 |
| 8.1 | 2021-11-25 | 2023-11-25 | 2025-12-31 | 8.1.34 | 2025-12-18 |
| 8.0 | 2020-11-26 | 2022-11-26 | 2023-11-26 | 8.0.30 | 2023-08-03 |
| 7.4 | 2019-11-28 | 2021-11-28 | 2022-11-28 | 7.4.33 | 2022-11-03 |
| 7.3 | 2018-12-06 | 2020-12-06 | 2021-12-06 | 7.3.33 | 2021-11-18 |
| 7.2 | 2017-11-30 | 2019-11-30 | 2020-11-30 | 7.2.34 | 2020-10-01 |
| 7.1 | 2016-12-01 | 2018-12-01 | 2019-12-01 | 7.1.33 | 2019-10-24 |
| 7.0 | 2015-12-03 | 2018-01-04 | 2019-01-10 | 7.0.33 | 2019-01-10 |
| 5.6 | 2014-08-28 | 2017-01-19 | 2018-12-31 | 5.6.40 | 2019-01-10 |
| 5.5 | 2013-06-20 | 2015-07-10 | 2016-07-21 | 5.5.38 | 2016-07-21 |
| 5.4 | 2012-03-01 | 2014-09-14 | 2015-09-14 | 5.4.45 | 2015-09-03 |
| 5.3 | 2009-06-30 | 2011-06-30 | 2014-08-14 | 5.3.29 | 2014-08-14 |
| 5.2 | 2006-11-02 | 2008-11-02 | 2011-01-06 | 5.2.17 | 2011-01-06 |
| 5.1 | 2005-11-24 | 2006-08-24 | 2006-08-24 | 5.1.6 | 2006-08-24 |
| 4.4 | 2005-07-11 | 2007-12-31 | 2008-08-07 | 4.4.9 | 2008-08-07 |
| 5.0 | 2004-07-13 | 2005-09-05 | 2005-09-05 | 5.0.5 | 2005-09-05 |
| 4.3 | 2002-12-27 | 2005-03-31 | 2005-03-31 | 4.3.11 | 2005-03-31 |
| 4.2 | 2002-04-22 | 2002-09-06 | 2002-09-06 | 4.2.3 | 2002-09-06 |
| 4.1 | 2001-12-10 | 2002-03-12 | 2002-03-12 | 4.1.2 | 2002-03-12 |
| 4.0 | 2000-05-22 | 2001-06-23 | 2001-06-23 | 4.0.6 | 2001-06-23 |

Changelog link template: `https://www.php.net/ChangeLog-{{'__LATEST__'|split:'.'|first}}.php#__LATEST__`

## Product details

- **addedAt**: 2019-05-27
- **category**: lang
- **iconSlug**: php
- **permalink**: /php
- **versionCommand**: php --version
- **releasePolicyLink**: <https://www.php.net/supported-versions.php>
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:deb/ubuntu/php`
- **purl**: `pkg:deb/debian/php`
- **purl**: `pkg:generic/php`
- **purl**: `pkg:generic/php-cli`
- **purl**: `pkg:generic/php-fpm`
- **repology**: php
- **cpe**: `cpe:2.3:a:php:php`
- **cpe**: `cpe:/a:php:php`

### Auto

- **methods**:
  - **php**: <https://www.php.net/releases/index.php?json&max=-1>
