---
id: "eol-graylog"
title: "Graylog end-of-life and support dates"
aliases:
  - "Graylog"
  - "graylog"
eol:
  product: "graylog"
  category: "server-app"
---

# Graylog end-of-life and support dates

> [Graylog](https://graylog.org/) is a centralized logging solution based that enables aggregating and searching through
> logs. It provides a query language, a processing pipeline for data transformation, alerting
> abilities, and much more. It is extensible through a REST API or add-ons that can be downloaded
> from [the Graylog marketplace](https://community.graylog.org/c/marketplace/31).

{: .warning }

> Graylog is available through [multiple Cloud or Self-Managed offerings](https://graylog.org/pricing/).
> This page mainly tracks releases for the free, self-hosted and open-source offering currently named
> _Graylog Open_.

Graylog's supported releases are documented [in their documentation](https://go2docs.graylog.org/current/setting_up_graylog/supported_versions.htm).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 7.2 | 2026-10-13 | 2027-10-13 | 7.2.3 | 2026-12-02 |  |
| 7.1 | 2026-05-04 | 2027-05-04 | 7.1.13 | 2026-12-02 |  |
| 7.0 | 2025-11-03 | 2026-11-03 | 7.0.16 | 2026-11-04 |  |
| 6.3 | 2025-06-30 | 2026-06-30 | 6.3.15 | 2026-08-05 |  |
| 6.2 | 2025-04-28 | 2026-04-28 | 6.2.14 | 2026-04-01 |  |
| 6.1 | 2024-10-20 | 2025-10-20 | 6.1.16 | 2025-10-01 |  |
| 6.0 | 2024-05-07 | 2025-05-07 | 6.0.14 | 2025-04-03 |  |
| 5.2 | 2023-11-01 | 2024-11-01 | 5.2.12 | 2024-10-02 |  |
| 5.1 | 2023-05-17 | 2024-05-17 | 5.1.13 | 2024-04-03 |  |
| 5.0 | 2022-12-06 | 2023-12-06 | 5.0.13 | 2023-10-12 |  |
| 4.3 | 2022-05-25 | 2023-05-25 | 4.3.15 | 2023-05-03 |  |
| 4.2 | 2021-10-13 | 2022-11-30 | 4.2.13 | 2022-09-16 |  |
| 4.1 | 2021-06-23 | 2022-05-17 | 4.1.14 | 2022-04-12 |  |
| 4.0 | 2020-11-17 | 2021-10-13 | 4.0.17 | 2022-07-06 |  |
| 3.3 | 2020-05-20 | 2022-04-12 | 3.3.17 | 2022-04-12 |  |
| 3.2 | 2020-01-31 | 2020-05-20 | 3.2.6 | 2020-06-10 | <https://graylog.org/post/announcing-graylog-v3-2-6/> |
| 3.1 | 2019-08-15 | 2020-01-31 | 3.1.4 | 2020-01-14 | <https://graylog.org/post/announcing-graylog-3-1-4/> |
| 3.0 | 2019-02-11 | 2019-08-15 | 3.0.2 | 2019-05-03 | <https://graylog.org/post/announcing-graylog-3-0-2/> |
| 2.5 | 2018-12-01 | 2019-02-11 | 2.5.2 | 2019-03-15 | <https://graylog.org/post/announcing-graylog-v2-5/> |
| 2.4 | 2017-12-22 | 2019-03-01 | 2.4.7 | 2019-03-01 | <https://graylog.org/post/announcing-the-release-of-graylog-2-4-6/> |
| 2.3 | 2017-07-26 | 2017-12-22 | 2.3.2 | 2017-10-19 | <https://graylog.org/post/announcing-graylog-v2-3-2/> |
| 2.2 | 2017-02-09 | 2017-07-26 | 2.2.3 | 2017-04-04 | <https://graylog.org/post/announcing-graylog-v2-2-3/> |
| 2.1 | 2016-09-01 | 2017-02-09 | 2.1.3 | 2017-01-26 | <https://graylog.org/post/announcing-graylog-2-1-3/> |
| 2.0 | 2016-04-26 | 2016-09-01 | 2.0.3 | 2016-06-20 | <https://graylog.org/post/graylog-v2-0-3-released/> |
| 1.3 | 2015-12-08 | 2016-04-26 | 1.3.4 | 2016-03-16 | <https://graylog.org/post/graylog-1-3-4-is-now-available/> |
| 1.2 | 2015-09-14 | 2015-12-08 | 1.2.2 | 2015-10-26 | <https://graylog.org/post/graylog-1-2-2-is-now-available/> |
| 1.1 | 2015-06-04 | 2015-09-14 | 1.1.6 | 2015-08-06 | <https://graylog.org/post/graylog-1-1-6-released/> |
| 1.0 | 2015-02-17 | 2015-06-04 | 1.0.2 | 2015-04-28 | None |

Changelog link template: `https://go2docs.graylog.org/current/changelogs/changelog.html#Graylog{{'__LATEST__'|replace:'.',''}}`

## Product details

- **addedAt**: 2023-08-05
- **category**: server-app
- **tags**: java-runtime
- **iconSlug**: graylog
- **permalink**: /graylog
- **versionCommand**:

  \# Debian based\
  dpkg -l \| grep -E ".(elasticsearch\|graylog\|mongo)."

  \# RedHat based\
  dnf list installed \| grep -E ".\*(elasticsearch\|graylog\|mongo).\* "

- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/graylog2/graylog2-server`
- **repology**: graylog
- **cpe**: `cpe:/a:graylog:graylog`
- **cpe**: `cpe:2.3:a:graylog:graylog`

### Auto

- **methods**:
  - **git**: <https://github.com/Graylog2/graylog2-server.git>
  - release_table: <https://go2docs.graylog.org/current/setting_up_graylog/supported_versions.htm>
    - **fields**:
      - **releaseCycle**: Release
      - **releaseDate**: Release Date
      - **eol**: End of Release Support
