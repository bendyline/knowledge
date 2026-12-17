---
id: "eol-openwrt"
title: "OpenWrt end-of-life and support dates"
aliases:
  - "OpenWrt"
  - "openwrt"
  - "open-wrt"
eol:
  product: "openwrt"
  category: "os"
---

# OpenWrt end-of-life and support dates

> [OpenWrt](https://openwrt.org/) is a highly extensible GNU/Linux distribution for embedded devices
> (typically wireless routers).

Each major release is supported until the next major release is published.
OpenWrt provides security maintenance only for the main development branch and one stable release series at a time.

The [security support policy was updated in December 2026](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000091.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 25.12 | 2026-03-06 | No | 2027-02-28 | 25.12.6 | 2026-10-18 |
| 24.10 | 2025-02-06 | 2026-03-05 | 2026-09-30 | 24.10.8 | 2026-07-25 |
| 23.05 | 2023-10-13 | 2025-02-04 | 2025-08-31 | 23.05.6 | 2025-08-16 |
| 22.03 | 2022-09-06 | 2023-10-11 | 2024-07-31 | 22.03.7 | 2024-07-23 |
| 21.02 | 2021-09-04 | 2022-09-03 | 2023-05-31 | 21.02.7 | 2023-04-27 |
| 19.07 | 2020-01-06 | 2021-09-01 | 2022-04-30 | 19.07.10 | 2022-04-17 |
| 18.06 | 2018-07-31 | 2020-01-06 | 2020-12-31 | 18.06.9 | 2020-11-17 |
| 17.01 | 2017-02-22 | 2018-07-30 | 2019-06-30 | 17.01.7 | 2019-06-21 |

Changelog link template: `https://openwrt.org/releases/{{'__LATEST__'|split:'.'|pop|join:'.'}}/start`

## Product details

- **addedAt**: 2022-12-30
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: openwrt
- **permalink**: /openwrt
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://openwrt.org/docs/guide-developer/security#support_status>
- **eoasColumn**: true

### Alternate urls

- /open-wrt

### Identifiers

- **purl**: `pkg:github/openwrt/openwrt`

### Auto

- **methods**:
  - **git**: <https://github.com/openwrt/openwrt.git>
  - release_table: <https://openwrt.org/docs/guide-developer/security#support_status>; **disabled**: true
    - **fields**:
      - **releaseCycle**: Version
      - **releaseDate**: Initial Release
      - **eol**: EoL (Projected)
