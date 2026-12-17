---
id: "eol-watchos"
title: "Apple watchOS end-of-life and support dates"
aliases:
  - "Apple watchOS"
  - "watchos"
eol:
  product: "watchos"
  category: "os"
---

# Apple watchOS end-of-life and support dates

> [watchOS](https://www.apple.com/os/watchos/) is Apple's mobile operating system for its Apple Watches.
> It is based on iOS, and introduced in 2015.

Major versions of watchOS are released annually, with the previous major version losing support.

Apple publishes a [Compatibility Table](https://support.apple.com/118490) for supported combinations of iPhone, iOS, watchOS.

A detailed version history can be found on [Wikipedia](https://wikipedia.org/wiki/WatchOS#Version_history).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-14 | No | 27.2.1 | 2026-11-09 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-27-release-notes> |
| 26 | 2025-09-15 | 2026-09-14 | 26.6.1 | 2026-11-09 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-26-release-notes> |
| 11 | 2024-09-16 | 2025-09-15 | 11.6.2 | 2026-02-05 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-11-release-notes> |
| 10 | 2023-09-18 | 2024-09-16 | 10.6.2 | 2026-02-02 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-10-release-notes> |
| 9 | 2022-09-12 | 2023-09-18 | 9.6.4 | 2026-02-02 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-9-release-notes> |
| 8 | 2021-09-20 | 2022-09-12 | 8.8.2 | 2026-03-24 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-8-release-notes> |
| 7 | 2020-09-16 | 2021-09-20 | 7.6.2 | 2021-09-13 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-7-release-notes> |
| 6 | 2019-09-19 | 2020-09-16 | 6.3.1 | 2026-02-02 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-6-release-notes> |
| 5 | 2018-09-17 | 2019-09-19 | 5.3.10 | 2026-03-24 | <https://developer.apple.com/documentation/watchos-release-notes/watchos-5-release-notes> |
| 4 | 2017-09-19 | 2018-09-17 | 4.3.2 | 2018-07-09 | <https://support.apple.com/111739> |
| 3 | 2016-09-13 | 2017-09-19 | 3.2.3 | 2017-07-19 | <https://support.apple.com/106644> |

Changelog link template: `https://developer.apple.com/documentation/watchos-release-notes/watchos-__RELEASE_CYCLE__-release-notes`

## Product details

- **addedAt**: 2022-10-08
- **category**: os
- **tags**: apple
- **iconSlug**: apple
- **permalink**: /watchos

### Identifiers

- **cpe**: `cpe:/o:apple:watch_os`
- **cpe**: `cpe:2.3:o:apple:watch_os`

### Auto

- **methods**:
  - **apple**: watchos
    - **regex**:
      - `watchOS\s+(?P<version>\d+)`
      - `watchOS\s+(?P<version>\d+(?:\.\d+)+)`
