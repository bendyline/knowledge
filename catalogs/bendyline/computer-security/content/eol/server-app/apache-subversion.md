---
id: "eol-apache-subversion"
title: "Apache Subversion end-of-life and support dates"
aliases:
  - "Apache Subversion"
  - "apache-subversion"
  - "svn"
  - "subversion"
eol:
  product: "apache-subversion"
  category: "server-app"
---

# Apache Subversion end-of-life and support dates

> [Apache Subversion](https://subversion.apache.org/) is an open-source full-featured
> centralized version control system.

Starting with 1.15, all release lines are supported for at least 3 years. A release line becomes
EOL once it has been supported for at least 3 years and there is a newer minor release line that
is at least 6 months old. The latest release line receives full support, while older supported
release lines only receive security fixes and critical bugfixes.

Previously, regular releases were supported for 6 months and LTS releases for 4 years.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.15 | 2026-10-08 |  | No | 1.15.0 | 2026-10-08 | <https://subversion.apache.org/docs/release-notes/1.15.html> |  |
| 1.14 | 2020-05-27 | Yes | No | 1.14.5 | 2024-12-08 | <https://subversion.apache.org/docs/release-notes/1.14.html> | 1095 |
| 1.13 | 2019-10-30 |  | Yes | 1.13.0 | 2019-10-30 | <https://subversion.apache.org/docs/release-notes/1.13.html> |  |
| 1.12 | 2019-04-24 |  | Yes | 1.12.2 | 2019-07-24 | <https://subversion.apache.org/docs/release-notes/1.12.html> |  |
| 1.11 | 2018-10-30 |  | Yes | 1.11.1 | 2019-01-11 | <https://subversion.apache.org/docs/release-notes/1.11.html> |  |
| 1.10 | 2018-04-12 | Yes | Yes | 1.10.8 | 2022-04-12 | <https://subversion.apache.org/docs/release-notes/1.10.html> |  |
| 1.9 | 2015-08-05 | Yes | Yes | 1.9.12 | 2019-07-24 | <https://subversion.apache.org/docs/release-notes/1.9.html> |  |
| 1.8 | 2013-06-18 | Yes | Yes | 1.8.19 | 2017-08-10 | <https://subversion.apache.org/docs/release-notes/1.8.html> |  |
| 1.7 | 2011-10-11 | Yes | Yes | 1.7.22 | 2015-08-14 | <https://subversion.apache.org/docs/release-notes/1.7.html> |  |
| 1.6 | 2009-03-20 | Yes | Yes | 1.6.23 | 2013-05-31 | <https://subversion.apache.org/docs/release-notes/1.6.html> |  |
| 1.5 | 2008-06-19 | Yes | Yes | 1.5.9 | 2010-12-22 | <https://subversion.apache.org/docs/release-notes/1.5.html> |  |
| 1.4 | 2006-09-10 | Yes | Yes | 1.4.6 | 2007-12-20 | <https://subversion.apache.org/docs/release-notes/1.4.html> |  |
| 1.3 | 2005-12-30 | Yes | Yes | 1.3.2 | 2006-05-31 | <https://subversion.apache.org/docs/release-notes/1.3.html> |  |
| 1.2 | 2005-05-21 | Yes | Yes | 1.2.3 | 2005-08-25 | <https://subversion.apache.org/docs/release-notes/1.2.html> |  |
| 1.1 | 2004-09-29 | Yes | Yes | 1.1.4 | 2005-04-01 | <https://subversion.apache.org/docs/release-notes/1.1.html> |  |
| 1.0 | 2004-02-23 | Yes | Yes | 1.0.9 | 2004-10-13 | None |  |

Changelog link template: `https://subversion.apache.org/docs/release-notes/__RELEASE_CYCLE__.html`

## Product details

- **addedAt**: 2024-08-09
- **category**: server-app
- **iconSlug**: subversion
- **permalink**: /apache-subversion
- **releasePolicyLink**: <https://subversion.apache.org/roadmap.html>
- **eolColumn**: Support
- **staleReleaseThresholdDays**: 730

### Alternate urls

- /svn
- /subversion

### Identifiers

- **repology**: subversion

### Auto

- **methods**:
  - xml_versions: <https://subversion.apache.org/docs/release-notes/release-history.html>; **selector**: li
    - **name**:
      - **selector**: b
      - **regex**: `^Subversion\s+(?P<value>[1-9]\d*\.\d+\.\d+)$`
    - **date**:
      - **selector**: `:scope`
      - **regex**: Subversion.+\\((?P\<value\>\\w+, \\d+ \\w+ \\d\{4\}).\*\$
