---
id: "eol-kirby"
title: "Kirby end-of-life and support dates"
aliases:
  - "Kirby"
  - "kirby"
  - "getkirby"
eol:
  product: "kirby"
  category: "server-app"
---

# Kirby end-of-life and support dates

> [Kirby CMS](https://getkirby.com) is a flat-file content management system written in PHP.

As of Version 4 Kirby CMS will follow semantic-versioning. A minor version will be actively
supported for two more years after the release of the next minor version.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | End of life | Latest version | Latest release date | Changelog | supportedPhpVersions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | (empty string) | 2026-11-24 | 2029-11-24 | 6.0.4 | 2026-12-22 | <https://github.com/getkirby/kirby/releases/tag/6.0.4> | 8.3 - 8.6 |
| 5 | (empty string) | 2025-06-24 | 2028-06-24 | 5.6.4 | 2026-11-18 | <https://github.com/getkirby/kirby/releases/tag/5.6.4> | 8.2 - 8.4 |
| 3.10 | (empty string) | 2023-12-19 | 2025-11-27 | 3.10.1.2 | 2025-05-05 | <https://github.com/getkirby/kirby/releases/tag/3.10.1.2> | 8.1 - 8.3 |
| 4 | A new era | 2023-11-28 | 2026-11-28 | 4.9.8 | 2026-11-16 | <https://github.com/getkirby/kirby/releases/tag/4.9.8> | 8.1 - 8.4 |
| 3.9 | Brookesia | 2023-01-17 | 2025-11-27 | 3.9.8.3 | 2025-05-05 | <https://github.com/getkirby/kirby/releases/tag/3.9.8.3> | 8.0 - 8.2 |
| 3.8 | Rhampholeon | 2022-10-06 | 2025-01-16 | 3.8.4.4 | 2024-08-24 | <https://github.com/getkirby/kirby/releases/tag/3.8.4.4> | 8.0 - 8.1 |
| 3.7 | Kinyongia | 2022-06-27 | 2024-10-05 | 3.7.5.5 | 2024-08-24 | <https://github.com/getkirby/kirby/releases/tag/3.7.5.5> | 7.4 - 8.1 |
| 3.6 | Jungle Calumma | 2021-11-16 | 2024-06-26 | 3.6.6.6 | 2024-08-24 | <https://github.com/getkirby/kirby/releases/tag/3.6.6.6> | 7.4 - 8.1 |
| 3.5 | Calumma | 2020-12-15 | 2023-11-15 | 3.5.8.4 | 2023-08-10 | <https://github.com/getkirby/kirby/releases/tag/3.5.8.4> | 7.3 - 8.0 |
| 3.4 | Furcifer | 2020-07-07 | 2021-11-16 | 3.4.5 | 2020-12-01 | <https://github.com/getkirby/kirby/releases/tag/3.4.5> | 7.2 - 7.4 |
| 3.3 | Trioceros | 2019-11-05 | 2021-11-16 | 3.3.6 | 2020-04-27 | <https://github.com/getkirby/kirby/releases/tag/3.3.6> | 7.1 - 7.4 |
| 3.2 | Archaius | 2019-06-25 | 2021-11-16 | 3.2.5 | 2019-09-24 | <https://github.com/getkirby/kirby/releases/tag/3.2.5> | 7.1 - 7.3 |
| 3.1 | Chamaeleo | 2019-03-19 | 2021-11-16 | 3.1.4 | 2019-05-21 | <https://github.com/getkirby/kirby/releases/tag/3.1.4> | 7.1 - 7.3 |
| 3.0 |  | 2019-01-15 | 2021-11-16 | 3.0.3 | 2019-03-05 | <https://github.com/getkirby/kirby/releases/tag/3.0.3> | 7.1 - 7.3 |
| 2.5 |  | 2017-06-20 | 2021-01-01 | 2.5.14 | 2020-12-01 | None |  |
| 2.4 |  | 2016-11-03 | 2021-01-01 | 2.4.2 | 2017-10-13 | None |  |
| 2.3 |  | 2016-05-17 | 2021-01-01 | 2.3.3 | 2017-10-31 | None |  |
| 2.2 |  | 2015-11-17 | 2021-01-01 | 2.2.3 | 2015-12-09 | None |  |
| 2.1 |  | 2015-05-19 | 2021-01-01 | 2.1.1 | 2015-08-11 | None |  |
| 2.0 |  | 2014-10-07 | 2021-01-01 | 2.0.6 | 2015-01-15 | None |  |
| 1.1 |  | 2012-06-19 | 2016-02-01 | 1.1.2 | 2013-02-04 | None |  |
| 1.0 |  | 2012-01-09 | 2016-02-01 | 1.0.9 | 2012-04-20 | None |  |

Changelog link template: `https://github.com/getkirby/kirby/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2023-06-26
- **category**: server-app
- **iconSlug**: kirby
- **permalink**: /kirby
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_\{% if '\_\_CODENAME\_\_' != '' %\} (\_\_CODENAME\_\_)\{% endif %\}

### Alternate urls

- /getkirby

### Custom fields

- **name**: supportedPhpVersions; **display**: after-release-column; **label**: Supported PHP; **description**: Supported PHP versions range; **link**: <https://getkirby.com/docs/reference/system/requirements#php-version-support-history>

### Identifiers

- **purl**: `pkg:github/getkirby/kirby`
- **cpe**: `cpe:/a:getkirby:kirby`
- **cpe**: `cpe:2.3:a:getkirby:kirby`

### Auto

- **methods**:
  - **git**: <https://github.com/getkirby/kirby.git>
