---
id: "eol-cockroachdb"
title: "CockroachDB end-of-life and support dates"
aliases:
  - "CockroachDB"
  - "cockroachdb"
  - "cockroach"
  - "crdb"
eol:
  product: "cockroachdb"
  category: "database"
---

# CockroachDB end-of-life and support dates

> [CockroachDB](https://www.cockroachlabs.com) is a distributed SQL database built on a transactional and
> strongly-consistent key-value store, developed by Cockroach Labs.

{: .warning }

> This page tracks the CockroachDB Self-Hosted releases — the Cloud and Serverless releases have their own
> [support and upgrade policy](https://docs.cockroachlabs.com/docs/cockroachcloud/upgrade-policy).

CockroachDB follows a three-component [calendar versioning scheme](https://docs.cockroachlabs.com/docs/releases/#release-naming).
A major version of CockroachDB is released once per quarter, alternating between
a Regular release or an Innovation release. New releases are made available for CockroachDB Cloud clusters
for two weeks before binaries are published for Self-Hosted downloads.

- **Regular (GA)** releases offer 1 year of Maintenance Support, followed by 6 months of Assistance Support.
  Regular Releases since v23.1 can upgrade to become an LTS Release after they demonstrate a continuously high
  level of stability and performance.
- **Long-Term Support(LTS)** releases offer 1 year of Maintenance Support from the date of the first LTS
  patch release, followed by 1 year of Assistance Support.
- **Innovation** releases offer 6 months of Maintenance Support. They do not have LTS releases.

## Support Levels

Each release cycle can be in one of two support levels:

- **Maintenance** Support: The release is actively supported with bug and security fixes.
- **Assistance** Support: The release is supported with critical security fixes only.

## Reference

- A list of all [Production Releases](https://docs.cockroachlabs.com/docs/releases#production-releases) includes
  the first LTS release in each release cycle.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Maintenance Support | Assistance Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 26.4 | 2026-10-26 |  | 2027-10-26 | 2028-04-26 | 26.4.0 | 2026-10-26 | <https://docs.cockroachlabs.com/docs/releases/v26.4> |
| 26.3 | 2026-08-19 |  | 2027-02-19 | 2027-02-19 | 26.3.0 | 2026-08-24 | <https://docs.cockroachlabs.com/docs/releases/v26.3> |
| 26.2 | 2026-04-27 | 2026-09-23 | 2027-09-23 | 2028-09-23 | 26.2.15 | 2026-12-10 | <https://docs.cockroachlabs.com/docs/releases/v26.2> |
| 26.1 | 2026-02-02 |  | 2026-08-02 | 2026-08-02 | 26.1.8 | 2026-07-17 | <https://docs.cockroachlabs.com/docs/releases/v26.1> |
| 25.4 | 2025-11-03 | 2026-05-03 | 2027-05-03 | 2028-05-03 | 25.4.24 | 2026-12-15 | <https://docs.cockroachlabs.com/docs/releases/v25.4> |
| 25.3 | 2025-08-04 |  | 2026-02-04 | 2026-02-04 | 25.3.7 | 2026-01-07 | <https://docs.cockroachlabs.com/docs/releases/v25.3> |
| 25.2 | 2025-05-09 | 2025-12-17 | 2026-12-17 | 2027-12-17 | 25.2.32 | 2026-12-15 | <https://docs.cockroachlabs.com/docs/releases/v25.2> |
| 25.1 | 2025-02-18 |  | 2025-08-18 | 2025-08-18 | 25.1.10 | 2025-07-31 | <https://docs.cockroachlabs.com/docs/releases/v25.1> |
| 24.3 | 2024-11-18 | 2025-05-05 | 2026-05-05 | 2027-05-05 | 24.3.39 | 2026-12-11 | <https://docs.cockroachlabs.com/docs/releases/v24.3> |
| 24.2 | 2024-08-12 |  | 2025-02-12 | 2025-02-12 | 24.2.10 | 2025-01-31 | <https://docs.cockroachlabs.com/docs/releases/v24.2> |
| 24.1 | 2024-05-20 | 2024-10-21 | 2025-10-21 | 2026-10-21 | 24.1.35 | 2026-12-01 | <https://docs.cockroachlabs.com/docs/releases/v24.1> |
| 23.2 | 2024-02-05 | 2024-07-08 | 2025-07-08 | 2026-07-08 | 23.2.31 | 2026-06-24 | <https://docs.cockroachlabs.com/docs/releases/v23.2> |
| 23.1 | 2023-05-15 | 2023-11-13 | 2024-11-13 | 2025-11-13 | 23.1.30 | 2024-11-19 | <https://docs.cockroachlabs.com/docs/releases/v23.1> |
| 22.2 | 2022-12-05 |  | 2023-12-05 | 2024-06-05 | 22.2.19 | 2024-02-23 | <https://docs.cockroachlabs.com/docs/releases/v22.2> |
| 22.1 | 2022-05-24 |  | 2023-05-24 | 2023-11-24 | 22.1.22 | 2023-08-01 | <https://docs.cockroachlabs.com/docs/releases/v22.1> |
| 21.2 | 2021-11-16 |  | 2022-11-16 | 2023-05-16 | 21.2.17 | 2022-10-12 | <https://docs.cockroachlabs.com/docs/releases/v21.2> |
| 21.1 | 2021-05-18 |  | 2022-05-18 | 2022-11-18 | 21.1.21 | 2022-08-08 | <https://docs.cockroachlabs.com/docs/releases/v21.1> |
| 20.2 | 2020-11-10 |  | 2021-11-10 | 2022-05-10 | 20.2.19 | 2022-02-03 | <https://docs.cockroachlabs.com/docs/releases/v20.2> |
| 20.1 | 2020-05-12 |  | 2021-05-12 | 2021-11-12 | 20.1.17 | 2021-05-11 | <https://docs.cockroachlabs.com/docs/releases/v20.1> |
| 19.2 | 2019-11-12 |  | 2020-11-12 | 2021-05-12 | 19.2.12 | 2021-01-12 | <https://docs.cockroachlabs.com/docs/releases/v19.2> |
| 19.1 | 2019-04-30 |  | 2020-04-30 | 2020-10-30 | 19.1.11 | 2020-06-29 | <https://docs.cockroachlabs.com/docs/releases/v19.1> |
| 2.1 | 2018-10-30 |  | 2019-10-30 | 2020-04-30 | 2.1.11 | 2020-01-22 | <https://docs.cockroachlabs.com/docs/releases/v2.1> |
| 2.0 | 2018-04-04 |  | 2019-04-04 | 2019-10-04 | 2.0.7 | 2018-11-28 | <https://docs.cockroachlabs.com/docs/releases/v2.0> |
| 1.1 | 2017-10-12 |  | 2018-10-12 | 2019-04-12 | 1.1.9 | 2018-10-01 | <https://docs.cockroachlabs.com/docs/releases/v1.1> |
| 1.0 | 2017-05-10 |  | 2018-05-10 | 2018-11-10 | 1.0.7 | 2018-02-11 | <https://docs.cockroachlabs.com/docs/releases/v1.0> |

Changelog link template: `https://docs.cockroachlabs.com/docs/releases/v__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2024-03-10
- **category**: database
- **iconSlug**: cockroachlabs
- **permalink**: /cockroachdb
- **versionCommand**: cockroach version
- **releasePolicyLink**: <https://docs.cockroachlabs.com/docs/releases/release-support-policy>
- **eoasColumn**: Maintenance Support
- **eolColumn**: Assistance Support

### Alternate urls

- /cockroach
- /crdb

### Identifiers

- **purl**: `pkg:github/cockroachdb/cockroach`
- **repology**: cockroachdb

### Auto

- **methods**:
  - **git**: <https://github.com/cockroachdb/cockroach.git>
  - release_table: <https://docs.cockroachlabs.com/docs/releases>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Patch Versions
        - **regex**: ^v?(?P\<value\>\\d+\\.\\d+)\\.(?:0\\+\|0 - .+)\$
      - **releaseDate**: Initial Release
      - **eoas**: Maintenance Support ends
      - **eol**:
        - **column**: Assistance Support ends
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
  - release_table: <https://docs.cockroachlabs.com/docs/releases>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Patch Versions
        - **regex**: ^v?(?P\<value\>\\d+\\.\\d+)\\.(?:0\\+\|0 - .+)\$
      - **releaseDate**: Initial Release
      - **eoas**: Maintenance Support ended
      - **eol**:
        - **column**: Assistance Support ended
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
  - release_table: <https://docs.cockroachlabs.com/docs/releases>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Patch Versions
        - **regex**: `^v?(?P<value>\d+\.\d+)\.[1-9]\d*\+$`
      - **lts**: Initial Release
      - **eoas**: Maintenance Support ends
      - **eol**:
        - **column**: Assistance Support ends
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
  - release_table: <https://docs.cockroachlabs.com/docs/releases>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Patch Versions
        - **regex**: `^v?(?P<value>\d+\.\d+)\.[1-9]\d*\+$`
      - **lts**: Initial Release
      - **eoas**: Maintenance Support ended
      - **eol**:
        - **column**: Assistance Support ended
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})`
