---
id: "eol-nuxt"
title: "Nuxt end-of-life and support dates"
aliases:
  - "Nuxt"
  - "nuxt"
eol:
  product: "nuxt"
  category: "framework"
---

# Nuxt end-of-life and support dates

> [Nuxt](https://nuxt.com/) is a free and open-source framework with an intuitive and extendable way
> to create type-safe, performant and production-grade full-stack web applications and websites with Vue.js.

Nuxt follows [Semantic Versioning](https://semver.org/).
The roadmap plans for a major release every year, with an expectation of patch releases every week or so and minor releases every month or so.
Each major version is supported for a minimum of six months after the release of the next major version, and upgrade paths are guaranteed
between every consecutive major release.

Minor and Patch releases should never contain breaking changes except for features marked as _experimental_.
Maintenance Support includes bug and security fixes.

All supported versions should run on [all currently supported Node.js](/nodejs) releases.

Commercial security support for Nuxt 2 is available through the [HeroDevs Never-Ending Support](https://www.herodevs.com/never-ending-support) initiative.
For more information, see [Nuxt v2](https://v2.nuxt.com/lts) docs.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Development | Maintenance Support | Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 2025-07-16 | No | No |  | 4.7.1 | 2026-11-30 | <https://github.com/nuxt/nuxt/releases/tag/v4.7.1> |
| 3 | 2022-11-16 | 2025-07-16 | 2026-07-31 |  | 3.21.11 | 2026-08-05 | <https://github.com/nuxt/nuxt/releases/tag/v3.21.11> |
| 2 | 2018-09-21 | 2022-11-16 | 2024-06-30 | No | 2.18.1 | 2024-06-28 | <https://github.com/nuxt/nuxt/releases/tag/v2.18.1> |
| 1 | 2018-01-08 | 2018-09-21 | 2019-09-21 |  | 1.4.5 | 2018-11-27 | <https://github.com/nuxt/nuxt/releases/tag/v1.4.5> |

Changelog link template: `https://github.com/nuxt/nuxt/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-03-31
- **category**: framework
- **tags**: javascript-runtime herodevs
- **iconSlug**: nuxt
- **permalink**: /nuxt
- **versionCommand**: npm list nuxt
- **releasePolicyLink**: <https://nuxt.com/docs/community/roadmap>
- **eoasColumn**: Active Development
- **eolColumn**: Maintenance Support
- **eoesColumn**: Commercial Support

### Identifiers

- **cpe**: `cpe:/a:nuxt:framework`
- **cpe**: `cpe:2.3:a:nuxt:framework`
- **purl**: `pkg:npm/nuxt`
- **purl**: `pkg:github/nuxt/nuxt`

### Auto

- **methods**:
  - **npm**: nuxt
  - release_table: <https://nuxt.com/docs/community/roadmap>; render_javascript: true; render_javascript_wait_for: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+)\.x.*$`
      - **releaseDate**: Initial release
      - **eol**:
        - **column**: End Of Life
        - **regex**: `^(?P<value>\d+-\d+-\d+).*$`
