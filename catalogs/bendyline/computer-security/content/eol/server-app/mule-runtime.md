---
id: "eol-mule-runtime"
title: "Mule Runtime end-of-life and support dates"
aliases:
  - "Mule Runtime"
  - "mule-runtime"
  - "mulesoft-runtimes"
  - "mule-runtimes"
eol:
  product: "mule-runtime"
  category: "server-app"
---

# Mule Runtime end-of-life and support dates

> [Mule Runtime engine](https://docs.mulesoft.com/mule-runtime/latest/) (Mule) is a lightweight
> integration engine that runs Mule applications and supports domains and policies. Mule
> applications, domains, and policies share an XML DSL (domain-specific language).

[Starting with Mule 4.5](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence),
MuleSoft introduces two new release channels: Edge and Long-term Support (LTS).

There are up to three Edge releases per year.
Edge releases are supported with Standard Support, which includes bug and security fixes, for 1 month after the next Edge version is released.
This is followed by 3 months of Extended Support, which includes critical bug and security fixes.

There is one LTS release per year (around February).
LTS releases are supported with a minimum of 18 months of Standard Support,
followed by a minimum of 6 months of Extended Support.


It is possible to switch from an Edge version to an LTS version and vice versa.
However, when moving from Edge to LTS, a later LTS version must be chosen.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | Standard Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4.13 | 4.13 Edge | 2026-10-31 |  | 2027-03-31 | 2027-06-30 | 4.13.1 | 2026-10-25 |  |
| 4.12 | 4.12 Edge | 2026-06-30 |  | 2026-11-30 | 2027-02-28 | 4.12.1 | 2026-07-15 |  |
| 4.11 | 4.11 Edge | 2026-02-28 |  | 2026-07-31 | 2026-10-31 | 4.11.6 | 2026-07-15 |  |
| 4.10 | 4.10 Edge | 2025-10-31 |  | 2026-03-31 | 2026-06-30 | 4.10.5 | 2026-03-15 | <https://archive.docs.mulesoft.com/mule-runtime/4.10/> |
| 4.9-lts | 4.9 LTS | 2025-02-28 | Yes | 2027-08-31 | 2028-02-29 | 4.9.16 | 2026-04-15 |  |
| 4.9 | 4.9 Edge | 2025-02-28 |  | 2025-11-30 | 2026-02-28 | 4.9.16 | 2026-04-15 |  |
| 4.8 | 4.8 Edge | 2024-10-31 |  | 2025-03-31 | 2025-06-30 | 4.8.6 | 2025-06-03 | <https://archive.docs.mulesoft.com/mule-runtime/4.8/> |
| 4.7 | 4.7 Edge | 2024-06-30 |  | 2024-10-31 | 2025-02-28 | 4.7.4 | 2024-10-05 | <https://archive.docs.mulesoft.com/mule-runtime/4.7/> |
| 4.6-lts | 4.6 LTS | 2024-02-29 |  | 2026-08-31 | 2027-02-28 | 4.6.22 | 2025-09-02 |  |
| 4.6 | 4.6 Edge | 2024-02-29 |  | 2024-06-30 | 2024-10-31 | 4.6.22 | 2025-09-02 |  |
| 4.5 | 4.5 Edge | 2023-10-31 |  | 2024-02-29 | 2024-06-30 | 4.5.3 | 2024-02-22 | <https://archive.docs.mulesoft.com/mule-runtime/4.5/> |
| 4.4 |  | 2021-09-07 |  | 2024-10-08 | 2025-10-08 | 4.4.0-20250919 | 2025-11-04 |  |
| 4.3 |  | 2020-04-30 |  | 2023-03-07 | 2025-03-07 | 4.3.0-20240424 | 2024-04-24 |  |
| 4.2 |  | 2019-05-02 |  | 2021-05-02 | 2023-05-02 | 4.2.2-20221027 | 2022-10-27 | <https://archive.docs.mulesoft.com/release-notes/mule-runtime/mule-4.2.2-release-notes> |
| 4.1 |  | 2018-03-20 |  | 2020-11-02 | 2022-11-02 | 4.1.6-20240112 | 2024-08-10 | <https://archive.docs.mulesoft.com/release-notes/mule-runtime/mule-4.1.6-release-notes> |
| 3.9 |  | 2017-10-09 | Yes | 2021-03-20 | 2024-03-20 | 3.9.5-20240122 | 2024-01-22 | <https://archive.docs.mulesoft.com/release-notes/mule-runtime/mule-3.9.5-release-notes> |
| 3.8 |  | 2016-05-16 | Yes | 2018-11-16 | 2021-11-16 | 3.8.7 | 2018-05-28 | <https://archive.docs.mulesoft.com/release-notes/mule-runtime/mule-3.8.7-release-notes> |

Changelog link template: `https://docs.mulesoft.com/release-notes/mule-runtime/mule-{{'__RELEASE_CYCLE__'|split:'-'|first}}.0-release-notes`

## Product details

- **addedAt**: 2022-11-09
- **category**: server-app
- **tags**: java-runtime
- **iconSlug**: mulesoft
- **permalink**: /mulesoft-runtime
- **releasePolicyLink**: <https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence>
- **eoasColumn**: Standard Support
- **eolColumn**: Extended Support

### Alternate urls

- /mule-runtime
- /mulesoft-runtimes
- /mule-runtimes

### Auto

- **methods**:
  - release_table: <https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence>; **selector**: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Mule Version
        - **regex**: ^(?P\<value\>\\d+\\.\\d+)(?P\<lts\> LTS)?.\*\$
        - **template**: \{\{value\}\}\{%if lts %\}-lts\{%endif%\}
      - **releaseLabel**: Mule Version
      - **releaseDate**: Release Date
      - **eoas**: End of Standard Support
      - **eol**: End of Extended Support
