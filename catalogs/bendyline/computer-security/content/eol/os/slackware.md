---
id: "eol-slackware"
title: "Slackware Linux end-of-life and support dates"
aliases:
  - "Slackware Linux"
  - "slackware"
  - "slackwarelinux"
  - "slackware-linux"
eol:
  product: "slackware"
  category: "os"
---

# Slackware Linux end-of-life and support dates

> [Slackware](http://www.slackware.com/) is a general-purpose GNU/Linux distribution that aims to be
> most ["UNIX-like", simple and stable](http://www.slackware.com/info/). It strives to minimize the
> number of changes to upstream software releases. It is the oldest actively developed GNU/Linux
> distribution with development being led by creator Patrick Volkerding continuously since 1993.

There are several releases of Slackware Linux supported concurrently.
A [stability-based release cycle](http://www.slackware.com/faq/do_faq.php?faq=general#4) is used, and
therefore releases are not due on a fixed schedule. A new release is usually made once every few
years.

Slackware's `-current` development tree closely follows bleeding edge of upstream releases. The
latest stable release gets bug and security fixes, while previous non-End-of-Life releases receive
only security patches.

Slackware officially supports 32-bit non-PAE (i586-compatible), 32-bit PAE (i686-compatible) and
64-bit x86 processors. Unofficial builds are available for the arm and s/390 architectures.

Security Advisories are published on <http://www.slackware.com/security/>, and can be subscribed
via the [slackware-security](http://www.slackware.com/lists/) mailing list.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 15.0 | 2022-02-03 | No | 15.0 | 2022-02-03 | <http://www.slackware.com/announce/15.0.php> |
| 14.2 | 2016-07-01 | 2024-01-01 | 14.2 | 2016-07-01 | <http://www.slackware.com/announce/14.2.php> |
| 14.1 | 2013-11-07 | 2024-01-01 | 14.1 | 2013-11-07 | <http://www.slackware.com/announce/14.1.php> |
| 14.0 | 2012-09-28 | 2024-01-01 | 14.0 | 2012-09-28 | <http://www.slackware.com/announce/14.0.php> |
| 13.37 | 2011-04-28 | 2018-07-05 | 13.37 | 2011-04-28 | <http://www.slackware.com/announce/13.37.php> |
| 13.1 | 2010-05-24 | 2018-07-05 | 13.1 | 2010-05-24 | <http://www.slackware.com/announce/13.1.php> |
| 13.0 | 2009-08-28 | 2018-07-05 | 13.0 | 2009-08-28 | <http://www.slackware.com/announce/13.0.php> |
| 12.2 | 2008-12-11 | 2013-12-09 | 12.2 | 2008-12-11 | <http://www.slackware.com/announce/12.2.php> |
| 12.1 | 2008-05-02 | 2013-12-09 | 12.1 | 2008-05-02 | <http://www.slackware.com/announce/12.1.php> |
| 12.0 | 2007-07-02 | 2012-08-01 | 12.0 | 2007-07-02 | <http://www.slackware.com/announce/12.0.php> |
| 11.0 | 2006-10-03 | 2012-08-01 | 11.0 | 2006-10-03 | <http://www.slackware.com/announce/11.0.php> |
| 10.2 | 2005-09-15 | 2012-08-01 | 10.2 | 2005-09-15 | <http://www.slackware.com/announce/10.2.php> |
| 10.1 | 2005-02-07 | 2012-08-01 | 10.1 | 2005-02-07 | <http://www.slackware.com/announce/10.1.php> |
| 10.0 | 2004-06-23 | 2012-08-01 | 10.0 | 2004-06-23 | <http://www.slackware.com/announce/10.0.php> |
| 9.1 | 2003-09-26 | 2012-08-01 | 9.1 | 2003-09-26 | <http://www.slackware.com/announce/9.1.php> |
| 9.0 | 2003-03-18 | 2012-08-01 |  |  | <http://www.slackware.com/announce/9.0.php> |
| 8.1 | 2002-06-19 | 2012-08-01 | 8.1 | 2002-06-19 | <https://mirrors.slackware.com/slackware/slackware-8.1/ANNOUNCE.8_1> |
| 8.0 | 2001-07-01 | 2003-03-29 | 8.0 | 2001-07-01 | <https://mirrors.slackware.com/slackware/slackware-8.0/ANNOUNCE.TXT> |

Changelog link template: `http://www.slackware.com/announce/__RELEASE_CYCLE__.php`

## Product details

- **addedAt**: 2022-10-29
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: slackware
- **permalink**: /slackware
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <http://www.slackware.com/faq/do_faq.php?faq=general#4>
- **latestColumn**: false
- **staleReleaseThresholdDays**: 1825

### Alternate urls

- /slackwarelinux
- /slackware-linux

### Identifiers

- **cpe**: `cpe:/o:slackware:slackware_linux`
- **cpe**: `cpe:2.3:o:slackware:slackware_linux`

### Auto

- **methods**:
  - **distrowatch**: slackware; **regex**: ^Distribution Release: Slackware (Linux )?(?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\$
