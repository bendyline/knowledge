---
id: "eol-typo3"
title: "TYPO3 end-of-life and support dates"
aliases:
  - "TYPO3"
  - "typo3"
eol:
  product: "typo3"
  category: "server-app"
---

# TYPO3 end-of-life and support dates

> [TYPO3](https://typo3.org/) is a free and open-source content management system written in PHP.

## Extended Long Term Support (ELTS)

[Extended Long-Term Support (ELTS)](https://typo3.com/services/extended-support-elts) is the
commercial offer with up to four additional years of support (the fourth year is reserved for TYPO3 Partners).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Extended Long Term Support | Latest version | Latest release date | supportedPhpVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | 2025-11-25 |  | 2027-12-31 | 2029-06-30 | 2032-06-30 | 14.3.14 | 2026-12-15 | 8.2 - 8.5 | <https://get.typo3.org/release-notes/14.3.14> |
| 13 | 2024-01-30 |  | 2026-06-30 | 2027-12-31 | 2030-12-31 | 13.4.42 | 2026-12-15 | 8.2 - 8.5 | <https://get.typo3.org/release-notes/13.4.42> |
| 12 | 2022-10-04 |  | 2024-10-31 | 2026-04-30 | 2030-04-30 | 12.4.53 | 2026-12-15 | 8.1 - 8.4 | <https://get.typo3.org/release-notes/12.4.53> |
| 11 | 2020-12-22 | 2021-10-05 | 2023-03-31 | 2024-10-31 | 2028-10-31 | 11.5.58 | 2026-12-15 | 7.4.1 - 8.3 | <https://get.typo3.org/release-notes/11.5.58> |
| 10 | 2019-07-23 | 2020-04-07 | 2021-10-31 | 2023-04-30 | 2027-04-30 | 10.4.64 | 2026-12-15 | 7.2 - 7.4 | <https://get.typo3.org/release-notes/10.4.64> |
| 9 | 2017-12-12 |  | 2020-04-30 | 2021-09-30 | 2025-09-30 | 9.5.55 | 2025-09-09 | 7.2 - 8.1 | <https://get.typo3.org/release-notes/9.5.55> |
| 8 | 2016-03-22 |  | 2018-09-30 | 2020-03-31 | 2024-03-31 | 8.7.58 | 2024-02-14 | 7.0 - 7.4 | <https://get.typo3.org/release-notes/8.7.58> |
| 7 | 2014-12-02 |  | 2017-04-01 | 2018-11-27 | 2022-11-30 | 7.6.58 | 2022-09-12 | 5.5 - 7.3 | <https://get.typo3.org/release-notes/7.6.58> |
| 6 | 2012-11-27 |  | Yes | 2017-04-04 | 2021-03-31 | 6.2.57 | 2021-03-16 |  | <https://get.typo3.org/release-notes/6.2.57> |
| 4 | 2006-04-07 |  | Yes | 2012-11-27 | 2015-11-27 | 4.7.20 | 2014-10-22 |  | <https://get.typo3.org/release-notes/4.7.20> |

Changelog link template: `https://get.typo3.org/release-notes/__LATEST__`

## Product details

- **addedAt**: 2022-09-09
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: typo3
- **permalink**: /typo3
- **releasePolicyLink**: <https://get.typo3.org/>
- **eoasColumn**: true
- **eoesColumn**: Extended Long Term Support

### Custom fields

- **name**: supportedPhpVersions; **display**: after-release-column; **label**: PHP; **description**: Supported PHP versions

### Identifiers

- **repology**: typo3
- **purl**: `pkg:composer/typo3/cms`
- **cpe**: `cpe:2.3:a:typo3:typo3`

### Auto

- **methods**:
  - json_versions: <https://get.typo3.org/api/v1/release/>; **selector**: `$[*]`; **name**: version; **date**: date
  - json_releases: <https://get.typo3.org/api/v1/release/>; **selector**: `$[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.version`
        - **regex**: `^(?P<value>\d+)\.0\.0$`
      - **releaseDate**:
        - **selector**: `$.date`
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
  - json_releases: <https://get.typo3.org/api/v1/major/>; **selector**: `$[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.version`
        - **regex**:
          - `^(?P<value>(?:[7-9]|[1-9]\d+))\.0$`
          - `^(?P<value>6)\.2$`
          - `^(?P<value>4)\.7$`
      - **eol**:
        - **selector**: `$.maintained_until`
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
      - **eoes**:
        - **selector**: `$.elts_until`
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
