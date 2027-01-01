---
id: "eol-postfix"
title: "Postfix end-of-life and support dates"
aliases:
  - "Postfix"
  - "postfix"
eol:
  product: "postfix"
  category: "server-app"
---

# Postfix end-of-life and support dates

> [Postfix](https://www.postfix.org/) is Wietse Venema's mail server that started life at IBM
> research as an alternative to the widely-used Sendmail program. Postfix attempts to be fast, easy
> to administer, and secure.

Typically, the last 4 releases are supported and receive patches.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.11 | 2026-03-06 | No | 3.11.8 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.11.0.html> |
| 3.10 | 2025-02-16 | No | 3.10.15 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.10.0.html> |
| 3.9 | 2024-03-06 | No | 3.9.16 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.9.2.html> |
| 3.8 | 2023-04-17 | No | 3.8.22 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.9.2.html> |
| 3.7 | 2022-02-06 | 2026-03-06 | 3.7.24 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.9.2.html> |
| 3.6 | 2021-04-29 | 2025-02-16 | 3.6.22 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.9.2.html> |
| 3.5 | 2020-03-15 | 2024-03-06 | 3.5.29 | 2026-11-24 | <https://www.postfix.org/announcements/postfix-3.8.6.html> |
| 3.4 | 2019-02-27 | 2023-04-17 | 3.4.29 | 2023-04-19 | <https://www.postfix.org/announcements/postfix-3.7.5.html> |
| 3.3 | 2018-02-22 | 2022-02-05 | 3.3.22 | 2022-02-06 | <https://www.postfix.org/announcements/postfix-3.6.5.html> |
| 3.2 | 2017-02-28 | 2021-04-29 | 3.2.22 | 2021-04-12 | <https://www.postfix.org/announcements/postfix-3.5.10.html> |
| 3.1 | 2016-02-24 | 2020-03-15 | 3.1.15 | 2020-02-03 | <https://www.postfix.org/announcements/postfix-3.4.9.html> |
| 3.0 | 2015-02-08 | 2019-02-27 | 3.0.15 | 2019-02-26 | <https://www.postfix.org/announcements/postfix-3.3.3.html> |
| 2.11 | 2014-01-15 | 2018-02-21 | 2.11.11 | 2018-01-28 | <https://www.postfix.org/announcements/postfix-3.2.5.html> |
| 2.10 | 2013-02-11 | 2017-02-28 | 2.10.10 | 2016-05-15 | <https://www.postfix.org/announcements/postfix-3.1.1.html> |
| 2.9 | 2012-02-01 | 2016-02-24 | 2.9.15 | 2015-10-10 | <https://www.postfix.org/announcements/postfix-3.0.3.html> |
| 2.8 | 2011-01-20 | 2015-02-08 | 2.8.20 | 2015-02-08 | <https://www.postfix.org/announcements/postfix-2.11.4.html> |
| 2.6 | 2009-05-12 | 2013-02-11 | 2.6.19 | 2013-02-04 | <https://www.postfix.org/announcements/postfix-2.9.6.html> |
| 2.5 | 2008-01-24 | 2012-02-06 | 2.5.17 | 2012-02-06 | <https://www.postfix.org/announcements/postfix-2.7.8.html> |

## Product details

- **addedAt**: 2022-08-13
- **category**: server-app
- **permalink**: /postfix
- **versionCommand**: postconf mail_version
- **releasePolicyLink**: <https://www.postfix.org/announcements.html>

### Identifiers

- **purl**: `pkg:github/vdukhovni/postfix`
- **repology**: postfix
- **cpe**: `cpe:/a:postfix:postfix`
- **cpe**: `cpe:2.3:a:postfix:postfix`

### Auto

- **methods**:
  - **git**: <https://github.com/vdukhovni/postfix.git>
    - regex_exclude:
      - `^v[0-2]\.`
      - `^v3\.[0-2]\.`
