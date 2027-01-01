---
id: "eol-robo"
title: "Robo end-of-life and support dates"
aliases:
  - "Robo"
  - "robo"
eol:
  product: "robo"
  category: "framework"
---

# Robo end-of-life and support dates

> [Robo](https://robo.li/) is a task runner written in PHP.

Supported releases are documented on <https://github.com/consolidation/robo#branches>.
All versions are roughly compatible; the breaking changes introduced at each major version are
fairly minor, and typically only affect classes that are not used by most clients.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | supportedPHPVersions | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5 | 2024-04-17 | No | No | 5.2.4 | 2026-11-20 | 8.2 - 8.5 |  |
| 4 | 2022-04-21 | No | No | 4.0.6 | 2023-04-30 | 8.0 - 8.3 | 1460 |
| 3 | 2021-02-21 | Yes | Yes | 3.0.12 | 2023-04-30 | 7.1 - 8.1 |  |
| 2 | 2019-10-29 | Yes | Yes | 2.2.2 | 2020-12-18 | 7.1 - 7.4 |  |
| 1 | 2016-10-13 | Yes | Yes | 1.5.0 | 2021-10-07 | 5.5 - 7.4 |  |

## Product details

- **addedAt**: 2024-03-14
- **category**: framework
- **tags**: php-runtime
- **permalink**: /robo
- **versionCommand**: robo --version
- **eoasColumn**: true
- **staleReleaseThresholdDays**: 1270

### Custom fields

- **name**: supportedPHPVersions; **display**: after-release-column; **label**: PHP versions; **description**: Supported PHP versions range; **link**: <https://github.com/consolidation/robo/blob/5.x/README.md>

### Auto

- **methods**:
  - **git**: <https://github.com/consolidation/robo.git>
  - release_table: <https://collected.press/github/consolidation/robo/README.md>
    - **fields**:
      - **releaseCycle**:
        - **column**: Branch
        - **regex**: `^(?P<value>\d+)\.x$`
      - **supportedPHPVersions**: PHP Versions

### Identifiers

- **repology**: robo
- **purl**: `pkg:composer/consolidation/robo`
- **purl**: `pkg:github/consolidation/robo`
