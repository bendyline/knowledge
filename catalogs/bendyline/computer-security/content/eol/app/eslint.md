---
id: "eol-eslint"
title: "ESLint end-of-life and support dates"
aliases:
  - "ESLint"
  - "eslint"
eol:
  product: "eslint"
  category: "app"
---

# ESLint end-of-life and support dates

> [ESLint](https://eslint.org/) is a popular static code analysis tool used to identify problematic patterns found in
> JavaScript code. It is highly configurable and supports a wide range of plugins that extend its basic functionality,
> allowing developers to write cleaner, more consistent code aligned with their standards.

ESLint only actively supports the latest version with new features, bug fixes, and security updates. When a new major
version is released, the previous major version enters in a maintenance phase and only receives critical bug and
security fixes for 6 months.

Commercial support is available for current versions through ESLint's partner [Tidelift](https://tidelift.com/funding/github/npm/eslint) and EOL release lines
through ESLint's partner [HeroDevs](https://www.herodevs.com/support/eslint-nes).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Support | Maintenance Support | Extended Long Term Support | Latest version | Latest release date | eoesProvider | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 2026-02-06 | No | No | No | 10.17.0 | 2026-12-11 | Tidelift | <https://github.com/eslint/eslint/releases/tag/v10.17.0> |
| 9 | 2024-04-05 | 2025-11-14 | 2026-08-06 | No | 9.39.5 | 2026-07-10 | Tidelift | <https://github.com/eslint/eslint/releases/tag/v9.39.5> |
| 8 | 2021-10-09 | 2024-04-05 | 2024-10-05 | No | 8.57.1 | 2024-09-16 | HeroDevs | <https://github.com/eslint/eslint/releases/tag/v8.57.1> |
| 7 | 2020-05-08 | 2021-10-09 | 2022-04-09 |  | 7.32.0 | 2021-07-30 |  | <https://github.com/eslint/eslint/releases/tag/v7.32.0> |
| 6 | 2019-06-21 | 2020-05-08 | 2020-11-08 |  | 6.8.0 | 2019-12-20 |  | <https://github.com/eslint/eslint/releases/tag/v6.8.0> |
| 5 | 2018-06-22 | 2019-06-21 | 2019-12-21 |  | 5.16.0 | 2019-03-30 |  | <https://github.com/eslint/eslint/releases/tag/v5.16.0> |
| 4 | 2017-06-11 | 2018-06-22 | 2018-12-22 |  | 4.19.1 | 2018-03-22 |  | <https://github.com/eslint/eslint/releases/tag/v4.19.1> |
| 3 | 2016-07-01 | 2017-06-11 | 2017-12-11 |  | 3.19.0 | 2017-03-31 |  | <https://github.com/eslint/eslint/releases/tag/v3.19.0> |
| 2 | 2016-02-12 | 2016-07-01 | 2017-01-01 |  | 2.13.1 | 2016-06-20 |  | <https://github.com/eslint/eslint/releases/tag/v2.13.1> |
| 1 | 2015-07-31 | 2016-02-12 | 2016-08-12 |  | 1.10.3 | 2015-12-01 |  | <https://github.com/eslint/eslint/releases/tag/v1.10.3> |

Changelog link template: `https://github.com/eslint/eslint/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-01-02
- **category**: app
- **tags**: build-tool javascript-runtime herodevs linux-foundation
- **iconSlug**: eslint
- **permalink**: /eslint
- **releasePolicyLink**: <https://eslint.org/version-support/>
- **eoasColumn**: Active Support
- **eolColumn**: Maintenance Support
- **eoesColumn**: Extended Long Term Support

### Custom fields

- **name**: eoesProvider; **display**: api-only; **label**: Extended Support Provider; **description**: Companies that provide extended EOL support for eslint.

### Identifiers

- **repology**: eslint
- **purl**: `pkg:github/eslint/eslint`
- **purl**: `pkg:npm/eslint`
- **cpe**: `cpe:/a:openjsf:eslint`
- **cpe**: `cpe:2.3:a:openjsf:eslint`

### Auto

- **methods**:
  - **npm**: eslint
  - release_table: <https://eslint.org/version-support/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release Line
        - **regex**: `^v(?P<value>\d+)\.`
      - **releaseDate**: First Release
      - **eol**: EOL Start
