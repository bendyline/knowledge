---
id: "eol-mageia"
title: "Mageia end-of-life and support dates"
aliases:
  - "Mageia"
  - "mageia"
eol:
  product: "mageia"
  category: "os"
---

# Mageia end-of-life and support dates

> [Mageia](https://www.mageia.org/) is a GNU/Linux-based, Free Software operating system. It is a
> community project, supported by a nonprofit organization of elected contributors.

Mageia releases are supported at least for 18 months, or a minimum of 3 months after the next
release, whichever is longer.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Changelog |
| --- | --- | --- | --- |
| 10 | 2026-06-30 | 2028-03-31 | <https://wiki.mageia.org/en/Mageia_10_Release_Notes> |
| 9 | 2023-08-27 | 2026-09-30 | <https://wiki.mageia.org/en/Mageia_9_Release_Notes> |
| 8 | 2021-02-26 | 2023-11-30 | <https://wiki.mageia.org/en/Mageia_8_Release_Notes> |
| 7 | 2019-07-01 | 2021-06-30 | <https://wiki.mageia.org/en/Archive:_Mageia_7_Release_Notes> |
| 6 | 2017-07-16 | 2019-09-30 | <https://wiki.mageia.org/en/Archive:_Mageia_6_Release_Notes> |
| 5 | 2015-06-20 | 2017-12-31 | <https://wiki.mageia.org/en/Archive:_Mageia_5_Release_Notes> |
| 4 | 2014-02-01 | 2015-09-19 | <https://wiki.mageia.org/en/Archive:_Mageia_4_Release_Notes> |
| 3 | 2013-05-19 | 2014-11-26 | <https://wiki.mageia.org/en/Archive:_Mageia_3_Release_Notes> |
| 2 | 2012-05-22 | 2013-11-22 | <https://wiki.mageia.org/en/Archive:_Mageia_2_Release_Notes> |
| 1 | 2011-06-01 | 2012-12-01 | <https://wiki.mageia.org/en/Archive:_Mageia_1_Release_Notes> |

Changelog link template: `https://wiki.mageia.org/en/Mageia___RELEASE_CYCLE___Release_Notes`

## Product details

- **addedAt**: 2022-12-16
- **category**: os
- **tags**: linux-distribution
- **permalink**: /mageia
- **versionCommand**: cat /usr/lib/os-release
- **releasePolicyLink**: <https://www.mageia.org/support/>
- **latestColumn**: false
- **eolColumn**: Supported

### Identifiers

- **cpe**: `cpe:/o:mageia:mageia`
- **cpe**: `cpe:2.3:o:mageia:mageia`

### Auto

- **methods**:
  - xml_releases: <https://www.mageia.org/en/support/>; **selector**: h3#lifecycle + p + ul li
    - **fields**:
      - **releaseCycle**:
        - **selector**: `:scope`
        - **regex**: ^Mageia (?P\<value\>\\d+) .\*\$
      - **eol**:
        - **selector**: `:scope`
        - **regex**: ^.\* supported until (?P\<value\>\\w+ \\d+(?\:st\|nd\|rd\|th)?\[,\]? \\d+).\*\$
