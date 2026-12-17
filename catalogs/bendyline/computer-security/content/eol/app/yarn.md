---
id: "eol-yarn"
title: "Yarn end-of-life and support dates"
aliases:
  - "Yarn"
  - "yarn"
eol:
  product: "yarn"
  category: "app"
---

# Yarn end-of-life and support dates

> [Yarn](https://yarnpkg.com/) is a modern package manager for the JavaScript ecosystem. It offers
> extensibility via plugins, and a Plug and Play strategy that supports various frameworks and tools.

Yarn's support and EOL policy are not clearly defined.

Yarn Classic (v1) [entered maintenance mode in January 2020](https://dev.to/arcanis/introducing-yarn-2-4eh1#what-will-happen-to-the-legacy-codebase)
and will eventually reach end-of-life. It is highly recommended to
[Migrate](https://yarnpkg.com/migration/overview) to the latest version. Yarn
Classic only receives critical and security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | 2023-10-22 | No | 4.19.0 | 2026-11-21 | <https://github.com/yarnpkg/berry/releases/tag/%40yarnpkg%2Fcli%2F4.19.0> |  |
| 3 | 2021-07-26 | 2024-12-04 | 3.8.7 | 2024-12-04 | <https://github.com/yarnpkg/berry/releases/tag/%40yarnpkg%2Fcli%2F3.8.7> |  |
| 2 | 2020-07-09 | 2021-09-06 | 2.4.3 | 2021-09-06 | <https://github.com/yarnpkg/berry/releases/tag/%40yarnpkg%2Fcli%2F2.4.3> |  |
| 1 | 2017-09-05 | No | 1.22.22 | 2024-03-09 | <https://github.com/yarnpkg/yarn/releases/tag/v1.22.22> | 1460 |

Changelog link template: `https://github.com/yarnpkg/berry/releases/tag/%40yarnpkg%2Fcli%2F__LATEST__`

## Product details

- **addedAt**: 2023-07-14
- **category**: app
- **tags**: build-tool javascript-runtime
- **iconSlug**: yarn
- **permalink**: /yarn
- **versionCommand**: yarn --version

### Identifiers

- **purl**: `pkg:github/yarnpkg/berry`
- **purl**: `pkg:github/yarnpkg/yarn`
- **purl**: `pkg:npm/yarn`
- **repology**: yarn
- **cpe**: `cpe:2.3:a:yarnpkg:yarn`
- **cpe**: `cpe:/a:yarnpkg:yarn`

### Auto

- **methods**:
  - **npm**: yarn
  - **npm**: @yarnpkg/cli
