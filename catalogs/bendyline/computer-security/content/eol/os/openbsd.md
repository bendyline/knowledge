---
id: "eol-openbsd"
title: "OpenBSD end-of-life and support dates"
aliases:
  - "OpenBSD"
  - "openbsd"
eol:
  product: "openbsd"
  category: "os"
---

# OpenBSD end-of-life and support dates

> [The OpenBSD project](https://www.openbsd.org/) produces a free, multi-platform 4.4BSD-based
> UNIX-like operating system. Portability, standardization, correctness, proactive
> security and integrated cryptography are emphasized.

OpenBSD has a new release every six months. Only the two most recent releases receive security and
reliability fixes for the base system.

## [Release Flavors](https://www.openbsd.org/faq/faq5.html#Flavors "OpenBSD FAQ, Flavors Section")

- `-release`: The version of OpenBSD shipped every six months.
- `-current`: The development branch. Every six months, `-current` is tagged and becomes the next
  `-release`.
- `-stable`: The `-release` branch, plus patches found on the [OpenBSD errata page](https://www.openbsd.org/errata.html).
  Very important fixes are backported to the supported `-stable` branches.

OpenBSD publishes announcements and security advisories on the [announcement mailing list](https://lists.openbsd.org/cgi-bin/mj_wwwusr?func=lists-long-full&extra=announce).
There's an RSS feed for [errata](https://undeadly.org/errata/errata.rss "Undeadly Errata RSS feed")
as well.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life |
| --- | --- | --- |
| 8.0 | 2026-10-20 | 2027-11-01 |
| 7.9 | 2026-05-19 | 2027-06-01 |
| 7.8 | 2025-10-22 | 2026-10-20 |
| 7.7 | 2025-04-28 | 2026-05-19 |
| 7.6 | 2024-10-08 | 2025-10-22 |
| 7.5 | 2024-04-05 | 2025-04-28 |
| 7.4 | 2023-10-16 | 2024-10-08 |
| 7.3 | 2023-04-10 | 2024-04-05 |
| 7.2 | 2022-10-20 | 2023-10-16 |
| 7.1 | 2022-04-21 | 2023-04-10 |
| 7.0 | 2021-10-14 | 2022-10-20 |
| 6.9 | 2021-05-01 | 2022-04-21 |
| 6.8 | 2020-10-18 | 2021-10-14 |
| 6.7 | 2020-05-19 | 2021-05-01 |
| 6.6 | 2019-10-17 | 2020-10-18 |
| 6.5 | 2019-05-01 | 2020-05-19 |
| 6.4 | 2018-10-18 | 2019-10-17 |
| 6.3 | 2018-04-15 | 2019-05-01 |
| 6.2 | 2017-10-09 | 2018-10-18 |
| 6.1 | 2017-04-11 | 2018-04-15 |
| 6.0 | 2016-09-01 | 2017-10-09 |
| 5.9 | 2016-03-29 | 2017-04-11 |
| 5.8 | 2015-10-18 | 2016-09-01 |
| 5.7 | 2015-05-01 | 2016-03-29 |
| 5.6 | 2014-11-01 | 2015-10-18 |
| 5.5 | 2014-05-01 | 2015-05-01 |
| 5.4 | 2013-11-01 | 2014-11-01 |
| 5.3 | 2013-05-01 | 2014-05-01 |
| 5.2 | 2012-11-01 | 2013-11-01 |
| 5.1 | 2012-05-01 | 2013-05-01 |
| 5.0 | 2011-11-01 | 2012-11-01 |
| 4.9 | 2011-05-01 | 2012-05-01 |
| 4.8 | 2010-11-01 | 2011-11-01 |
| 4.7 | 2010-05-19 | 2011-05-01 |
| 4.6 | 2009-10-18 | 2010-11-01 |
| 4.5 | 2009-05-01 | 2010-05-19 |
| 4.4 | 2008-11-01 | 2009-10-18 |
| 4.3 | 2008-05-01 | 2009-05-01 |
| 4.2 | 2007-11-01 | 2008-11-01 |
| 4.1 | 2007-05-01 | 2008-05-01 |
| 4.0 | 2006-11-01 | 2007-11-01 |
| 3.9 | 2006-05-01 | 2007-05-01 |
| 3.8 | 2005-11-01 | 2006-11-01 |
| 3.7 | 2005-05-19 | 2006-05-01 |
| 3.6 | 2004-11-01 | 2005-11-01 |
| 3.5 | 2004-05-01 | 2005-05-19 |
| 3.4 | 2003-11-01 | 2004-11-01 |
| 3.3 | 2003-05-01 | 2004-05-01 |
| 3.2 | 2002-11-01 | 2003-11-01 |
| 3.1 | 2002-05-19 | 2003-05-01 |
| 3.0 | 2001-12-01 | 2002-11-01 |
| 2.9 | 2001-06-01 | 2002-05-19 |
| 2.8 | 2000-12-01 | 2001-12-01 |
| 2.7 | 2000-06-15 | 2001-06-01 |
| 2.6 | 1999-12-01 | 2000-12-01 |
| 2.5 | 1999-05-19 | 2000-06-15 |
| 2.4 | 1998-12-01 | 1999-12-01 |
| 2.3 | 1998-05-19 | 1999-05-19 |
| 2.2 | 1997-12-01 | 1998-12-01 |
| 2.1 | 1997-06-01 | 1998-05-19 |

Changelog link template: `https://www.openbsd.org/{{'__RELEASE_CYCLE__'|replace:'.',''}}.html`

## Product details

- **addedAt**: 2022-03-11
- **category**: os
- **tags**: bsd-distribution unix-distribution
- **iconSlug**: openbsd
- **permalink**: /openbsd
- **versionCommand**: uname -r
- **latestColumn**: false

### Identifiers

- **cpe**: `cpe:2.3:o:openbsd:openbsd`
