---
id: "eol-icinga"
title: "Icinga end-of-life and support dates"
aliases:
  - "Icinga"
  - "icinga"
eol:
  product: "icinga"
  category: "server-app"
---

# Icinga end-of-life and support dates

> [Icinga](https://icinga.com) is an open-source monitoring server. It is designed to monitor various aspects of IT
> infrastructure, including networks, servers, virtual machines, and cloud services.

The two most recent releases are supported. The latest release receives bug and security fixes, while the previous
version received only security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.16 | 2026-04-23 | No | No | 2.16.7 | 2026-12-04 | <https://github.com/Icinga/icinga2/releases/tag/v2.16.7/> |
| 2.15 | 2025-06-17 | 2026-04-23 | No | 2.15.8 | 2026-12-04 | <https://github.com/Icinga/icinga2/releases/tag/v2.15.8/> |
| 2.14 | 2023-07-12 | 2025-06-17 | 2026-04-23 | 2.14.10 | 2026-06-30 | <https://github.com/Icinga/icinga2/releases/tag/v2.14.10/> |
| 2.13 | 2021-08-02 | 2023-07-12 | 2025-06-17 | 2.13.14 | 2026-01-29 | <https://github.com/Icinga/icinga2/releases/tag/v2.13.14/> |
| 2.12 | 2020-08-03 | 2021-08-02 | 2023-07-12 | 2.12.12 | 2025-05-22 | <https://github.com/Icinga/icinga2/releases/tag/v2.12.12/> |
| 2.11 | 2019-09-19 | 2020-08-03 | 2021-08-02 | 2.11.12 | 2024-10-29 | <https://github.com/Icinga/icinga2/releases/tag/v2.11.12/> |
| 2.10 | 2018-10-11 | 2019-09-19 | 2020-08-03 | 2.12.10 | 2023-02-16 | <https://github.com/Icinga/icinga2/releases/tag/v2.12.10/> |
| 2.9 | 2018-07-17 | 2018-10-11 | 2018-10-11 | 2.9.3 | 2019-07-30 | <https://github.com/Icinga/icinga2/releases/tag/v2.9.3/> |
| 2.8 | 2017-11-16 | 2018-07-17 | 2018-07-17 | 2.8.4 | 2018-04-25 | <https://github.com/Icinga/icinga2/releases/tag/v2.8.4/> |
| 2.7 | 2017-08-02 | 2017-11-16 | 2017-11-16 | 2.7.2 | 2017-11-09 | <https://github.com/Icinga/icinga2/releases/tag/v2.7.2/> |
| 2.6 | 2016-12-13 | 2017-08-02 | 2017-08-02 | 2.6.3 | 2017-03-29 | <https://github.com/Icinga/icinga2/releases/tag/v2.6.3/> |
| 2.5 | 2016-08-22 | 2016-12-13 | 2016-12-13 | 2.5.4 | 2016-08-30 | <https://github.com/Icinga/icinga2/releases/tag/v2.5.4/> |
| 2.4 | 2015-11-16 | 2016-08-22 | 2016-08-22 | 2.4.10 | 2016-05-19 | <https://github.com/Icinga/icinga2/releases/tag/v2.4.10/> |
| 2.3 | 2015-03-09 | 2015-11-16 | 2015-11-16 | 2.3.11 | 2015-10-19 | <https://github.com/Icinga/icinga2/releases/tag/v2.3.11/> |
| 2.2 | 2014-11-17 | 2015-03-09 | 2015-03-09 | 2.2.4 | 2015-02-05 | <https://github.com/Icinga/icinga2/releases/tag/v2.2.4/> |
| 2.1 | 2014-08-29 | 2014-11-17 | 2014-11-17 | 2.1.1 | 2014-09-16 | <https://github.com/Icinga/icinga2/releases/tag/v2.1.1/> |
| 2.0 | 2014-06-16 | 2014-08-29 | 2014-08-29 | 2.0.2 | 2014-08-07 | <https://github.com/Icinga/icinga2/releases/tag/v2.0.2/> |
| 1 | 2009-12-15 | 2014-06-16 | 2018-12-31 | 1.14.2 | 2017-12-20 | None |

Changelog link template: `https://github.com/Icinga/icinga2/releases/tag/v__LATEST__/`

## Product details

- **addedAt**: 2024-07-27
- **category**: server-app
- **iconSlug**: icinga
- **permalink**: /icinga
- **versionCommand**: icinga2 -V
- **releasePolicyLink**: <https://icinga.com/products/product-support-lifecycle/>
- **eoasColumn**: true

### Identifiers

- **repology**: icinga2
- **repology**: icinga
- **purl**: `pkg:docker/icinga/icinga2`
- **purl**: `pkg:github/Icinga/icinga2`
- **purl**: `pkg:github/Icinga/icinga-core`
- **purl**: `pkg:chocolatey/icinga2`
- **cpe**: `cpe:2.3:a:icinga:icinga`

### Auto

- **methods**:
  - **git**: <https://github.com/Icinga/icinga2>
  - **git**: <https://github.com/Icinga/icinga-core>
    - **regex**:
      - `^v?(?P<major>[1-9]\d*)\.(?P<minor>\d+)(\.(?P<patch>\d+)(\.(?P<tiny>\d+))?)?`
      - `^icinga-(?P<major>[1-9]\d*)-(?P<minor>\d+)(-(?P<patch>\d+)(-(?P<tiny>\d+))?)?$`
