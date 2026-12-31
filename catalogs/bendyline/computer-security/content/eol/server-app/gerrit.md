---
id: "eol-gerrit"
title: "Gerrit end-of-life and support dates"
aliases:
  - "Gerrit"
  - "gerrit"
eol:
  product: "gerrit"
  category: "server-app"
---

# Gerrit end-of-life and support dates

> [Gerrit](https://www.gerritcodereview.com/) is a web-based code
> review tool built on JGit.

The Gerrit open-source community actively supports the last 3 releases on a best effort
basis. Older releases are not actively maintained but may still receive
important fixes (e.g. security fixes), but there is no guarantee for this.

End-of-life for old releases happens implicitly when a new Gerrit version is
released. This is announced via the [project news](https://www.gerritcodereview.com/news.html)
and on the [mailing list](https://groups.google.com/g/repo-discuss).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 3.15 | 2026-11-14 | No | 3.15.0 | 2026-11-14 |
| 3.14 | 2026-05-15 | No | 3.14.6 | 2026-11-12 |
| 3.13 | 2025-11-10 | No | 3.13.11 | 2026-11-12 |
| 3.12 | 2025-05-19 | 2026-11-14 | 3.12.12 | 2026-11-12 |
| 3.11 | 2024-12-02 | 2026-05-15 | 3.11.11 | 2026-04-28 |
| 3.10 | 2024-05-17 | 2025-11-10 | 3.10.9 | 2025-11-03 |
| 3.9 | 2023-11-25 | 2025-05-19 | 3.9.11 | 2025-05-05 |
| 3.8 | 2023-05-19 | 2024-12-02 | 3.8.10 | 2024-11-26 |
| 3.7 | 2022-11-09 | 2024-05-17 | 3.7.9 | 2024-05-15 |
| 3.6 | 2022-05-23 | 2023-11-25 | 3.6.8 | 2023-11-23 |
| 3.5 | 2021-12-06 | 2023-05-19 | 3.5.6 | 2023-05-08 |
| 3.4 | 2021-05-17 | 2022-11-09 | 3.4.8 | 2022-11-08 |
| 3.3 | 2020-12-01 | 2022-05-24 | 3.3.11 | 2022-05-21 |
| 3.2 | 2020-06-01 | 2021-12-07 | 3.2.14 | 2021-11-21 |
| 3.1 | 2019-11-14 | 2021-05-19 | 3.1.16 | 2021-08-20 |
| 3.0 | 2019-05-15 | 2020-12-01 | 3.0.16 | 2021-02-01 |
| 2.16 | 2018-11-15 | 2020-06-01 | 2.16.28 | 2021-11-19 |
| 2.15 | 2018-03-28 | 2019-11-15 | 2.15.22 | 2021-02-01 |
| 2.14 | 2017-04-26 | 2019-05-31 | 2.14.22 | 2020-11-19 |
| 2.13 | 2016-09-21 | Yes | 2.13.14 | 2019-04-19 |

Changelog link template: `https://www.gerritcodereview.com/__RELEASE_CYCLE__.html#{{"__LATEST__"| replace:'.',''}}`

## Product details

- **addedAt**: 2023-02-09
- **category**: server-app
- **iconSlug**: gerrit
- **permalink**: /gerrit
- **versionCommand**: java -jar gerrit.war version
- **releasePolicyLink**: <https://www.gerritcodereview.com/support.html>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:docker/gerritcodereview/gerrit`
- **purl**: `pkg:github/gerritcodereview/gerrit`
- **repology**: gerrit
- **cpe**: `cpe:2.3:a:google:gerrit`

### Auto

- **methods**:
  - **git**: <https://github.com/GerritCodeReview/gerrit.git>
