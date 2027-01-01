---
id: "eol-tarantool"
title: "Tarantool end-of-life and support dates"
aliases:
  - "Tarantool"
  - "tarantool"
eol:
  product: "tarantool"
  category: "database"
---

# Tarantool end-of-life and support dates

> [Tarantool](https://www.tarantool.io/) is an open source (BSD-2 clause licensed), in-memory
> computing platform consisting of a database and an application server. It includes a heavily
> optimized Lua interpreter, cooperative multitasking and non-blocking IO, persistent queues,
> sharding, and MySQL/PostgreSQL support.

A release cycle reaches the end of life (EOL) when the last release in the series is published.
Unsupported releases are documented as [Unsupported Versions](https://www.tarantool.io/en/doc/latest/release/eos_versions/).

2.11 is the long-term support (LTS) release with four years of maintenance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 3.10 | 2026-12-23 |  | No | 3.10.0 | 2026-12-23 | <https://github.com/tarantool/tarantool/releases/tag/3.10.0> |
| 3.9 | 2026-10-23 |  | No | 3.9.1 | 2026-12-23 | <https://github.com/tarantool/tarantool/releases/tag/3.9.1> |
| 3.8 | 2026-07-10 |  | No | 3.8.3 | 2026-12-23 | <https://github.com/tarantool/tarantool/releases/tag/3.8.3> |
| 3.7 | 2026-04-22 |  | No | 3.7.2 | 2026-10-23 | <https://github.com/tarantool/tarantool/releases/tag/3.7.2> |
| 3.6 | 2025-12-12 |  | No | 3.6.4 | 2026-07-09 | <https://github.com/tarantool/tarantool/releases/tag/3.6.4> |
| 3.5 | 2025-08-27 |  | No | 3.5.2 | 2026-05-25 | <https://github.com/tarantool/tarantool/releases/tag/3.5.2> |
| 3.4 | 2025-04-14 |  | 2027-04-14 | 3.4.2 | 2025-11-21 | <https://github.com/tarantool/tarantool/releases/tag/3.4.2> |
| 3.3 | 2024-11-29 |  | 2026-11-29 | 3.3.5 | 2026-05-25 | <https://github.com/tarantool/tarantool/releases/tag/3.3.5> |
| 3.2 | 2024-08-26 |  | 2026-08-26 | 3.2.4 | 2026-05-25 | <https://github.com/tarantool/tarantool/releases/tag/3.2.4> |
| 3.1 | 2024-04-16 |  | 2024-08-26 | 3.1.2 | 2024-08-26 | <https://github.com/tarantool/tarantool/releases/tag/3.1.2> |
| 3.0 | 2023-12-26 |  | 2024-04-16 | 3.0.2 | 2024-04-16 | <https://github.com/tarantool/tarantool/releases/tag/3.0.2> |
| 2.11 | 2023-05-24 | Yes | 2027-05-24 | 2.11.11 | 2026-11-19 | <https://github.com/tarantool/tarantool/releases/tag/2.11.11> |
| 2.10 | 2022-05-22 |  | 2023-09-14 | 2.10.8 | 2023-09-14 | <https://github.com/tarantool/tarantool/releases/tag/2.10.8> |
| 2.8 | 2020-12-30 |  | 2022-04-25 | 2.8.4 | 2022-04-25 | <https://github.com/tarantool/tarantool/releases/tag/2.8.4> |
| 2.7 | 2020-10-23 |  | 2021-08-19 | 2.7.3 | 2021-08-19 | <https://github.com/tarantool/tarantool/releases/tag/2.7.3> |
| 2.6 | 2020-07-17 |  | 2021-04-21 | 2.6.3 | 2021-04-21 | <https://github.com/tarantool/tarantool/releases/tag/2.6.3> |
| 2.5 | 2020-04-20 |  | 2020-12-30 | 2.5.3 | 2020-12-30 | <https://github.com/tarantool/tarantool/releases/tag/2.5.3> |
| 2.4 | 2020-01-10 |  | 2020-10-23 | 2.4.3 | 2020-10-23 | <https://github.com/tarantool/tarantool/releases/tag/2.4.3> |
| 2.3 | 2019-08-02 |  | 2020-07-17 | 2.3.3 | 2020-07-17 | <https://github.com/tarantool/tarantool/releases/tag/2.3.3> |
| 2.2 | 2019-03-22 |  | 2020-04-20 | 2.2.3 | 2020-04-20 | <https://github.com/tarantool/tarantool/releases/tag/2.2.3> |
| 1.10 | 2018-03-07 | Yes | 2023-05-24 | 1.10.15 | 2023-02-20 | <https://github.com/tarantool/tarantool/releases/tag/1.10.15> |

Changelog link template: `https://github.com/tarantool/tarantool/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2022-03-21
- **category**: database
- **permalink**: /tarantool
- **versionCommand**: \$ tarantool --version
- **releasePolicyLink**: <https://www.tarantool.io/en/doc/latest/release/policy/>
- **eolColumn**: Support Status

### Identifiers

- **purl**: `pkg:github/tarantool/tarantool`
- **repology**: tarantool
- **cpe**: `cpe:/a:tarantool:tarantool`
- **cpe**: `cpe:2.3:a:tarantool:tarantool`

### Auto

- **methods**:
  - **git**: <https://github.com/tarantool/tarantool.git>
  - release_table: <https://www.tarantool.io/en/doc/latest/release/#release-table>
    - **fields**:
      - **releaseCycle**: Series
      - **releaseDate**: First release date
      - **eol**:
        - **column**: End of life
        - **regex**: ^(?P\<value\>\[A-Z\]\[a-z\]+ \\d\{1,2\}, \\d\{4\})\$
