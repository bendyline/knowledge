---
id: "eol-debian"
title: "Debian end-of-life and support dates"
aliases:
  - "Debian"
  - "debian"
eol:
  product: "debian"
  category: "os"
---

# Debian end-of-life and support dates

> [Debian](https://www.debian.org/) is a free operating system for your computer. The Debian stable
> branch is the most popular edition for personal computers and network servers, and is used as the
> basis for many other Linux distributions.

At any given time, there is one stable release of Debian, which has the support of the Debian
security team. When a new stable version is released, the security team will usually cover the
previous version for a year or so, while they also cover the new/current version. Only stable is
recommended for production use.

[Debian Long-Term Support (LTS)](https://wiki.debian.org/LTS) is a project to extend the lifetime of
all Debian stable releases to (at least) 5 years on [a limited set of
architectures](https://wiki.debian.org/LTS/FAQ#What_architectures_are_supported.3F).
Debian LTS will not be handled by the Debian security team but by a separate group of volunteers
and companies. Not all packages of the Debian archive are supported by LTS, the
[debian-security-support](https://wiki.debian.org/LTS/Using#Check_for_unsupported_packages) package
can check for unsupported packages.

A commercial offering for [Extended Long-Term Support (ELTS)](https://wiki.debian.org/LTS/Extended)
is also available to further extend the lifetime of Debian releases to 10 years (5 supplementary
years after the 5 years offered by the LTS project). It is not an official Debian project.

From trixie(13) , `i386`, `armel` (except for Raspberry Pi), `mipsel`, `mips64el` architectures are no
longer supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | Debian Security Support | Debian \<abbr title="Long Term Support"\>LTS\</abbr\> | \<abbr title="Extended LTS"\>ELTS\</abbr\> | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 13 | Trixie | 2025-08-09 | 2028-08-09 | 2030-06-30 | 2035-06-30 | 13.8 | 2026-11-21 | <https://www.debian.org/News/2026/20261121> |
| 12 | Bookworm | 2023-06-10 | 2026-07-11 | 2028-06-30 | 2033-06-30 | 12.15 | 2026-07-11 | <https://www.debian.org/News/2026/2026071102> |
| 11 | Bullseye | 2021-08-14 | 2024-08-14 | 2026-08-31 | 2031-06-30 | 11.11 | 2024-08-31 | <https://lists.debian.org/debian-release/2024/06/msg00700.html> |
| 10 | Buster | 2019-07-06 | 2022-09-10 | 2024-06-30 | 2029-06-30 | 10.13 | 2022-09-10 | <https://www.debian.org/News/2022/20220910> |
| 9 | Stretch | 2017-06-17 | 2020-07-18 | 2022-07-01 | 2027-06-30 | 9.13 | 2020-07-18 | <https://lists.debian.org/debian-announce/2017/msg00003.html> |
| 8 | Jessie | 2015-04-25 | 2018-06-17 | 2020-06-30 | 2025-06-30 | 8.11 | 2018-06-23 | <https://lists.debian.org/debian-announce/2015/msg00001.html> |
| 7 | Wheezy | 2013-05-04 | 2016-04-25 | 2018-05-31 | 2020-06-30 | 7.11 | 2016-06-04 | <https://lists.debian.org/debian-announce/2013/msg00002.html> |
| 6 | Squeeze | 2011-02-06 | 2014-05-31 | 2016-02-29 |  | 6.0.10 | 2014-07-19 | <https://lists.debian.org/debian-announce/2011/msg00001.html> |
| 5 | Lenny | 2009-02-14 | 2012-02-06 | 2012-02-06 |  | 5.0.10 | 2012-03-10 | <https://lists.debian.org/debian-announce/2009/msg00002.html> |
| 4 | Etch | 2007-04-08 | 2010-02-15 | 2010-02-15 |  | 4.0r9 | 2010-05-22 | <https://lists.debian.org/debian-announce/2007/msg00002.html> |
| 3.1 | Sarge | 2005-06-06 | 2008-03-31 | 2008-03-31 |  | 3.1r8 | 2008-04-13 | <https://lists.debian.org/debian-announce/2005/msg00003.html> |
| 3.0 | Woody | 2002-07-19 | 2006-06-30 | 2006-06-30 |  | 3.0r6 | 2005-06-02 | <https://lists.debian.org/debian-announce/2002/msg00004.html> |
| 2.2 | Potato | 2000-08-15 | 2003-06-30 | 2003-06-30 |  | 2.2r7 | 2002-07-13 | <https://lists.debian.org/debian-announce/2000/msg00009.html> |
| 2.1 | Slink | 1999-03-09 | 2000-09-30 | 2000-10-30 |  | 2.1r5 | 2000-02-16 | <https://lists.debian.org/debian-announce/1999/msg00005.html> |
| 2.0 | Hamm | 1998-07-24 | 1999-02-15 | 1999-02-15 |  | 2.0r5 | 1999-02-17 | <https://lists.debian.org/debian-announce/1998/msg00015.html> |
| 1.3 | Bo | 1997-07-02 | 1998-12-08 | 1998-12-08 |  | 1.3.1 r.6 | 1998-02-03 | <https://lists.debian.org/debian-announce/1997/msg00018.html> |
| 1.2 | Rex | 1996-12-12 | 1997-10-23 | 1997-10-23 |  | 1.2 | 1996-12-12 | <https://lists.debian.org/debian-announce/1996/msg00026.html> |
| 1.1 | Buzz | 1996-06-17 | 1996-12-12 | 1996-12-12 |  | 1.1 | 1996-06-17 | <https://lists.debian.org/debian-announce/1996/msg00021.html> |

## Product details

- **addedAt**: 2019-05-29
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: debian
- **permalink**: /debian
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://wiki.debian.org/DebianReleases>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)
- **eoasColumn**: Debian Security Support
- **eolColumn**: Debian \<abbr title="Long Term Support"\>LTS\</abbr\>
- **eoesColumn**: \<abbr title="Extended LTS"\>ELTS\</abbr\>

### Identifiers

- **cpe**: `cpe:2.3:o:debian:debian_linux`
- **cpe**: `cpe:/o:debian:debian_linux`

### Auto

- **methods**:
  - **debian**: <https://salsa.debian.org/webmaster-team/webwml.git>
  - release_table: <https://www.debian.org/releases/index.en.html>; header_selector: `tr:nth-of-type(1)`; remove_if_undefined: releaseDate
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - regex_exclude: `^0\.9`
      - **codename**: Code Name
      - **releaseDate**: Release Date
      - **eoas**: End of Life (EOL)
      - **eol**: End of LTS
      - **eoes**: End of ELTS
