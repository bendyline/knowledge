---
id: "eol-umbraco"
title: "Umbraco CMS end-of-life and support dates"
aliases:
  - "Umbraco CMS"
  - "umbraco"
eol:
  product: "umbraco"
  category: "server-app"
---

# Umbraco CMS end-of-life and support dates

> [Umbraco](https://umbraco.com/) is an open-source content management system (CMS) platform for
> publishing content on the World Wide Web and intranets. It is written in C# and deployed on
> Microsoft-based infrastructure. Since version 4.5, the whole system has been available under an
> MIT License.

Umbraco follows [Semantic Versioning](https://umbraco.com/products/knowledge-center/versioning-and-release-cadence/).
Starting with Umbraco 9 (2021-09-28), a new major version is released two times per year, a new
minor version is released every 6 weeks, and patch versions are published as soon as possible.

Starting from January 2022, there are two phases of support for major releases: the “Support” phase
and the “Security” phase. The “Support” phase includes bugs, regressions, and security fixes for 9
months from the first release, extended to 24 months for LTS major releases. It is followed by the
“Security” phase, which includes only security fixes for 3 months, extended to 12 months for LTS
major releases. At the end of the Security phase, major releases are considered End Of Life (EOL).

A full list of releases with their release notes can be found on
[Umbraco All Releases page](https://releases.umbraco.com/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Security | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 19 | 2026-12-10 |  | 2027-09-10 | 2027-12-10 | 19.0.0 | 2026-12-10 | <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-19.0.0> |
| 18 | 2026-06-25 |  | 2027-03-25 | 2027-06-25 | 18.4.0 | 2026-12-09 | <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-18.4.0> |
| 17 | 2025-11-27 | Yes | 2027-11-27 | 2028-11-27 | 17.9.0 | 2026-12-09 | <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-17.9.0> |
| 16 | 2025-06-12 |  | 2026-03-12 | 2026-06-12 | 16.5.1 | 2026-03-10 | <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-16.5.1> |
| 15 | 2024-11-14 |  | 2025-08-14 | 2025-11-14 | 15.4.4 | 2025-07-29 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/15.4.4> |
| 14 | 2024-05-30 |  | 2025-03-02 | 2025-05-30 | 14.3.4 | 2025-04-08 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/14.3.4> |
| 13 | 2023-12-14 | Yes | 2025-12-14 | 2026-12-14 | 13.16.6 | 2026-12-08 | <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-13.16.6> |
| 12 | 2023-06-29 |  | 2024-03-29 | 2024-06-29 | 12.3.10 | 2024-05-17 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/12.3.10> |
| 11 | 2022-12-01 |  | 2023-09-01 | 2023-12-01 | 11.5.0 | 2023-09-05 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/11.5.0> |
| 10 | 2022-06-16 | Yes | 2024-06-16 | 2025-06-16 | 10.8.11 | 2025-06-24 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/10.8.11> |
| 9 | 2021-09-29 |  | 2022-09-16 | 2022-12-16 | 9.5.4 | 2022-09-05 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/9.5.4> |
| 8 | 2019-02-26 | Yes | 2024-02-24 | 2025-02-24 | 8.18.15 | 2024-10-21 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/8.18.15> |
| 7 | 2013-11-21 | Yes | 2021-07-31 | 2023-09-30 | 7.15.11 | 2023-09-05 | <https://releases.umbraco.com/release/umbraco/Umbraco-CMS/7.15.11> |
| 6 | 2013-03-27 |  | 2018-05-01 | 2018-05-01 | 6.2.6 | 2016-03-03 | <https://umbraco.com/products/knowledge-center/long-term-support-and-end-of-life/umbraco-6-end-of-life-eol/> |

Changelog link template: `https://github.com/umbraco/Umbraco-CMS/releases/tag/release-__LATEST__`

## Product details

- **addedAt**: 2023-03-24
- **category**: server-app
- **tags**: dotnet-runtime
- **iconSlug**: umbraco
- **permalink**: /umbraco
- **releasePolicyLink**: <https://umbraco.com/products/knowledge-center/long-term-support-and-end-of-life/>
- **eoasColumn**: Support
- **eolColumn**: Security

### Alternative urls

- /umbraco-cms

### Identifiers

- **purl**: `pkg:github/umbraco/umbraco-cms`
- **cpe**: `cpe:/a:umbraco:umbraco_cms`
- **cpe**: `cpe:2.3:a:umbraco:umbraco_cms`

### Auto

- **methods**:
  - **git**: <https://github.com/umbraco/Umbraco-CMS.git>; **regex**: `^release-(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
  - release_table: <https://umbraco.com/products/knowledge-center/long-term-support-and-end-of-life/>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^Umbraco (?P\<value\>\\d+)\$
      - **releaseDate**: Release date
      - **eoas**: Security phase
      - **eol**: End-of-Life
