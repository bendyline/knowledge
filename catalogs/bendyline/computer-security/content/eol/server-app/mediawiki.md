---
id: "eol-mediawiki"
title: "MediaWiki end-of-life and support dates"
aliases:
  - "MediaWiki"
  - "mediawiki"
eol:
  product: "mediawiki"
  category: "server-app"
---

# MediaWiki end-of-life and support dates

> [MediaWiki](https://www.mediawiki.org/wiki/MediaWiki) is a wiki engine and is mostly known as the software that powers
> Wikipedia, but it is also frequently used for other wikis.

MediaWiki releases are made about every 6 months, with every fourth release (i.e. about every 2
years) being an LTS (Long-Term Support) release branch. LTS release branches receive security
support and bug fixes for three years after their initial release, while non-LTS release branches
are supported for one year after their initial release.

MediaWiki only supports [upgrading from two major long-term support releases
(LTS) ago](https://phabricator.wikimedia.org/T259771 "RFC: Drop support for older database upgrades on MediaWiki Phabricator").
Upgrades from older versions of MediaWiki will have to be performed in multiple steps.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End-of-Life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.47 | 2026-11-30 | Yes | 2029-11-30 | 1.47.2 | 2026-12-23 | <https://www.mediawiki.org/wiki/Release_notes/1.47> |
| 1.46 | 2026-06-30 |  | 2027-07-31 | 1.46.6 | 2026-12-23 | <https://www.mediawiki.org/wiki/Release_notes/1.46> |
| 1.45 | 2025-12-04 |  | 2026-12-31 | 1.45.10 | 2026-12-23 | <https://www.mediawiki.org/wiki/Release_notes/1.45> |
| 1.44 | 2025-07-02 |  | 2026-07-31 | 1.44.6 | 2026-06-29 | <https://www.mediawiki.org/wiki/Release_notes/1.44> |
| 1.43 | 2024-12-21 | Yes | 2027-12-31 | 1.43.15 | 2026-12-23 | <https://www.mediawiki.org/wiki/Release_notes/1.43> |
| 1.42 | 2024-06-27 |  | 2025-06-30 | 1.42.7 | 2025-06-30 | <https://www.mediawiki.org/wiki/Release_notes/1.42> |
| 1.41 | 2023-12-21 |  | 2024-12-31 | 1.41.5 | 2024-12-20 | <https://www.mediawiki.org/wiki/Release_notes/1.41> |
| 1.40 | 2023-06-30 |  | 2024-06-28 | 1.40.4 | 2024-06-27 | <https://www.mediawiki.org/wiki/Release_notes/1.40> |
| 1.39 | 2022-11-30 | Yes | 2025-12-31 | 1.39.17 | 2025-12-16 | <https://www.mediawiki.org/wiki/Release_notes/1.39> |
| 1.38 | 2022-06-02 |  | 2023-06-30 | 1.38.7 | 2023-06-30 | <https://www.mediawiki.org/wiki/Release_notes/1.38> |
| 1.37 | 2021-11-18 |  | 2022-11-30 | 1.37.6 | 2022-09-29 | <https://www.mediawiki.org/wiki/Release_notes/1.37> |
| 1.36 | 2021-05-28 |  | 2022-06-03 | 1.36.4 | 2022-03-31 | <https://www.mediawiki.org/wiki/Release_notes/1.36> |
| 1.35 | 2020-09-25 | Yes | 2023-12-21 | 1.35.14 | 2023-12-21 | <https://www.mediawiki.org/wiki/Release_notes/1.35> |
| 1.34 | 2019-12-19 |  | 2020-11-30 | 1.34.4 | 2020-09-24 | <https://www.mediawiki.org/wiki/Release_notes/1.34> |
| 1.33 | 2019-07-02 |  | 2020-06-30 | 1.33.4 | 2020-06-24 | <https://www.mediawiki.org/wiki/Release_notes/1.33> |
| 1.32 | 2019-01-10 |  | 2020-01-24 | 1.32.6 | 2019-12-19 | <https://www.mediawiki.org/wiki/Release_notes/1.32> |
| 1.31 | 2018-06-13 | Yes | 2021-09-30 | 1.31.16 | 2021-09-30 | <https://www.mediawiki.org/wiki/Release_notes/1.31> |

Changelog link template: `https://www.mediawiki.org/wiki/Release_notes/__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2021-10-15
- **category**: server-app
- **tags**: php-runtime
- **permalink**: /mediawiki
- **versionCommand**: <https://your-server-url/mediawiki/Special:Version>
- **releasePolicyLink**: <https://www.mediawiki.org/wiki/Version_lifecycle>
- **eolColumn**: End-of-Life

### Identifiers

- **purl**: `pkg:github/wikimedia/mediawiki`
- **repology**: mediawiki
- **cpe**: `cpe:/a:mediawiki:mediawiki`
- **cpe**: `cpe:2.3:a:mediawiki:mediawiki`

### Auto

- **methods**:
  - **git**: <https://github.com/wikimedia/mediawiki.git>
  - release_table: <https://www.mediawiki.org/wiki/Version_lifecycle>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Release
      - **eol**: End-of-life
