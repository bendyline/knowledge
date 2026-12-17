---
id: "eol-ios"
title: "Apple iOS end-of-life and support dates"
aliases:
  - "Apple iOS"
  - "ios"
eol:
  product: "ios"
  category: "os"
---

# Apple iOS end-of-life and support dates

> [iOS](https://www.apple.com/os/ios/) is a mobile operating system created by Apple and used in the company's mobile devices, including the iPhone.
> It is the world's second-most widely installed operating system, after Android.

{: .warning }

> As of May 2026 iOS 15, 16, 18 and 26 appears to be receiving security fixes. Usually, only the latest iOS release is supported by Apple.
> Apple occasionally backported critical security fixes to
> [older iOS versions](https://9to5mac.com/2021/03/26/apple-releases-ios-14-4-2-and-ios-12-5-2-with-security-bug-fixes/) but such fixes
> are not guaranteed.

Major versions of iOS are released annually.
Apple significantly extended the cycle of updates for iOS-supported devices over the years.

Support information for iPhone devices is available at [/iphone](/iphone).

A detailed overview of iOS versions can be found on [Wikipedia](https://wikipedia.org/wiki/IOS_version_history#Overview).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-14 | No | No | 27.2.1 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes> |
| 26 | 2025-09-15 | 2026-09-14 | No | 26.7.3 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-26-release-notes> |
| 18 | 2024-09-16 | 2025-09-15 | No | 18.7.12 | 2026-11-09 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-18-release-notes> |
| 17 | 2023-09-18 | 2024-09-16 | 2025-05-13 | 17.7.7 | 2025-05-13 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-17-release-notes> |
| 16 | 2022-09-12 | 2023-09-18 | No | 16.7.16 | 2026-05-11 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-16-release-notes> |
| 15 | 2021-09-20 | 2022-09-12 | No | 15.8.8 | 2026-05-11 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-15-release-notes> |
| 14 | 2020-09-16 | 2021-09-20 | 2021-10-26 | 14.8.1 | 2021-10-26 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-14-release-notes> |
| 13 | 2019-09-19 | 2020-09-16 | 2020-09-16 | 13.7 | 2020-09-01 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-13-release-notes> |
| 12 | 2018-09-17 | 2019-09-19 | 2026-01-26 | 12.5.8 | 2026-01-26 | <https://developer.apple.com/documentation/ios-ipados-release-notes/ios-12-release-notes> |
| 11 | 2017-09-19 | 2018-09-17 | 2018-10-08 | 11.4.1 | 2018-07-09 | <https://support.apple.com/102991> |
| 10 | 2016-09-13 | 2017-09-19 | 2019-07-22 | 10.3.4 | 2019-07-22 | <https://support.apple.com/102990> |
| 9 | 2015-09-16 | 2016-09-13 | 2019-07-22 | 9.3.6 | 2019-07-22 | <https://support.apple.com/103834> |
| 8 | 2014-09-17 | 2015-09-16 | 2015-09-30 | 8.4.1 | 2015-08-13 | <https://support.apple.com/102782> |
| 7 | 2013-09-18 | 2014-09-17 | 2014-10-20 | 7.1.2 | 2014-06-30 | <https://support.apple.com/102996> |
| 6 | 2012-09-19 | 2013-09-18 | 2013-09-26 | 6.1.6 | 2014-02-21 | <https://support.apple.com/102995> |
| 5 | 2011-10-12 | 2012-09-19 | 2012-11-01 | 5.1.1 | 2012-05-07 | <https://support.apple.com/102998> |

Changelog link template: `https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-__RELEASE_CYCLE__-release-notes`

## Product details

- **addedAt**: 2022-10-08
- **category**: os
- **tags**: apple
- **iconSlug**: ios
- **permalink**: /ios
- **eoasColumn**: true

### Identifiers

- **cpe**: `cpe:/o:apple:iphone_os`
- **cpe**: `cpe:2.3:o:apple:iphone_os`

### Auto

- **methods**:
  - **apple**: ios
    - **regex**:
      - `iOS\s+(?P<version>\d+)`
      - `iOS\s+(?P<version>\d+(?:\.\d+)+)`
      - `iPhone\s+v?(?P<version>\d+(?:\.\d+)+)`
