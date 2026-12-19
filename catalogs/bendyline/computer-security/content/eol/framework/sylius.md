---
id: "eol-sylius"
title: "Sylius end-of-life and support dates"
aliases:
  - "Sylius"
  - "sylius"
eol:
  product: "sylius"
  category: "framework"
---

# Sylius end-of-life and support dates

> [Sylius](https://sylius.com/) is an open-source e-commerce framework built on top of Symfony.
> It provides a flexible platform for building custom online stores and B2B/B2C commerce solutions.

Sylius follows [semantic versioning](https://semver.org). Patch releases are typically published every
3-6 weeks, minor releases every 3-6 months, and major releases every 2-3 years. The release cycle is
loosely time-based, with release dates depending on the scope of the release and team capacity.

There are two phases of support for each minor release:
a maintenance phase, with bug fixes and security fixes, and a security phase, with only security fixes.
New minor releases may drop support for unsupported PHP versions.

Support dates are documented [on the Sylius release cycle page](https://docs.sylius.com/public/open-source/release-cycle).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.3 | 2026-09-28 |  | 2027-06-30 | 2027-12-31 | 2.3.5 | 2026-12-17 | <https://github.com/Sylius/Sylius/releases/tag/v2.3.5> |
| 2.2 | 2025-12-17 |  | 2027-12-31 | 2028-12-31 | 2.2.15 | 2026-12-17 | <https://github.com/Sylius/Sylius/releases/tag/v2.2.15> |
| 2.1 | 2025-06-04 |  | 2026-03-31 | 2026-09-30 | 2.1.18 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v2.1.18> |
| 2.0 | 2024-11-12 |  | 2025-08-31 | 2026-02-28 | 2.0.19 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v2.0.19> |
| 1.14 | 2024-11-12 | Yes | 2025-12-31 | 2026-12-31 | 1.14.23 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.14.23> |
| 1.13 | 2024-04-23 |  | 2025-01-31 | 2025-04-30 | 1.13.18 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.13.18> |
| 1.12 | 2022-10-31 |  | 2024-06-30 | 2024-12-31 | 1.12.26 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.12.26> |
| 1.11 | 2022-02-14 |  | 2023-01-31 | 2023-10-31 | 1.11.19 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.11.19> |
| 1.10 | 2021-06-29 |  | 2022-05-14 | 2023-01-14 | 1.10.18 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.10.18> |
| 1.9 | 2021-03-01 |  | 2021-11-01 | 2022-07-01 | 1.9.14 | 2026-12-08 | <https://github.com/Sylius/Sylius/releases/tag/v1.9.14> |
| 1.8 | 2020-09-14 |  | 2021-05-14 | 2022-01-14 | 1.8.12 | 2021-04-22 | <https://github.com/Sylius/Sylius/releases/tag/v1.8.12> |

Changelog link template: `https://github.com/Sylius/Sylius/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-09-05
- **category**: framework
- **tags**: php-runtime
- **permalink**: /sylius
- **versionCommand**: composer show sylius/sylius \| grep versions
- **eoasColumn**: true

### Identifiers

- **cpe**: `cpe:2.3:a:sylius:sylius`
- **cpe**: `cpe:/a:sylius:sylius`
- **purl**: `pkg:composer/sylius/sylius`
- **purl**: `pkg:github/sylius/sylius`

### Auto

- **methods**:
  - **git**: <https://github.com/Sylius/Sylius.git>
  - release_table: <https://docs.sylius.com/public/open-source/release-cycle.md>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^(?P\<value\>\\d+\\.\\d+)(?: \\(LTS\\))?\$
      - **releaseDate**: Release date
      - **eoas**: End of maintenance
      - **eol**: End of support
