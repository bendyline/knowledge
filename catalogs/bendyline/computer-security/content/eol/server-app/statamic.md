---
id: "eol-statamic"
title: "Statamic end-of-life and support dates"
aliases:
  - "Statamic"
  - "statamic"
eol:
  product: "statamic"
  category: "server-app"
---

# Statamic end-of-life and support dates

> [Statamic](https://statamic.com/) is a modern and flexible content management system built on the [Laravel PHP framework](/laravel).
> It uses flat files for content storage, making it easy to version control.

Statamic and its other first-party packages follow [Semantic Versioning](https://semver.org/).
Major framework releases are released every year, following [Laravel's](/laravel) major releases by roughly a month.

For all Statamic releases, bug fixes are provided for at least 12 months and security fixes for at least 18 months.
For all first party addons, only the latest major release receives bug fixes.

## Laravel and PHP Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | supportedLaravelVersions | supportedPhpVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | 2026-01-28 | 2027-03-31 | 2027-12-31 | 6.44.3 | 2026-12-11 | 12-13 | 8.3-8.6 | <https://github.com/statamic/cms/blob/v6.44.3/CHANGELOG.md> |
| 5 | 2024-05-09 | 2026-03-31 | 2026-12-31 | 5.74.8 | 2026-12-11 | 10-12 | 8.2-8.4 | <https://github.com/statamic/cms/blob/v5.74.8/CHANGELOG.md> |
| 4 | 2023-05-09 | 2024-05-31 | 2024-09-30 | 4.58.3 | 2024-09-11 | 9-10 | 8.0-8.3 | <https://github.com/statamic/cms/blob/v4.58.3/CHANGELOG.md> |
| 3.4 | 2023-01-27 | 2023-01-31 | 2024-07-31 | 3.4.17 | 2024-01-25 | 8-9 | 7.4-8.1 | <https://github.com/statamic/cms/blob/v3.4.17/CHANGELOG.md> |
| 3.3 | 2022-03-14 | 2023-03-31 | 2023-09-30 | 3.3.68 | 2023-02-02 | 8-9 | 7.4-8.1 | <https://github.com/statamic/cms/blob/v3.3.68/CHANGELOG.md> |

Changelog link template: `https://github.com/statamic/cms/blob/v__LATEST__/CHANGELOG.md`

## Product details

- **addedAt**: 2025-08-08
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: statamic
- **permalink**: /statamic
- **versionCommand**: php please --version
- **releasePolicyLink**: <https://statamic.dev/knowledge-base/release-schedule-support-policy>
- **eoasColumn**: true

### Custom fields

- **name**: supportedLaravelVersions; **display**: api-only; **label**: Laravel; **description**: Supported Laravel versions; **link**: <https://statamic.dev/knowledge-base/release-schedule-support-policy>
- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions; **link**: <https://statamic.dev/knowledge-base/release-schedule-support-policy>

### Identifiers

- **purl**: `pkg:composer/statamic/cms`
- **purl**: `pkg:github/statamic/cms`
- **cpe**: `cpe:2.3:a:statamic:statamic`

### Auto

- **methods**:
  - **git**: <https://github.com/statamic/cms.git>
  - release_table: <https://statamic.dev/release-schedule-support-policy>; remove_if_undefined: releaseDate
    - **fields**:
      - **releaseCycle**:
        - **column**: Statamic
        - **regex**: `(?P<value>\d+(\.\d+)?).*`
      - **releaseDate**: Release
      - **eoas**: Bug Fixes Until
      - **eol**: Security Fixes Until
      - **supportedLaravelVersions**: Laravel
      - **supportedPhpVersions**: PHP
  - **declare**: statamic
    - **releases**:
      - **name**: 6; **releaseDate**: 2026-01-28
      - **name**: 5; **releaseDate**: 2024-05-09
      - **name**: 4; **releaseDate**: 2023-05-09
      - **name**: 3.4; **releaseDate**: 2023-01-27
      - **name**: 3.3; **releaseDate**: 2022-03-14
