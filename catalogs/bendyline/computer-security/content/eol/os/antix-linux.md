---
id: "eol-antix-linux"
title: "antiX Linux end-of-life and support dates"
aliases:
  - "antiX Linux"
  - "antix-linux"
  - "antixlinux"
eol:
  product: "antix-linux"
  category: "os"
---

# antiX Linux end-of-life and support dates

> [antiX Linux](https://antixlinux.com/) is a lightweight desktop-oriented systemd-free GNU/Linux
> distribution based on Debian's stable branch releases. AntiX Linux uses the lightweight
> "antiX Magic" IceWM-based desktop which allows for antiX to run smoothly on old and new hardware.

There are several releases of antiX supported concurrently. These typically follow Debian's periods
of active development and extended long-term support, which provides security patches to a limited
set of packages. Often this equates to ~2 years of active support and 2 years of long-term security
patch support.

AntiX officially supports 32-bit non-PAE (i586-compatible), 32-bit PAE (i686-compatible) and 64-bit
x86 processors.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 26 | Stephen Kapos | 2026-03-21 | 2028-08-09 | 2030-06-30 | 26.1 | 2026-09-29 | <https://antixlinux.com/antix-26-released/> |
| 23 | Arditi del Popolo | 2023-08-28 | 2026-07-11 | 2028-06-30 | 23.2 | 2024-10-07 | <https://antixlinux.com/antix-23-released/> |
| 21 | Grup Yorum | 2021-10-31 | 2024-08-14 | 2026-08-31 | 22 | 2022-10-19 | <https://antixlinux.com/antix-22-released/> |
| 19 | Grup Yorum | 2019-10-17 | 2022-09-10 | 2024-06-30 | 19.5 | 2022-01-25 | <https://antixlinux.com/antix-19-5-point-release-update/> |
| 17 | Helen Keller | 2017-10-24 | 2020-06-05 | 2022-06-30 | 17.4.1 | 2019-03-28 | <https://antixlinux.com/antix-17-4-1-now-out/> |
| 16 | Berta Cáceres | 2016-06-27 | 2018-06-23 | 2020-06-30 | 16.3 | 2017-12-21 | <https://antixlinux.com/antix-16-3-full-iso-files-available/> |
| 15 | Berta Cáceres | 2015-06-30 | 2018-06-23 | 2020-06-30 | 15 | 2015-06-30 | <https://antixlinux.com/forum-archive/antix-15-released-t5697.html> |

## Product details

- **addedAt**: 2022-10-31
- **category**: os
- **tags**: linux-distribution
- **permalink**: /antix
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://www.antixforum.com/forums/topic/when-is-end-of-support-for-stable-antix-versions-17-19/#post-26424>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)
- **eoasColumn**: true

### Alternate urls

- /antixlinux
- /antix-linux

### Identifiers

- **cpe**: `cpe:2.3:o:antixlinux:antix_linux`

### Auto

- **methods**:
  - **distrowatch**: antix; **regex**: ^Distribution Release: antiX (?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\$
