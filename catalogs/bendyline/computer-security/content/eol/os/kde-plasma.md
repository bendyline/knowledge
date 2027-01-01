---
id: "eol-kde-plasma"
title: "KDE Plasma end-of-life and support dates"
aliases:
  - "KDE Plasma"
  - "kde-plasma"
  - "kdeplasma"
eol:
  product: "kde-plasma"
  category: "os"
---

# KDE Plasma end-of-life and support dates

> [KDE Plasma](https://kde.org/plasma-desktop/) is a graphical desktop environment with customizable
> layouts and panels, supporting virtual desktops and widgets. It is available on most Linux
> distributions and FreeBSD.

KDE Plasma releases roughly three major feature releases a year, with one Long-Term Support release
every other year. There is a [detailed schedule](https://community.kde.org/Schedules/Plasma_6) for
future bug fix releases and major releases.

## Release Cadence

- The last Plasma 5 release will be version 5.27 LTS, and the end of critical bug
  fixes is not yet announced.
- Bugfix tags/releases are made on Tuesdays in a [Fibonacci sequence of weeks](https://community.kde.org/Schedules/Plasma_6#Releases_Cycle)
  (1, 1, 2, 3, 5) after each previous release of the same series.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | Critical bug fixes | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.8 | 2026-10-14 |  | No | No | 6.8.4 | 2026-12-01 | <https://kde.org/announcements/plasma/6/6.8.4/> |
| 6.7 | 2026-06-16 |  | 2026-10-14 | 2026-10-14 | 6.7.6 | 2026-11-03 | <https://kde.org/announcements/plasma/6/6.7.6/> |
| 6.6 | 2026-02-17 | Yes | 2026-06-16 | 2029-02-17 | 6.6.7 | 2026-10-16 | <https://kde.org/announcements/plasma/6/6.6.7/> |
| 6.5 | 2025-10-21 |  | 2026-02-17 | 2026-02-17 | 6.5.6 | 2026-03-10 | <https://kde.org/announcements/plasma/6/6.5.6/> |
| 6.4 | 2025-06-17 |  | 2025-10-21 | 2025-10-21 | 6.4.6 | 2025-11-11 | <https://kde.org/announcements/plasma/6/6.4.6/> |
| 6.3 | 2025-02-11 |  | 2025-06-17 | 2025-06-17 | 6.3.6 | 2025-07-08 | <https://kde.org/announcements/plasma/6/6.3.6/> |
| 6.2 | 2024-10-08 |  | 2025-02-11 | 2025-02-11 | 6.2.5 | 2024-12-31 | <https://kde.org/announcements/plasma/6/6.2.5/> |
| 6.1 | 2024-06-18 |  | 2024-10-08 | 2024-10-08 | 6.1.5 | 2024-09-10 | <https://kde.org/announcements/plasma/6/6.1.5/> |
| 6.0 | 2024-02-28 |  | 2024-06-18 | 2024-06-18 | 6.0.5 | 2024-05-21 | <https://kde.org/announcements/plasma/6/6.0.5/> |
| 5.27 | 2023-02-14 | Yes | 2025-01-06 | 2025-01-06 | 5.27.12 | 2025-01-06 | <https://kde.org/announcements/plasma/5/5.27.12/> |
| 5.26 | 2022-10-11 |  | 2023-02-14 | 2023-02-14 | 5.26.5 | 2023-01-03 | <https://kde.org/announcements/plasma/5/5.26.5/> |
| 5.25 | 2022-06-14 |  | 2022-10-11 | 2022-10-11 | 5.25.5 | 2022-09-06 | <https://kde.org/announcements/plasma/5/5.25.5/> |
| 5.24 | 2022-02-08 | Yes | 2022-06-14 | 2022-10-14 | 5.24.7 | 2022-10-14 | <https://kde.org/announcements/plasma/5/5.24.7/> |
| 5.23 | 2021-10-14 |  | 2022-02-03 | 2022-02-03 | 5.23.5 | 2022-01-04 | <https://kde.org/announcements/plasma/5/5.23.5/> |
| 5.18 | 2020-02-11 | Yes | 2020-06-04 | 2022-02-11 | 5.18.8 | 2021-10-19 | <https://kde.org/announcements/plasma/5/5.18.8/> |

Changelog link template: `https://kde.org/announcements/plasma/6/__LATEST__/`

## Product details

- **addedAt**: 2022-03-19
- **category**: os
- **iconSlug**: kde
- **permalink**: /kde-plasma
- **versionCommand**: plasmashell -v
- **releasePolicyLink**: <https://community.kde.org/Schedules/Plasma_6>
- **eoasColumn**: true
- **eolColumn**: Critical bug fixes

### Alternate urls

- /kdeplasma

### Identifiers

- **purl**: `pkg:github/kde/plasma-desktop`
- **cpe**: `cpe:/a:kde:plasma`
- **cpe**: `cpe:2.3:a:kde:plasma`

### Auto

- **methods**:
  - **git**: <https://github.com/KDE/plasma-desktop.git>
    - regex_exclude:
      - `^v?(\d+)\.([8-9]\d+)(\.(\d+)(\.(\d+))?)?$`
      - `^v?(\d+)\.(\d+)(\.([8-9]\d+)(\.(\d+))?)?$`
