---
id: "eol-filemaker"
title: "FileMaker Platform end-of-life and support dates"
aliases:
  - "FileMaker Platform"
  - "filemaker"
eol:
  product: "filemaker"
  category: "app"
---

# FileMaker Platform end-of-life and support dates

> FileMaker Platform is a cross-platform relational database application from Claris International.

FileMaker has recently adopted a yearly release cycle, in May. Previously, there was an 18-month
release cycle.

Source for release dates only gives month and year, so 1st of month assumed.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Changelog |
| --- | --- | --- | --- |
| 2026 | 2026-06-30 | 2028-06-30 | <https://help.claris.com/en/server-release-notes/content/index.html> |
| 2025 | 2025-07-31 | 2027-07-31 | <https://help.claris.com/en/server-release-notes/content/index.html> |
| 2024 | 2024-06-30 | 2026-06-30 | <https://help.claris.com/en/server-release-notes/content/index.html> |
| 2023 | 2023-04-30 | 2025-12-31 | <https://help.claris.com/en/server-release-notes/content/index.html> |
| 19.6 | 2022-12-31 | 2024-12-31 | <https://support.claris.com/s/answerview?anum=000036025> |
| 19.5 | 2022-06-30 | 2024-06-30 | <https://support.claris.com/s/answerview?anum=000035967> |
| 19.4 | 2021-12-01 | 2023-12-31 | <https://support.claris.com/s/answerview?anum=000035759> |
| 19.3 | 2021-06-30 | 2023-07-31 | <https://support.claris.com/s/answerview?anum=000035756> |
| 19.2 | 2021-03-31 | 2023-03-31 | <https://support.claris.com/s/answerview?anum=000035415> |
| 19.1 | 2020-09-30 | 2022-10-31 | <https://support.claris.com/s/answerview?anum=000035283> |
| 19 | 2020-05-31 | 2022-05-31 | <https://support.claris.com/s/answerview?anum=000034875> |
| 18 | 2019-05-01 | 2021-06-25 | <https://support.claris.com/s/answerview?anum=000034744> |
| 17 | 2018-05-01 | 2020-09-18 | <https://support.claris.com/s/answerview?anum=000032946> |
| 16 | 2017-05-01 | 2020-09-18 | <https://support.claris.com/s/answerview?anum=000033289> |
| 15 | 2016-05-01 | 2019-09-20 | <https://support.claris.com/s/article/FileMaker-Announces-end-of-support-for-FileMaker-15-Platform> |
| 14 | 2015-05-01 | 2018-09-21 | <https://support.claris.com/s/article/FileMaker-announces-the-end-of-support-for-FileMaker-14-Platform> |
| 13 | 2013-12-01 | 2017-09-22 | <https://support.claris.com/s/article/FileMaker-announces-the-end-of-support-for-FileMaker-13-Platform-1503693097684> |
| 12 | 2012-04-01 | 2016-09-23 | <https://support.claris.com/s/article/FileMaker-announces-the-end-of-support-for-FileMaker-12-product-family-1503693084416> |
| 11 | 2010-03-01 | 2015-09-25 | <https://support.claris.com/s/article/FileMaker-announces-end-of-support-for-FileMaker-11-product-family-1503693064486> |
| 10 | 2009-01-01 | 2014-09-27 | <https://support.claris.com/s/article/FileMaker-announces-end-of-support-for-FileMaker-10-product-family-1503693016862> |
| 9 | 2007-07-01 | 2011-11-15 | <https://support.claris.com/s/article/FileMaker-announces-end-of-support-for-FileMaker-9-product-family-1503693019973> |
| 8 | 2005-08-01 | 2010-09-23 | <https://support.claris.com/s/article/FileMaker-announces-end-of-support-for-FileMaker-8-product-family-1503692966443> |
| 7 | 2004-03-01 | 2008-09-26 | <https://support.claris.com/s/article/FileMaker-announces-end-of-support-for-FileMaker-7-product-family-1503692949742> |

## Product details

- **addedAt**: 2019-05-30
- **category**: app
- **permalink**: /filemaker
- **releasePolicyLink**: <https://support.claris.com/s/article/Claris-support-policy>
- **latestColumn**: false
- **eolColumn**: Support

### Identifiers

- **repology**: filemaker-pro

### Auto

- **methods**:
  - release_table: <https://support.claris.com/s/article/Claris-support-policy>; **selector**: table; header_selector: `tr:nth-of-type(1)`; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Product version
        - **regex**: ^FileMaker (?P\<value\>\\d+(\\.\\d+)?)\$
      - **releaseDate**: Release Date
      - **eol**: EOL date
