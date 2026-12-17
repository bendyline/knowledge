---
id: "eol-mxlinux"
title: "MX Linux end-of-life and support dates"
aliases:
  - "MX Linux"
  - "mxlinux"
  - "mx_linux"
  - "mx-linux"
  - "mx"
eol:
  product: "mxlinux"
  category: "os"
---

# MX Linux end-of-life and support dates

> [MX Linux](https://mxlinux.org/) is a desktop-oriented GNU/Linux distribution based on Debian's
> stable branch releases. MX Linux uses the [XFCE](https://xfce.org/) by default and aims for "an
> elegant and efficient desktop with simple configuration, high stability, solid performance and
> medium-sized footprint."

There are several releases of MX Linux supported concurrently. These typically follow Debian's
periods of active development and extended long-term support, which provides security patches to a
limited set of packages. Often this equates to ~2 years of active support and 2 years of long-term
security patch support.

MX Linux matches the year of release (21 was released in 2021, for example) for versioning.

MX offers releases supporting x86 32-bit PAE (i686-compatible) processors, x86 64-bit processors,
and the Raspberry Pi's 32-bit armhf architecture.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25 | Infinity | 2025-11-09 | 2028-08-31 | 2030-06-30 | 25.3 | 2026-09-20 | <https://mxlinux.org/blog/mx-25-infinity-isos-now-available/> |
| 23 | Libretto | 2023-07-31 | 2026-06-10 | 2028-06-10 | 23.6 | 2025-04-14 | <https://mxlinux.org/blog/mx-23-libretto-now-available/> |
| 21 | Wildflower | 2021-10-21 | 2024-06-30 | 2026-06-30 | 21.3 | 2023-01-15 | <https://mxlinux.org/blog/mx-21-3-wildflower-released/> |
| 19 | Patito Feo | 2019-10-22 | 2022-09-10 | 2024-06-30 | 19.4 | 2021-04-01 | <https://mxlinux.org/blog/mx-19-4-now-available/> |
| 18 | Continuum | 2018-12-20 | 2020-06-05 | 2022-06-30 | 18.3 | 2019-05-28 | <https://mxlinux.org/blog/mx-18-3-refreshed-isos-now-available/> |
| 17 | Horizon | 2017-12-15 | 2020-06-05 | 2022-06-30 | 17.1 | 2018-03-15 | <https://mxlinux.org/blog/mx-17-1-released/> |
| 16 | Metamorphosis | 2016-12-14 | 2018-06-23 | 2020-06-30 | 16.1 | 2017-06-08 | <https://mxlinux.org/blog/mx-16-1-now-available/> |
| 15 | Fusion | 2015-12-24 | 2018-06-23 | 2020-06-30 | 15 | 2015-12-24 | <https://web.archive.org/web/20160105095436/http://antix.mepis.org/index.php?title=Main_Page> |
| 14 | Symbiosis | 2014-03-25 | 2016-06-04 | 2018-05-31 | 14.4 | 2015-03-24 | <https://web.archive.org/web/20150402080108/http://antix.mepis.org/index.php?title=Main_Page> |

## Product details

- **addedAt**: 2022-10-31
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: mxlinux
- **permalink**: /mxlinux
- **versionCommand**: cat /etc/lsb-release
- **releasePolicyLink**: <https://mxlinux.org/release-cycle/>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)
- **eoasColumn**: true

### Alternate urls

- /mx_linux
- /mx-linux
- /mx

### Auto

- **methods**:
  - **distrowatch**: mx; **regex**: ^Distribution Release: MX Linux (?P\<major\>\\d+)(\\.(?P\<minor\>\\d+))?\$
