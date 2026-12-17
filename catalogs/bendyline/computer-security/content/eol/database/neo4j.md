---
id: "eol-neo4j"
title: "Neo4j end-of-life and support dates"
aliases:
  - "Neo4j"
  - "neo4j"
eol:
  product: "neo4j"
  category: "database"
---

# Neo4j end-of-life and support dates

> [Neo4j](https://neo4j.com/) is a high-performance graph database with a friendly query language and ACID transactions.

Neo4j follows [Calendar Versioning](https://calver.org/) ([semver](https://semver.org) before January 2025)
It has separate policies for different versions.

### [Latest Support Terms](https://neo4j.com/terms/support-terms/) for 5.x and above

Only the latest minor version is supported.
A LTS release is supported until a separate published End-of-Life date.

This page tracks End-of-Life as per the Neo4j Enterprise Edition.
Support or fixes are [not guaranteed for the Community Edition](https://support.neo4j.com/s/article/115013134648-Neo4j-Supported-Versions).
AuraDB, the hosted offering by Neo4j, is automatically updated, and support is available depending on the plan.

A high-level overview of different Neo4j editions:

| Edition | Details | Feature | Support |
| --- | --- | --- | --- |
| Community (Free) | On-premise | Single-node, no clustering | Community Support |
| Enterprise | On-premise | Clustering, hot-backups, monitoring | ??? |
| AuraDB Free | Cloud-only | GCP only, Limits on node and relationship counts | Community Support |
| AuraDB Professional | Cloud-only | GCP only, 1GB-64GB (RAM) | Support Portal, no SLA |
| AuraDB Enterprise | Cloud-only | AWS, Azure, GCP. 4GB-384GB (RAM) | Premium ticket-based support, with SLA |

### [Version 4.x and below](https://neo4j.com/terms/support-terms-pre-neo4j-5/)

Each minor release is supported for 18 months from the GA date, except for the final minor release (currently 4.4), which is supported for 36 months.

## References

- [Neo4j Supported Versions](https://support.neo4j.com/s/article/115013134648-Neo4j-Supported-Versions)
- [Features in various AuraDB Editions](https://neo4j.com/docs/aura/auradb/)
- [Support differences in AuraDB Editions](https://neo4j.com/docs/aura/auradb/support/)
- [Calendar Versioning](https://neo4j.com/docs/upgrade-migration-guide/current/#_version_numbers)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2026.11 | 2026-12-10 |  | No | 2026.11.0 | 2026-12-08 |  |
| 2026.10 | 2026-11-06 |  | 2026-12-10 | 2026.10.2 | 2026-11-02 |  |
| 2026.09 | 2026-09-21 |  | 2026-10-20 | 2026.09.0 | 2026-09-16 |  |
| 2026.08 | 2026-09-10 |  | 2026-09-21 | 2026.08.1 | 2026-09-07 |  |
| 2026.07 | 2026-08-05 |  | 2026-09-10 | 2026.07.1 | 2026-08-06 |  |
| 2026.06 | 2026-07-08 |  | 2026-07-30 | 2026.06.0 | 2026-07-02 |  |
| 2026.05 | 2026-05-28 |  | 2026-07-08 | 2026.05.0 | 2026-05-26 |  |
| 2026.04 | 2026-04-23 |  | 2026-05-28 | 2026.04.0 | 2026-04-22 |  |
| 2026.03 | 2026-04-02 |  | 2026-04-23 | 2026.03.1 | 2026-04-01 |  |
| 2026.02 | 2026-03-20 |  | 2026-04-02 | 2026.02.3 | 2026-03-18 |  |
| 2026.01 | 2026-02-10 |  | 2026-03-06 | 2026.01.4 | 2026-02-04 |  |
| 2025.12 | 2026-01-16 |  | 2026-02-03 | 2025.12.1 | 2026-01-14 |  |
| 2025.11 | 2025-12-19 |  | 2026-01-16 | 2025.11.2 | 2025-12-18 |  |
| 2025.10 | 2025-10-30 |  | 2025-12-19 | 2025.10.1 | 2025-10-23 |  |
| 2025.09 | 2025-09-29 |  | 2025-10-30 | 2025.09.0 | 2025-09-18 |  |
| 2025.08 | 2025-08-27 |  | 2025-09-29 | 2025.08.0 | 2025-08-15 |  |
| 2025.07 | 2025-07-31 |  | 2025-08-15 | 2025.07.1 | 2025-08-01 |  |
| 2025.06 | 2025-07-02 |  | 2025-07-31 | 2025.06.2 | 2025-07-11 |  |
| 2025.05 | 2025-06-03 |  | 2025-07-02 | 2025.05.1 | 2025-06-19 |  |
| 2025.04 | 2025-04-30 |  | 2025-06-03 | 2025.04.0 | 2025-04-17 |  |
| 2025.03 | 2025-03-27 |  | 2025-04-30 | 2025.03.0 | 2025-03-20 |  |
| 2025.02 | 2025-02-27 |  | 2025-03-27 | 2025.02.0 | 2025-02-24 |  |
| 2025.01 | 2025-02-06 |  | 2025-02-27 | 2025.01.0 | 2025-02-04 |  |
| 5.26 | 2024-12-06 | Yes | 2028-06-06 | 5.26.35 | 2026-12-07 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.25 | 2024-10-31 |  | 2024-12-06 | 5.25.1 | 2024-10-30 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.24 | 2024-09-27 |  | 2024-10-31 | 5.24.2 | 2024-10-10 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.23 | 2024-08-22 |  | 2024-09-27 | 5.23.0 | 2024-08-27 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.22 | 2024-07-24 |  | 2024-08-22 | 5.22.0 | 2024-07-11 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.21 | 2024-06-28 |  | 2024-07-24 | 5.21.2 | 2024-07-02 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.20 | 2024-05-23 |  | 2024-06-28 | 5.20.0 | 2024-05-31 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.19 | 2024-04-12 |  | 2024-05-23 | 5.19.0 | 2024-04-12 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.18 | 2024-03-13 |  | 2024-04-12 | 5.18.1 | 2024-03-18 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.17 | 2024-02-23 |  | 2024-03-13 | 5.17.0 | 2024-02-23 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.16 | 2024-01-22 |  | 2024-02-23 | 5.16.0 | 2024-01-22 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.15 | 2023-12-15 |  | 2024-01-22 | 5.15.0 | 2023-12-15 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.14 | 2023-11-24 |  | 2023-12-15 | 5.14.0 | 2023-11-24 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.13 | 2023-10-23 |  | 2023-11-24 | 5.13.0 | 2023-10-23 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.12 | 2023-09-15 |  | 2023-10-23 | 5.12.0 | 2023-09-14 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.11 | 2023-08-14 |  | 2023-09-14 | 5.11.0 | 2023-08-15 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.10 | 2023-07-19 |  | 2023-08-15 | 5.10.0 | 2023-07-19 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.9 | 2023-06-15 |  | 2023-07-19 | 5.9.0 | 2023-06-14 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.8 | 2023-05-16 |  | 2023-06-15 | 5.8.0 | 2023-05-16 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.7 | 2023-04-20 |  | 2023-05-16 | 5.7.0 | 2023-04-20 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.6 | 2023-03-24 |  | 2023-04-20 | 5.6.0 | 2023-03-24 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.5 | 2023-02-16 |  | 2023-03-24 | 5.5.0 | 2023-02-16 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.4 | 2023-01-26 |  | 2023-02-16 | 5.4.0 | 2023-01-26 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.3 | 2022-12-15 |  | 2023-01-26 | 5.3.0 | 2022-12-15 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.2 | 2022-11-21 |  | 2022-12-15 | 5.2.0 | 2022-11-21 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 5.1 | 2022-10-24 |  | 2022-11-21 | 5.1.0 | 2022-10-21 | <https://neo4j.com/release-notes/database/neo4j-5/> |
| 4.4 | 2021-12-02 | Yes | 2025-11-30 | 4.4.48 | 2026-02-03 |  |
| 4.3 | 2021-06-17 |  | 2022-12-16 | 4.3.23 | 2022-12-21 |  |
| 4.2 | 2020-11-17 |  | 2022-05-16 | 4.2.19 | 2022-08-11 |  |
| 4.1 | 2020-06-23 |  | 2021-12-22 | 4.1.12 | 2022-08-11 |  |
| 4.0 | 2020-01-15 |  | 2021-07-14 | 4.0.12 | 2021-07-06 |  |
| 3.5 | 2018-11-29 |  | 2022-05-27 | 3.5.35 | 2022-08-11 |  |
| 3.4 | 2018-05-17 |  | 2020-03-31 | 3.4.18 | 2020-04-29 |  |
| 3.3 | 2017-10-24 |  | 2019-04-28 | 3.3.9 | 2018-11-02 |  |
| 3.2 | 2017-05-11 |  | 2018-11-30 | 3.2.14 | 2019-02-26 |  |
| 3.1 | 2016-12-13 |  | 2018-06-13 | 3.1.9 | 2018-06-05 |  |
| 3.0 | 2016-04-16 |  | 2017-10-31 | 3.0.12 | 2017-10-03 |  |
| 2.3 | 2015-10-21 |  | 2017-04-21 | 2.3.12 | 2017-12-12 |  |
| 2.2 | 2015-03-25 |  | 2016-09-25 | 2.2.10 | 2016-06-16 |  |
| 2.1 | 2014-05-29 |  | 2015-11-29 | 2.1.8 | 2015-04-01 |  |
| 2.0 | 2013-12-11 |  | 2015-06-11 | 2.0.5 | 2015-04-30 |  |
| 1.9 | 2013-05-21 |  | 2014-11-21 | 1.9.9 | 2014-10-13 |  |
| 1.8 | 2012-09-28 |  | 2014-03-28 | 1.8.3 | 2013-06-26 |  |
| 1.7 | 2012-04-18 |  | 2013-10-18 | 1.7.2 | 2012-11-21 | None |
| 1.6 | 2012-01-22 |  | 2013-07-22 | 1.6.3 | 2012-11-21 | None |
| 1.5 | 2011-11-09 |  | 2013-03-09 | 1.5.3 | 2012-11-21 | None |
| 1.4 | 2011-07-08 |  | 2013-01-08 | 1.4.2 | 2012-11-21 | None |
| 1.3 | 2011-04-12 |  | 2012-09-12 | 1.3.0 | 2011-04-12 | None |
| 1.2 | 2010-12-29 |  | 2012-06-29 | 1.2.0 | 2010-12-29 | None |
| 1.1 | 2010-07-30 |  | 2012-01-30 | 1.1.0 | 2010-07-30 | None |
| 1.0 | 2010-02-23 |  | 2011-08-23 | 1.0.0 | 2010-02-23 | None |

Changelog link templates (evaluated by endoflife.date):

- 4.4: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 4.3: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 4.2: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 4.1: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 4.0: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.5: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.4: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.3: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.2: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.1: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 3.0: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 2.3: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 2.2: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 2.1: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 2.0: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 1.9: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`
- 1.8: `https://neo4j.com/release-notes/database/neo4j-{{'__LATEST__'|replace:'.','-'}}/`

Changelog link template: `https://neo4j.com/release-notes/database/neo4j-{{'__RELEASE_CYCLE__'|replace:'.','-'}}/`

## Product details

- **addedAt**: 2022-12-28
- **category**: database
- **tags**: java-runtime
- **iconSlug**: neo4j
- **permalink**: /neo4j
- **versionCommand**: call dbms.components() yield versions unwind versions as version return version;
- **releasePolicyLink**: <https://neo4j.com/terms/support-terms/>
- **eolColumn**: Support Status

### Identifiers

- **purl**: `pkg:github/neo4j/neo4j`
- **cpe**: `cpe:2.3:a:neo4j:neo4j`

### Auto

- **methods**:
  - **git**: <https://github.com/neo4j/neo4j.git>; regex_exclude: `^5\.0\.\d+$`
  - release_table: <https://support.neo4j.com/s/article/115013134648-Neo4j-Supported-Versions#1>; render_javascript: true; render_javascript_wait_for: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+\.\d+).*$`
        - regex_exclude: ^5\\.0 LA\$
      - **releaseDate**: Release Date
  - release_table: <https://support.neo4j.com/s/article/115013134648-Neo4j-Supported-Versions#2>; render_javascript: true; render_javascript_wait_for: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Release Date
      - **eol**:
        - **column**: End of Support Date
        - **regex**: ^(?P\<value\>\\w+ \\d+, \\d+).\*\$
  - **declare**: neo4j
    - **versions**:
      - **name**: 1.0.0; **date**: 2010-02-23
