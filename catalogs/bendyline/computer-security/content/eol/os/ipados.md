---
id: "eol-ipados"
title: "Apple iPadOS end-of-life and support dates"
aliases:
  - "Apple iPadOS"
  - "ipados"
eol:
  product: "ipados"
  category: "os"
---

# Apple iPadOS end-of-life and support dates

> [iPadOS](https://www.apple.com/os/ipados/) is a mobile operating system created by Apple for its iPad line of devices.
> It is a rebranded variant of iOS, and introduced in 2019 as iPadOS 13.

{: .warning }

> As of May 2026, iPadOS 15, 16, 17, 18, and 26 appear to be receiving security fixes.
> Apple occasionally backports critical security fixes to
> [older iPadOS versions](https://support.apple.com/100100), but such fixes are not guaranteed.

Major versions of iPadOS are released annually.

Support information for iPad devices is available at [/ipad](/ipad).

A detailed overview of iPadOS versions can be found on [Wikipedia](https://wikipedia.org/wiki/IPadOS_version_history).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-14 | No | No | 27.2.1 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes> |
| 26 | 2025-09-15 | 2026-09-14 | No | 26.7.3 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-26-release-notes> |
| 18 | 2024-09-16 | 2025-09-15 | No | 18.7.12 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-18-release-notes> |
| 17 | 2023-09-18 | 2024-08-19 | No | 17.7.11 | 2026-05-11 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-17-release-notes> |
| 16 | 2022-10-24 | 2023-09-18 | No | 16.7.16 | 2026-05-11 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ipados-16-release-notes> |
| 15 | 2021-09-20 | 2022-10-24 | No | 15.8.8 | 2026-05-11 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-15-release-notes> |
| 14 | 2020-09-16 | 2021-09-20 | 2021-10-01 | 14.8.1 | 2021-10-26 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-14-release-notes> |
| 13 | 2019-09-24 | 2020-09-16 | 2020-09-16 | 13.6 | 2020-07-15 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-13_1-release-notes> |
| 12 | 2018-09-17 | 2019-09-24 | 2019-09-24 | 12.5.8 | 2026-01-26 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-12-release-notes> |

Changelog link template: `https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-__RELEASE_CYCLE__-release-notes`

## Product details

- **addedAt**: 2022-10-08
- **category**: os
- **tags**: apple
- **iconSlug**: apple
- **permalink**: /ipados
- **eoasColumn**: true

### Identifiers

- **cpe**: `cpe:/o:apple:ipados`
- **cpe**: `cpe:2.3:o:apple:ipados`

### Auto

- **methods**:
  - **apple**: ipados
    - **regex**:
      - `iPadOS\s+(?P<version>\d+)`
      - `iPadOS\s+(?P<version>\d+(?:\.\d+)+)`
