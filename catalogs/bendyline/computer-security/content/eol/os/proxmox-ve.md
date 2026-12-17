---
id: "eol-proxmox-ve"
title: "Proxmox VE end-of-life and support dates"
aliases:
  - "Proxmox VE"
  - "proxmox-ve"
  - "pve"
  - "proxmoxve"
eol:
  product: "proxmox-ve"
  category: "os"
---

# Proxmox VE end-of-life and support dates

> [Proxmox Virtual Environment (PVE)](https://www.proxmox.com/en/proxmox-ve) is an open-source
> software server for virtualization management. It is a hosted hypervisor that can run operating
> systems including Linux and Windows on x64 hardware.

Proxmox VE versions are supported at least as long as the corresponding Debian version, i.e. approximately 3 years after its initial release, see [Debian lifespan](https://www.debian.org/security/faq#lifespan).
Proxmox VE uses a rolling release model and using the latest stable version is always recommended.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 9 | 2025-08-05 | No | 9.3 | 2026-11-25 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_9.3> |
| 8 | 2023-06-22 | 2026-08-31 | 8.4 | 2025-04-09 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_8.4> |
| 7 | 2021-07-06 | 2024-07-31 | 7.4 | 2023-03-23 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_7.4> |
| 6 | 2019-07-16 | 2022-09-30 | 6.4 | 2021-04-18 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_6.4> |
| 5 | 2017-07-04 | 2020-07-31 | 5.4 | 2019-04-11 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_5.4> |
| 4 | 2015-10-06 | 2018-06-30 | 4.4 | 2016-12-13 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_4.4> |
| 3 | 2013-05-24 | 2017-02-28 | 3.4 | 2015-02-19 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_3.4> |
| 2 | 2012-03-30 | 2014-05-31 | 2.3 | 2013-03-04 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_2.3> |
| 1 | 2008-10-29 | 2013-01-31 | 1.9 | 2011-09-13 | <https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE_1.9> |

Changelog link template: `https://pve.proxmox.com/wiki/Roadmap#Proxmox_VE___LATEST__`

## Product details

- **addedAt**: 2022-12-26
- **category**: os
- **tags**: proxmox
- **iconSlug**: proxmox
- **permalink**: /proxmox-ve
- **versionCommand**: pveversion –v
- **releasePolicyLink**: <https://pve.proxmox.com/wiki/FAQ>

### Alternate urls

- /pve
- /proxmoxve

### Identifiers

- **cpe**: `cpe:/a:proxmox:virtual_environment`
- **cpe**: `cpe:2.3:a:proxmox:virtual_environment`

### Auto

- **methods**:
  - **distrowatch**: proxmox; **regex**: ^Distribution Release: Proxmox (?P\<major\>\\d+)\\.(?P\<minor\>\\d+) "Virtual Environment"\$
  - release_table: <https://pve.proxmox.com/wiki/FAQ>; **selector**: table#faq-support-table
    - **fields**:
      - **releaseCycle**:
        - **column**: Proxmox VE Version
        - **regex**: ^Proxmox VE (?P\<value\>\\d+)\$
      - **eol**: Proxmox EOL
