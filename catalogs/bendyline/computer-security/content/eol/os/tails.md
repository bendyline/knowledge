---
id: "eol-tails"
title: "Tails end-of-life and support dates"
aliases:
  - "Tails"
  - "tails"
eol:
  product: "tails"
  category: "os"
---

# Tails end-of-life and support dates

> [Tails](https://tails.net/about/), or _The Amnesic Incognito Live System_, is a
> security-focused Debian-based Linux distribution aimed at preserving privacy and anonymity.

Tails [provides upgrades every six weeks](https://tails.net/support/faq/#upgrade) and only
supports the latest release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 7 | 2025-09-18 | No | 7.19 | 2026-12-08 | <https://tails.net/news/version_7.19/> |
| 6 | 2024-02-27 | 2025-09-18 | 6.19 | 2025-08-20 | <https://tails.net/news/version_6.19/> |
| 5 | 2022-05-03 | 2024-02-27 | 5.22 | 2024-01-29 | <https://tails.net/news/version_5.22/> |
| 4 | 2019-10-22 | 2022-05-02 | 4.29 | 2022-04-04 | <https://tails.net/news/version_4.29/> |
| 3 | 2017-06-13 | 2019-10-21 | 3.16 | 2019-09-03 | <https://tails.net/news/version_3.16/> |
| 2 | 2016-01-27 | 2017-07-10 | 2.12 | 2017-04-18 | <https://tails.net/news/version_2.12/> |
| 1 | 2014-04-29 | 2016-01-25 | 1.8.2 | 2016-01-09 | <https://tails.net/news/version_1.8.2/> |

Changelog link template: `https://tails.net/news/version___LATEST__/`

## Product details

- **addedAt**: 2022-12-28
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: tails
- **permalink**: /tails
- **versionCommand**: cat /etc/amnesia/version

### Identifiers

- **cpe**: `cpe:2.3:o:tails_project:tails`

### Auto

- **methods**:
  - xml_versions: <https://tails.net/news/index.en.atom>; **selector**: feed \> entry; **date**: published
    - **name**:
      - **selector**: title
      - **regex**: ^Tails (?P\<value\>\\d+\\.\\d+)\$
