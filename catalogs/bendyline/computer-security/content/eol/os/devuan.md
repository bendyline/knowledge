---
id: "eol-devuan"
title: "Devuan end-of-life and support dates"
aliases:
  - "Devuan"
  - "devuan"
eol:
  product: "devuan"
  category: "os"
---

# Devuan end-of-life and support dates

> [Devuan GNU+Linux](https://www.devuan.org/) is a [fork of Debian without systemd](https://www.devuan.org/os/announce/)
> to support [Init Freedom](https://www.devuan.org/os/init-freedom).

At any given time, there is one stable release of Devuan, where package versions stay relatively
static, only receiving security patches. Changes beyond security patches such as package version
bumps often occur at point releases. Devuan makes stable releases when they are ready, not on a
fixed schedule. This roughly follows the [Debian](/debian) release cadence. When a new stable
version is released, the previous stable versions continue to [maintained](https://www.devuan.org/os/releases)
until those releases are [archived](https://www.devuan.org/os/releases#archive).

With source code for updates often being pulled from the [Debian Long Term Support (LTS) project](https://wiki.debian.org/LTS),
stable releases are often supported for [3 years of active support and an additional 2 years of
security patches](https://www.debian.org/releases/). [Only a limited number](https://wiki.debian.org/LTS)
of software packages are supported for the final 2-year LTS period (of the approximately 5 year
support lifecycle) with security patches.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | Excalibur | 2025-11-02 | 2028-08-09 | 2030-06-30 | 6.1.1 | 2026-04-25 | <https://www.devuan.org/os/announce/excalibur-release-announce-2025-11-02> |
| 5 | Daedalus | 2023-08-14 | 2026-06-10 | 2028-06-30 | 5.0.0 | 2023-08-15 | <https://www.devuan.org/os/announce/daedalus-release-announce-2023-08-14> |
| 4 | Chimaera | 2021-10-14 | 2024-07-01 | 2026-08-31 | 4.0.0 | 2021-10-14 | <https://www.devuan.org/os/announce/chimaera-release-announce-2021-10-14> |
| 3 | Beowulf | 2020-06-01 | 2022-07-01 | 2024-06-30 | 3.1.0 | 2021-02-15 | <https://www.devuan.org/os/announce/beowulf-point-release-announce-021421> |
| 2 | ASCII | 2018-06-08 | 2020-06-06 | 2022-06-30 | 2.1 | 2019-11-25 | <https://www.devuan.org/os/announce/ascii-point-release-announce-112119> |
| 1 | Jessie | 2017-05-25 | 2018-06-17 | 2020-06-30 | 1.0.0 | 2017-05-25 | <https://www.devuan.org/os/announce/stable-jessie-announce-052517.html> |

## Product details

- **addedAt**: 2022-10-29
- **category**: os
- **tags**: linux-distribution
- **permalink**: /devuan
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://www.devuan.org/os/releases>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)

### Auto

- **methods**:
  - **distrowatch**: devuan; **regex**: ^Distribution Release: Devuan GNU\\+Linux (?P\<major\>\\d)\\.(?P\<minor\>\\d)(?:\\.(?P\<patch\>\\d))?\$
  - release_table: <https://www.devuan.org/os/releases>; header_selector: table\:nth-of-type(1) tr\:nth-of-type(1)
    - **fields**:
      - **releaseCycle**:
        - **column**: Devuan release
        - **regex**: ^\\w+ (?P\<value\>\\d+)\$
      - **codename**:
        - **column**: Devuan release
        - **regex**: ^(?P\<value\>\\w+) \\d+\$
      - **releaseDate**: Released
