---
id: "eol-apple-tvos"
title: "Apple tvOS end-of-life and support dates"
aliases:
  - "Apple tvOS"
  - "apple-tvos"
eol:
  product: "apple-tvos"
  category: "os"
---

# Apple tvOS end-of-life and support dates

> [tvOS](https://developer.apple.com/tvos/) (formerly Apple TV Software) is an operating system developed by Apple Inc. for the Apple TV, a digital media player.
> In the first-generation Apple TV, Apple TV Software was based on Mac OS X.
> Starting with the second generation, the software is based on the iOS operating system and has many similar frameworks, technologies, and concepts.

Major versions of tvOS are released annually, with the previous major version losing support.

A [Compatibility Table](https://en.wikipedia.org/wiki/TvOS#Supported_OS_releases) for supported combinations of tvOS and Apple TV generations is available.

A detailed version history can be found on [Wikipedia](https://wikipedia.org/wiki/TvOS#Version_history).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Service Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-14 | No | 27.2.1 | 2026-11-13 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-27-release-notes> |
| 26 | 2025-09-15 | 2026-09-14 | 26.6.1 | 2026-10-26 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-26-release-notes> |
| 18 | 2024-09-16 | 2025-09-15 | 18.6 | 2025-07-29 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-18-release-notes> |
| 17 | 2023-09-18 | 2024-09-16 | 17.6.1 | 2024-08-19 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-17-release-notes> |
| 16 | 2022-09-12 | 2023-09-18 | 16.6 | 2023-07-24 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-16-release-notes> |
| 15 | 2021-09-20 | 2022-09-12 | 15.6 | 2022-07-20 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-15-release-notes> |
| 14 | 2020-09-16 | 2021-09-20 | 14.7 | 2021-07-19 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-14-release-notes> |
| 13 | 2019-09-24 | 2020-09-16 | 13.4.8 | 2020-07-15 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-13-release-notes> |
| 12 | 2018-09-17 | 2019-09-24 | 12.4.1 | 2019-08-26 | <https://developer.apple.com/documentation/tvos-release-notes/tvos-12-release-notes> |
| 11 | 2017-09-19 | 2018-09-17 | 11.4.1 | 2018-07-09 | None |
| 10 | 2016-09-13 | 2017-09-19 | 10.2.2 | 2017-07-19 | None |
| 9 | 2015-10-29 | 2016-09-13 | 9.2.2 | 2016-07-18 | None |

Changelog link template: `https://developer.apple.com/documentation/tvos-release-notes/tvos-__RELEASE_CYCLE__-release-notes`

## Product details

- **addedAt**: 2025-01-12
- **category**: os
- **tags**: apple
- **iconSlug**: apple
- **permalink**: /tvos
- **eolColumn**: Service Status

### Alternate urls

- /apple-tvos

### Identifiers

- **cpe**: `cpe:/o:apple:tvos`
- **cpe**: `cpe:2.3:o:apple:tvos`

### Auto

- **methods**:
  - **apple**: tvos
    - **regex**:
      - `tvOS\s+(?P<version>\d+)`
      - `tvOS\s+(?P<version>\d+(?:\.\d+)+)`
