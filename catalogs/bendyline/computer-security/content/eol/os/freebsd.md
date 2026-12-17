---
id: "eol-freebsd"
title: "FreeBSD end-of-life and support dates"
aliases:
  - "FreeBSD"
  - "freebsd"
eol:
  product: "freebsd"
  category: "os"
---

# FreeBSD end-of-life and support dates

> [FreeBSD](https://www.freebsd.org) is an operating system used to power modern servers, desktops,
> and embedded platforms.

Each release is supported by the Security Officer for a limited time only. Under the current support
model, each major version's stable branch is explicitly supported for 5 years, while each
point release is only supported for three months after the next point release.

The Expected EoL (end-of-life) column indicates the earliest date on which support for that branch
or release will end. Please note that these dates may be pushed back if circumstances warrant it.

The FreeBSD Security Officer provides security advisories for `-STABLE` Branches and the Security
Branches. Advisories are not issued for the `-CURRENT` Branch, which is primarily oriented towards
FreeBSD developers.

The `*-STABLE` branch tags have names like `stable/10`. The corresponding builds have names like
`FreeBSD 10.1-STABLE`. Each FreeBSD Release has an associated Security Branch. The Security
Branch tags have names like `releng/10.1`. The corresponding builds have names like `FreeBSD 10.1-RELEASE-p4`.

{: .note-title }

> Upcoming Change
>
> [Starting with FreeBSD 15.x](https://lists.freebsd.org/archives/freebsd-announce/2024-July/000143.html)
> each major version's stable branch will be supported for 4 years, instead of the current 5.
> 13.5 and 14.6 will be supported until 5 years after 13.0 and 14.0 respectively.
> The support duration for individual point releases will remain until "next point release + 3 months".
> A release cadence is being established so a new minor release from one of the supported
> stable branches will happen most quarters.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | End of life | Changelog |
| --- | --- | --- | --- | --- |
| 15.2 | releng/15.2 | 2026-12-15 | 2027-09-30 | <https://www.freebsd.org/releases/15.2R/relnotes/> |
| 14.5 | releng/14.5 | 2026-09-08 | 2027-06-30 | <https://www.freebsd.org/releases/14.5R/relnotes/> |
| 15.1 | releng/15.1 | 2026-06-16 | 2027-03-31 | <https://www.freebsd.org/releases/15.1R/relnotes/> |
| 14.4 | releng/14.4 | 2026-03-10 | 2026-12-31 | <https://www.freebsd.org/releases/14.4R/relnotes/> |
| 15.0 | releng/15.0 | 2025-12-02 | 2026-09-30 | <https://www.freebsd.org/releases/15.0R/relnotes/> |
| 15 | stable/15 | 2025-12-02 | 2029-12-31 | None |
| 14.3 | releng/14.3 | 2025-06-10 | 2026-06-30 | <https://www.freebsd.org/releases/14.3R/relnotes/> |
| 13.5 | releng/13.5 | 2025-03-11 | 2026-04-30 | <https://www.freebsd.org/releases/13.5R/relnotes/> |
| 14.2 | releng/14.2 | 2024-12-03 | 2025-09-30 | <https://www.freebsd.org/releases/14.2R/relnotes/> |
| 13.4 | releng/13.4 | 2024-09-17 | 2025-06-30 | <https://www.freebsd.org/releases/13.4R/relnotes/> |
| 14.1 | releng/14.1 | 2024-06-04 | 2025-03-31 | <https://www.freebsd.org/releases/14.1R/relnotes/> |
| 13.3 | releng/13.3 | 2024-03-05 | 2024-12-31 | <https://www.freebsd.org/releases/13.3R/relnotes/> |
| 14.0 | releng/14.0 | 2023-11-20 | 2024-09-30 | <https://www.freebsd.org/releases/14.0R/relnotes/> |
| 14 | stable/14 | 2023-11-20 | 2028-11-30 | None |
| 13.2 | releng/13.2 | 2023-04-11 | 2024-06-30 | <https://www.freebsd.org/releases/13.2R/relnotes/> |
| 12.4 | releng/12.4 | 2022-12-05 | 2023-12-31 | <https://www.freebsd.org/releases/12.4R/relnotes/> |
| 13.1 | releng/13.1 | 2022-05-16 | 2023-07-31 | <https://www.freebsd.org/releases/13.1R/relnotes/> |
| 12.3 | releng/12.3 | 2021-12-07 | 2023-03-31 | <https://www.freebsd.org/releases/12.3R/relnotes/> |
| 13.0 | releng/13.0 | 2021-04-13 | 2022-08-31 | <https://www.freebsd.org/releases/13.0R/relnotes/> |
| 13 | stable/13 | 2021-04-13 | 2026-04-30 | None |
| 12.2 | releng/12.2 | 2020-10-27 | 2022-03-31 | <https://www.freebsd.org/releases/12.2R/relnotes/> |
| 11.4 | releng/11.4 | 2020-06-16 | 2021-09-30 | <https://www.freebsd.org/releases/11.4R/relnotes/> |
| 12.1 | releng/12.1 | 2019-11-04 | 2021-01-31 | <https://www.freebsd.org/releases/12.1R/relnotes/> |
| 11.3 | releng/11.3 | 2019-07-09 | 2020-09-30 | <https://www.freebsd.org/releases/11.3R/relnotes/> |
| 12.0 | releng/12.0 | 2018-12-11 | 2020-02-29 | <https://www.freebsd.org/releases/12.0R/relnotes/> |
| 12 | stable/12 | 2018-12-11 | 2023-12-31 | None |
| 11.2 | releng/11.2 | 2018-06-28 | 2019-10-31 | <https://www.freebsd.org/releases/11.2R/relnotes/> |
| 10.4 | releng/10.4 | 2017-10-03 | 2018-10-31 | <https://www.freebsd.org/releases/10.4R/relnotes/> |
| 11.1 | releng/11.1 | 2017-07-26 | 2018-09-30 | <https://www.freebsd.org/releases/11.1R/relnotes/> |
| 11.0 | releng/11.0 | 2016-10-10 | 2017-11-30 | <https://www.freebsd.org/releases/11.0R/relnotes/> |
| 11 | stable/11 | 2016-10-10 | 2021-09-30 | None |
| 10.3 | releng/10.3 | 2016-04-04 | 2018-04-30 | <https://www.freebsd.org/releases/10.3R/relnotes/> |
| 10.2 | releng/10.2 | 2015-08-13 | 2016-12-31 | <https://www.freebsd.org/releases/10.2R/relnotes/> |
| 10.1 | releng/10.1 | 2014-11-14 | 2016-12-31 | <https://www.freebsd.org/releases/10.1R/relnotes/> |
| 9.3 | releng/9.3 | 2014-07-16 | 2016-12-31 | <https://www.freebsd.org/releases/9.3R/relnotes/> |
| 10.0 | releng/10.0 | 2014-01-20 | 2015-02-28 | <https://www.freebsd.org/releases/10.0R/relnotes/> |
| 10 | stable/10 | 2014-01-20 | 2018-10-31 | None |
| 9.2 | releng/9.2 | 2013-09-30 | 2014-12-31 | <https://www.freebsd.org/releases/9.2R/relnotes/> |
| 8.4 | releng/8.4 | 2013-06-09 | 2015-08-01 | <https://www.freebsd.org/releases/8.4R/relnotes/> |
| 9.1 | releng/9.1 | 2012-12-30 | 2014-12-31 | <https://www.freebsd.org/releases/9.1R/relnotes/> |
| 8.3 | releng/8.3 | 2012-04-18 | 2014-04-30 | <https://www.freebsd.org/releases/8.3R/relnotes/> |
| 9.0 | releng/9.0 | 2012-01-10 | 2013-03-31 | <https://www.freebsd.org/releases/9.0R/relnotes/> |
| 9 | stable/9 | 2012-01-10 | 2016-12-31 | None |
| 7.4 | releng/7.4 | 2011-02-24 | 2013-02-28 | <https://www.freebsd.org/releases/7.4R/relnotes/> |
| 8.2 | releng/8.2 | 2011-02-24 | 2012-07-31 | <https://www.freebsd.org/releases/8.2R/relnotes/> |
| 8.1 | releng/8.1 | 2010-07-23 | 2012-07-31 | <https://www.freebsd.org/releases/8.1R/relnotes/> |
| 7.3 | releng/7.3 | 2010-03-23 | 2012-03-31 | <https://www.freebsd.org/releases/7.3R/relnotes/> |
| 8.0 | releng/8.0 | 2009-11-25 | 2010-11-30 | <https://www.freebsd.org/releases/8.0R/relnotes/> |
| 8 | stable/8 | 2009-11-25 | 2015-08-01 | None |
| 7.2 | releng/7.2 | 2009-05-04 | 2010-06-30 | <https://www.freebsd.org/releases/7.2R/relnotes/> |
| 7.1 | releng/7.1 | 2009-01-04 | 2011-02-28 | <https://www.freebsd.org/releases/7.1R/relnotes/> |
| 6.4 | releng/6.4 | 2008-11-28 | 2010-11-30 | <https://www.freebsd.org/releases/6.4R/relnotes/> |
| 7.0 | releng/7.0 | 2008-02-27 | 2009-04-30 | <https://www.freebsd.org/releases/7.0R/relnotes/> |
| 7 | stable/7 | 2008-02-27 | 2013-02-28 | None |
| 6.3 | releng/6.3 | 2008-01-18 | 2010-01-31 | <https://www.freebsd.org/releases/6.3R/relnotes/> |
| 6.2 | releng/6.2 | 2007-01-15 | 2008-05-31 | <https://www.freebsd.org/releases/6.2R/relnotes/> |
| 5.5 | releng/5.5 | 2006-05-25 | 2008-05-31 | <https://www.freebsd.org/releases/5.5R/relnotes/> |
| 6.1 | releng/6.1 | 2006-05-09 | 2008-05-31 | <https://www.freebsd.org/releases/6.1R/relnotes/> |
| 6.0 | releng/6.0 | 2005-11-04 | 2007-01-31 | <https://www.freebsd.org/releases/6.0R/relnotes/> |
| 6 | stable/6 | 2005-11-04 | 2010-11-30 | None |
| 5.4 | releng/5.4 | 2005-05-09 | 2006-10-31 | <https://www.freebsd.org/releases/5.4R/relnotes/> |
| 4.11 | releng/4.11 | 2005-01-25 | 2007-01-31 | <https://www.freebsd.org/releases/4.11R/relnotes/> |
| 5.3 | releng/5.3 | 2004-11-06 | 2006-10-31 | <https://www.freebsd.org/releases/5.3R/relnotes/> |
| 4.10 | releng/4.10 | 2004-05-27 | 2007-01-31 | <https://www.freebsd.org/releases/4.10R/relnotes/> |
| 5.2 | releng/5.2 | 2004-01-09 | 2005-02-28 | <https://www.freebsd.org/releases/5.2R/relnotes/> |
| 4.9 | releng/4.9 | 2003-10-28 | 2004-08-31 | <https://www.freebsd.org/releases/4.9R/relnotes/> |
| 5.1 | releng/5.1 | 2003-06-09 | 2004-04-30 | <https://www.freebsd.org/releases/5.1R/relnotes/> |
| 4.8 | releng/4.8 | 2003-04-03 | 2004-02-28 | <https://www.freebsd.org/releases/4.8R/relnotes/> |
| 5.0 | releng/5.0 | 2003-01-14 | 2003-09-30 | <https://www.freebsd.org/releases/5.0R/relnotes/> |
| 5 | stable/5 | 2003-01-14 | 2008-05-31 | None |
| 4.7 | releng/4.7 | 2002-10-10 | 2003-07-31 | <https://www.freebsd.org/releases/4.7R/relnotes/> |
| 4.6 | releng/4.6 | 2002-06-15 | 2003-01-31 | <https://www.freebsd.org/releases/4.6R/relnotes/> |
| 4.5 | releng/4.5 | 2002-01-29 | 2002-09-30 | None |
| 4.4 | releng/4.4 | 2001-09-20 | 2002-04-30 | None |
| 4.3 | releng/4.3 | 2001-04-20 | 2001-12-31 | None |
| 4.2 | releng/4.2 | 2000-11-21 | 2001-07-31 | None |
| 4.1 | releng/4.1 | 2000-07-27 | 2001-02-28 | None |
| 3.5 | releng/3.5 | 2000-06-30 | 2001-06-30 | None |
| 4.0 | releng/4.0 | 2000-03-14 | 2000-10-31 | None |
| 4 | stable/4 | 2000-03-14 | 2007-01-31 | None |
| 3.4 | releng/3.4 | 1999-12-31 | 2000-09-30 | None |
| 3.3 | releng/3.3 | 1999-09-30 | 2000-02-29 | None |
| 3.2 | releng/3.2 | 1999-05-31 | 1999-12-31 | None |
| 3.1 | releng/3.1 | 1999-02-28 | 1999-08-31 | None |
| 3.0 | releng/3.0 | 1998-10-16 | 1999-05-31 | None |
| 2.2 | releng/2.2 | 1997-03-31 | 1998-03-31 | None |
| 2.1 | releng/2.1 | 1995-11-30 | 1997-06-30 | None |
| 2.0 | releng/2.0 | 1994-11-22 | 1996-02-28 | None |
| 1.1 | releng/1.1 | 1994-05-31 | 1995-05-31 | None |
| 1.0 | releng/1.0 | 1993-11-30 | 1994-08-31 | None |

Changelog link template: `https://www.freebsd.org/releases/__RELEASE_CYCLE__R/relnotes/`

## Product details

- **addedAt**: 2019-06-19
- **category**: os
- **tags**: bsd-distribution unix-distribution
- **iconSlug**: freebsd
- **permalink**: /freebsd
- **versionCommand**: freebsd-version
- **releasePolicyLink**: <https://www.freebsd.org/security/#sup>
- **latestColumn**: false

### Identifiers

- **cpe**: `cpe:/o:freebsd:freebsd`
- **cpe**: `cpe:2.3:o:freebsd:freebsd`

### Auto

- **methods**:
  - xml_releases: <https://www.freebsd.org/releases/>; **features**: html5lib; **selector**: #contentwrap .ulist li
    - **fields**:
      - **releaseCycle**:
        - **selector**: `:scope`
        - **regex**: ^(?\:Release )?(?P\<value\>\\d+\\.\\d+)\\s\*\\(\\w+ \\d+, \\d+\\).+\$
      - **releaseLabel**:
        - **selector**: `:scope`
        - **regex**: ^(?\:Release )?(?P\<value\>\\d+\\.\\d+)\\s\*\\(\\w+ \\d+, \\d+\\).+\$
        - **template**: `releng/{{value}}`
      - **releaseDate**:
        - **selector**: `:scope`
        - **regex**: ^(?\:Release )?\\d+\\.\\d+\\s\*\\((?P\<value\>\\w+ \\d+, \\d+)\\).+\$
  - release_table: <https://www.freebsd.org/security/unsupported/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Branch
        - **regex**: `^\w+\/(?P<value>\d+(\.\d+)?)$`
      - **releaseDate**: Release Date
      - **eol**: EoL
  - **declare**: freebsd
    - **releases**:
      - **name**: 2.0; **releaseDate**: 1994-11-22
      - **name**: 3.0; **releaseDate**: 1998-10-16
