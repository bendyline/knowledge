---
id: "eol-duckdb"
title: "DuckDB end-of-life and support dates"
aliases:
  - "DuckDB"
  - "duckdb"
eol:
  product: "duckdb"
  category: "database"
---

# DuckDB end-of-life and support dates

> [DuckDB](https://duckdb.org/) is an analytical in-process, serverless SQL database management system.

Starting with 1.4, every other DuckDB version is a Long-Term Support (LTS) release.
LTS releases are supported for one year.
Non-LTS releases become end-of-life once a newer release (LTS or not) is available.

[Commercial support by DuckDB Labs](https://ducklabs.com/) is also available for older LTS releases after their community support has expired.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | LTS | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.0 | Cinnamon Teal | 2026-10-21 | Yes | 2027-10-21 | 2.0.1 | 2026-11-20 | <https://github.com/duckdb/duckdb/releases/tag/v2.0.1> |
| 1.5 | Variegata | 2026-03-09 | Yes | 2027-03-01 | 1.5.6 | 2026-09-28 | <https://github.com/duckdb/duckdb/releases/tag/v1.5.6> |
| 1.4 | Andium | 2025-09-16 | Yes | 2026-11-17 | 1.4.5 | 2026-06-17 | <https://github.com/duckdb/duckdb/releases/tag/v1.4.5> |
| 1.3 | Ossivalis | 2025-05-21 |  | 2025-09-16 | 1.3.2 | 2025-07-08 | <https://github.com/duckdb/duckdb/releases/tag/v1.3.2> |
| 1.2 | Histrionicus | 2025-02-05 |  | 2025-05-21 | 1.2.2 | 2025-04-08 | <https://github.com/duckdb/duckdb/releases/tag/v1.2.2> |
| 1.1 | Eatoni | 2024-09-09 |  | 2025-02-05 | 1.1.3 | 2024-11-04 | <https://github.com/duckdb/duckdb/releases/tag/v1.1.3> |
| 1.0 | Nivis | 2024-06-03 |  | 2024-09-09 | 1.0.0 | 2024-06-03 | <https://github.com/duckdb/duckdb/releases/tag/v1.0.0> |

Changelog link template: `https://github.com/duckdb/duckdb/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-10-18
- **category**: database
- **iconSlug**: duckdb
- **permalink**: /duckdb
- **versionCommand**: duckdb -version
- **releasePolicyLink**: <https://duckdb.org/community_support>
- **eolColumn**: Support Status

### Identifiers

- **purl**: `pkg:github/duckdb/duckdb`
- **repology**: duckdb
- **cpe**: `cpe:2.3:a:duckdb:duckdb`

### Auto

- **methods**:
  - github_releases: duckdb/duckdb
