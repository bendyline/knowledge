---
id: "eol-drush"
title: "Drush end-of-life and support dates"
aliases:
  - "Drush"
  - "drush"
eol:
  product: "drush"
  category: "app"
---

# Drush end-of-life and support dates

> [Drush](https://www.drush.org/) is a command line shell and Unix scripting interface for Drupal.

## [PHP/Drupal Compatibility](https://www.drush.org/latest/install/)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | supportedPhpVersions | supportedDrupalVersions | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | 2026-12-23 | No | 15.0.1 | 2026-12-25 | 8.3+ | 11.5 - 12 |  | <https://github.com/drush-ops/drush/releases/tag/15.0.1> |
| 13 | 2024-08-02 | No | 13.8.1 | 2026-11-10 | 8.3+ | 10.2 - 11 |  | <https://github.com/drush-ops/drush/releases/tag/13.8.1> |
| 12 | 2023-06-03 | No | 12.5.3 | 2024-08-02 | 8.1+ | 10 | 1095 | <https://github.com/drush-ops/drush/releases/tag/12.5.3> |
| 11 | 2022-01-11 | 2023-11-30 | 11.6.0 | 2023-06-06 | 7.4+ | 9 - 10 |  | <https://github.com/drush-ops/drush/releases/tag/11.6.0> |
| 10 | 2019-10-31 | 2022-01-31 | 10.6.2 | 2021-12-15 | 7.1+ (not 8) | 8 - 9 |  | <https://github.com/drush-ops/drush/releases/tag/10.6.2> |
| 9 | 2018-01-24 | 2020-05-31 | 9.7.3 | 2021-03-22 | 5.6+ | 8 |  | <https://github.com/drush-ops/drush/releases/tag/9.7.3> |
| 8 | 2015-11-19 | 2025-01-31 | 8.5.0 | 2024-11-26 | 5.4.5+ | 6 - 8 |  | <https://github.com/drush-ops/drush/releases/tag/8.5.0> |
| 7 | 2015-05-20 | 2017-07-31 | 7.4.2 | 2022-03-25 | 5.3.0+ | 6 - 7 |  | <https://github.com/drush-ops/drush/releases/tag/7.4.2> |
| 6 | 2013-08-16 | 2015-12-31 | 6.7.0 | 2015-12-02 | 5.3.0+ | 6 - 7 |  | <https://github.com/drush-ops/drush/releases/tag/6.7.0> |
| 5 | 2012-03-23 | 2015-05-31 | 5.11.0 | 2014-05-22 | 5.2.0+ | 6 - 7 |  | <https://github.com/drush-ops/drush/releases/tag/5.11.0> |

Changelog link template: `https://github.com/drush-ops/drush/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2022-07-05
- **category**: app
- **tags**: php-runtime
- **iconSlug**: drupal
- **permalink**: /drush
- **versionCommand**: drush --version
- **releasePolicyLink**: <https://www.drush.org/latest/install/#drupal-compatibility>
- **eolColumn**: Support

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions; **link**: <https://www.drush.org/latest/install/>
- **name**: supportedDrupalVersions; **display**: api-only; **label**: Drupal; **description**: Supported Drupal versions; **link**: <https://www.drush.org/latest/install/>

### Identifiers

- **repology**: drush
- **purl**: `pkg:composer/drush/drush`
- **purl**: `pkg:github/drush-ops/drush`

### Auto

- **methods**:
  - **git**: <https://github.com/drush-ops/drush.git>
  - release_table: <https://www.drush.org/latest/install/>; render_javascript: true; header_selector: tbody tr\:nth-of-type(1)
    - **fields**:
      - **releaseCycle**:
        - **column**: Drush Version
        - **regex**: ^Drush (?P\<value\>\\d+).\*\$
        - regex_exclude: ^Drush 14.\*\$
      - **supportedPhpVersions**: PHP Version
      - **eol**: End Of Life
