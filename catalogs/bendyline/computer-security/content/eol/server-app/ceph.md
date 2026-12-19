---
id: "eol-ceph"
title: "Ceph end-of-life and support dates"
aliases:
  - "Ceph"
  - "ceph"
eol:
  product: "ceph"
  category: "server-app"
---

# Ceph end-of-life and support dates

> [Ceph](https://ceph.io/) is a unified, distributed storage system designed for excellent performance, reliability and scalability.

Ceph follows an annual release cycle, with new stable releases targeting March each year since the Nautilus release (14.2.0).
Releases are named after cephalopod species and follow a predictable versioning scheme:

- **x.0.z** - Development versions
- **x.1.z** - Release candidates
- **x.2.z** - Stable/bugfix releases

Each stable release is supported for approximately 24 months, providing bug fix backports every 4–6 weeks.
Rolling upgrades are supported from the last two stable releases.
End of life occurs shortly after a new major release becomes available.

[Red Hat Ceph Storage](https://www.redhat.com/en/technologies/storage/ceph) offers extended commercial support with 36-month production support cycles and optional Extended Lifecycle Support (ELS) for enterprise customers.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 21 | Umbrella | 2026-10-28 | 2028-06-01 | 21.2.1 | 2026-12-14 | <https://github.com/ceph/ceph/releases/tag/v21.2.1> |
| 20 | Tentacle | 2025-11-18 | 2027-06-01 | 20.2.5 | 2026-10-27 | <https://github.com/ceph/ceph/releases/tag/v20.2.5> |
| 19 | Squid | 2024-09-26 | 2026-12-02 | 19.2.7 | 2026-10-08 | <https://github.com/ceph/ceph/releases/tag/v19.2.7> |
| 18 | Reef | 2023-08-07 | 2026-03-20 | 18.2.8 | 2026-03-11 | <https://github.com/ceph/ceph/releases/tag/v18.2.8> |
| 17 | Quincy | 2022-04-19 | 2025-01-13 | 17.2.9 | 2025-05-20 | <https://github.com/ceph/ceph/releases/tag/v17.2.9> |
| 16 | Pacific | 2021-03-31 | 2024-03-04 | 16.2.15 | 2024-02-26 | <https://github.com/ceph/ceph/releases/tag/v16.2.15> |
| 15 | Octopus | 2020-03-23 | 2022-08-09 | 15.2.17 | 2022-08-09 | <https://github.com/ceph/ceph/releases/tag/v15.2.17> |
| 14 | Nautilus | 2019-03-19 | 2021-06-30 | 14.2.22 | 2021-06-29 | <https://github.com/ceph/ceph/releases/tag/v14.2.22> |
| 13 | Mimic | 2018-06-01 | 2020-07-22 | 13.2.10 | 2020-04-23 | <https://github.com/ceph/ceph/releases/tag/v13.2.10> |
| 12 | Luminous | 2017-08-01 | 2020-03-01 | 12.2.14 | 2021-12-15 | <https://github.com/ceph/ceph/releases/tag/v12.2.14> |
| 11 | Kraken | 2017-01-01 | 2017-08-01 | 11.2.1 | 2017-08-08 | <https://github.com/ceph/ceph/releases/tag/v11.2.1> |
| 10 | Jewel | 2016-04-01 | 2018-07-01 | 10.2.11 | 2018-07-09 | <https://github.com/ceph/ceph/releases/tag/v10.2.11> |
| 9 | Infernalis | 2015-11-01 | 2016-04-01 | 9.2.1 | 2016-02-24 | <https://github.com/ceph/ceph/releases/tag/v9.2.1> |

Changelog link template: `https://github.com/ceph/ceph/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-09-19
- **category**: server-app
- **iconSlug**: ceph
- **permalink**: /ceph
- **releasePolicyLink**: <https://docs.ceph.com/en/latest/releases/>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)
- **versionCommand**: ceph --version

### Identifiers

- **repology**: ceph
- **purl**: `pkg:github/ceph/ceph`

### Auto

- **methods**:
  - **git**: <https://github.com/ceph/ceph.git>; **regex**: `^v(?P<major>[1-9]\d*)\.(?P<minor>2)\.(?P<patch>\d+)$`
  - release_table: <https://docs.ceph.com/en/latest/releases/#active-releases>; **selector**: #active-releases table
    - **fields**:
      - **releaseCycle**:
        - **column**: Latest
        - **regex**: `^(?P<value>\d+)\.\d+\.\d+$`
      - **codename**: Name
      - **releaseDate**: Initial release
      - **eol**: End of life (estimated)
  - release_table: <https://docs.ceph.com/en/latest/releases/#archived-releases>; **selector**: #archived-releases table
    - **fields**:
      - **releaseCycle**:
        - **column**: Latest
        - **regex**: `^(?P<value>[1-9]\d*)\.\d+\.\d+$`
      - **codename**: Name
      - **releaseDate**: Initial release
      - **eol**: End of life
