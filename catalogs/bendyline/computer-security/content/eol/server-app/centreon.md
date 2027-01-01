---
id: "eol-centreon"
title: "Centreon end-of-life and support dates"
aliases:
  - "Centreon"
  - "centreon"
eol:
  product: "centreon"
  category: "server-app"
---

# Centreon end-of-life and support dates

> [Centreon](https://www.centreon.com/) is a software platform used to monitor IT infrastructure.
> It can track the health of systems, applications, and networks, notifying IT staff of any problems.

Centreon delivers one major release per year in October, named after the year and month of delivery.
All modules and components of the Centreon software suite use the same version numbers.

Open Source major versions are supported for 18 months.

[Commercial editions offering longer support are available](https://www.centreon.com/centreon-editions/).
Commercial major versions released in odd years (2025, 2027...) are supported for 18 months,
while those released in even years are designated LTS and supported for 3 years.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | OSS Support | Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 26.10 | 2026-10-20 | 2029-10-31 | 2029-10-31 | 26.10.3 | 2026-12-17 | <https://docs.centreon.com/docs/releases/centreon-os/> |
| 25.10 | 2025-11-04 | 2027-04-30 | 2027-04-30 | 25.10.21 | 2026-12-15 | <https://docs.centreon.com/docs/releases/centreon-os/> |
| 24.10 | 2024-10-31 | 2027-10-31 | 2027-10-31 | 24.10.34 | 2026-12-15 |  |
| 24.04 | 2024-04-22 | 2026-04-30 | 2026-04-30 | 24.04.26 | 2026-05-11 |  |
| 23.10 | 2023-10-30 | 2025-10-31 | 2025-10-31 | 23.10.29 | 2025-11-17 |  |
| 23.04 | 2023-04-26 | 2025-04-30 | 2025-04-30 | 23.04.30 | 2025-06-16 |  |
| 22.10 | 2022-10-26 | 2024-10-31 | 2024-10-31 | 22.10.31 | 2025-07-24 |  |
| 22.04 | 2022-05-18 | 2024-05-31 | 2024-05-31 | 22.04.22 | 2024-03-14 |  |
| 21.10 | 2021-11-02 | 2023-11-30 | 2023-11-30 | 21.10.17 | 2023-11-17 | <https://archives-docs.centreon.com/21.10/docs/releases/centreon-core/#211017> |
| 21.04 | 2021-04-21 | 2022-10-31 | 2022-10-31 | 21.04.20 | 2022-10-12 | <https://archives-docs.centreon.com/21.04/docs/releases/centreon-core/#210420> |
| 20.10 | 2020-10-19 | 2022-05-31 | 2022-05-31 | 20.10.18 | 2022-06-09 | <https://archives-docs.centreon.com/20.10/docs/releases/centreon-core/#201018> |
| 20.04 | 2020-04-20 | 2021-10-31 | 2021-10-31 | 20.04.20 | 2021-11-19 | <https://archives-docs.centreon.com/20.04/docs/releases/centreon-core/#200420> |
| 19.10 | 2019-10-15 | 2021-04-30 | 2021-04-30 | 19.10.23 | 2021-05-04 | <https://docs-older.centreon.com/docs/centreon/en/latest/release_notes/centreon-19.10.html> |
| 19.04 | 2019-04-24 | 2020-10-31 | 2020-10-31 | 19.04.20 | 2020-11-19 | <https://docs-older.centreon.com/docs/centreon/en/latest/release_notes/centreon-19.04.html> |
| 18.10 | 2018-10-24 | 2020-04-30 | 2020-04-30 | 18.10.12 | 2020-02-24 | <https://docs-older.centreon.com/docs/centreon/en/latest/release_notes/centreon-18.10.html> |

Changelog link templates (evaluated by endoflife.date):

- 22.04: `https://docs.centreon.com/docs/__RELEASE_CYCLE__/releases/centreon-core/#{{'__LATEST__'|replace:'.',''}}`

Changelog link template: `https://docs.centreon.com/docs/__RELEASE_CYCLE__/releases/centreon-os/#{{'__LATEST__'|replace:'.',''}}`

## Product details

- **addedAt**: 2024-03-17
- **category**: server-app
- **tags**: php-runtime
- **permalink**: /centreon
- **releasePolicyLink**: <https://docs.centreon.com/docs/releases/lifecycle/>
- **eolColumn**: OSS Support
- **eoesColumn**: Commercial Support

### Identifiers

- **purl**: `pkg:github/centreon/centreon`
- **purl**: `pkg:github/centreon/centreon-archived`
- **cpe**: `cpe:2.3:a:centreon:centreon`

### Auto

- **methods**:
  - **git**: <https://github.com/centreon/centreon.git>; **regex**: `^centreon-web-(?P<major>[0-9]+)\.(?P<minor>04|10)\.(?P<patch>[0-9]+)$`
  - **git**: <https://github.com/centreon/centreon-archived.git>
  - release_table: <https://docs.centreon.com/docs/releases/lifecycle/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Product
        - **regex**: `^Centreon\s+(?P<value>\d+\.\d+).*$`
      - **eoes**: End of support
