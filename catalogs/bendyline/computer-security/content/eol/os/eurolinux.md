---
id: "eol-eurolinux"
title: "EuroLinux end-of-life and support dates"
aliases:
  - "EuroLinux"
  - "eurolinux"
eol:
  product: "eurolinux"
  category: "os"
---

# EuroLinux end-of-life and support dates

> [EuroLinux](https://euro-linux.com) was a Polish Enterprise Linux distribution
> that maintained compatibility with RHEL and CentOS.

{: .warning }

> The EuroLinux distribution reached End-Of-Life in October 2024. The EuroLinux team
> [advises and supports migration to Rocky Linux](https://docs.euro-linux.com/HowTo/migrate_to_rocky_linux/).

The EuroLinux project has now evolved into a comprehensive support service for Linux systems.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 9 | 2022-06-14 | 2024-10-23 | 2024-11-03 | 9.4 | 2024-05-10 |
| 8 | 2021-07-12 | 2024-10-23 | 2024-11-03 | 8.10 | 2024-05-27 |
| 7 | 2020-11-25 | 2024-07-31 | 2024-07-31 | 7.9 | 2020-11-25 |
| 6 | 2015-02-16 | 2020-12-31 | 2020-12-31 | 6.10 | 2018-07-25 |

## Product details

- **addedAt**: 2022-09-06
- **category**: os
- **tags**: discontinued linux-distribution
- **permalink**: /eurolinux
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://web.archive.org/web/20240916162852/https://euro-linux.com/en/software/eurolinux/specification/>
- **eoasColumn**: true

### Identifiers

- **cpe**: `cpe:/o:eurolinux:eurolinux`
- **cpe**: `cpe:2.3:o:eurolinux:eurolinux`

### Auto

- **disabled**: true
- **methods**:
  - **distrowatch**: eurolinux; **regex**: ^Distribution Release: EuroLinux (?P\<major\>\\d).(?P\<minor\>\\d)\$
