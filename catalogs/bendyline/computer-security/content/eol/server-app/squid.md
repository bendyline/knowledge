---
id: "eol-squid"
title: "Squid end-of-life and support dates"
aliases:
  - "Squid"
  - "squid"
  - "squid-cache"
eol:
  product: "squid"
  category: "server-app"
---

# Squid end-of-life and support dates

> [Squid](http://www.squid-cache.org/) is a caching proxy for the web supporting HTTP, HTTPS, FTP,
> and more. It reduces bandwidth and improves response times by caching and reusing
> frequently requested web pages. It runs on most available operating systems, and is licensed
> under the GNU GPL.

## [Release schedule](https://wiki.squid-cache.org/ReleaseSchedule#future-release-schedule)

Major stable versions are released in July every 2 years. Beta branches are spawned six months
before the corresponding major stable release. A [Roadmap](https://wiki.squid-cache.org/RoadMap/)
is maintained for planned features.

[Security Advisories](https://github.com/squid-cache/squid/security/advisories)
are published on GitHub and can be [subscribed](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications#configuring-your-watch-settings-for-an-individual-repository)
with a GitHub account or via the [squid-announce](http://www.squid-cache.org/Support/mailing-lists.html#squid-announce)
mailing list. Commercial support is available from [various companies](http://www.squid-cache.org/Support/services.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 7 | 2025-07-10 | No | 7.8 | 2026-10-30 |  |
| 6 | 2023-07-06 | 2025-07-10 | 6.14 | 2025-06-24 |  |
| 5 | 2021-07-31 | 2023-07-06 | 5.9 | 2023-05-01 |  |
| 4 | 2018-07-03 | 2021-10-04 | 4.17 | 2021-10-04 |  |
| 3.5 | 2015-01-13 | 2018-08-07 | 3.5.28 | 2018-07-16 |  |
| 3.4 | 2013-12-08 | 2015-08-01 | 3.4.14 | 2015-08-01 |  |
| 3.3 | 2013-02-09 | 2015-05-01 | 3.3.14 | 2015-05-01 |  |
| 3.2 | 2012-08-14 | 2015-05-01 | 3.2.14 | 2015-05-01 |  |
| 3.1 | 2010-03-29 | 2013-01-08 | 3.1.23 | 2013-01-08 |  |
| 2.7 | 2008-05-27 | 2010-03-14 | 2.7.9 | 2010-03-14 |  |
| 3.0 | 2007-12-14 | 2011-08-27 | 3.0.26 | 2011-08-27 | <http://www.squid-cache.org/Versions/v3/3.0/> |
| 2.6 | 2006-07-01 | 2010-03-26 | 2.6.24 | 2010-03-26 | <http://www.squid-cache.org/Versions/v2/2.6/> |
| 2.5 | 2002-09-24 | 2006-05-20 | 2.5.14 | 2006-05-20 | <http://www.squid-cache.org/Versions/v2/2.5/> |
| 2.4 | 2001-03-20 | 2002-07-02 | 2.4.7 | 2002-07-02 | <http://www.squid-cache.org/Versions/v2/2.4/> |

Changelog link template: `https://github.com/squid-cache/squid/releases/tag/SQUID_{{'__LATEST__'|replace:'.':'_'}}`

## Product details

- **addedAt**: 2023-06-09
- **category**: server-app
- **permalink**: /squid
- **versionCommand**: squid -v
- **releasePolicyLink**: <https://wiki.squid-cache.org/ReleaseSchedule>

### Alternate urls

- /squid-cache

### Identifiers

- **repology**: squid
- **purl**: `pkg:deb/debian/squid`
- **purl**: `pkg:deb/ubuntu/squid`
- **purl**: `pkg:rpm/amzn/squid`
- **purl**: `pkg:rpm/redhat/squid`
- **purl**: `pkg:rpm/centos/squid`
- **purl**: `pkg:apk/alpine/squid`
- **purl**: `pkg:github/squid-cache/squid`
- **purl**: `pkg:github/squid-cache/squid2`
- **cpe**: `cpe:2.3:a:squid-cache:squid`

### Auto

- **methods**:
  - **git**: <https://github.com/squid-cache/squid>
    - **regex**:
      - `^SQUID_(?P<major>[2-3])_(?P<minor>\d)_((STABLE)?(?P<patch>\d+))$`
      - `^SQUID_(?P<major>[4-9])_(?P<minor>\d+)$`
  - **git**: <https://github.com/squid-cache/squid2.git>
    - **regex**:
      - `^SQUID_(?P<major>[2-3])_(?P<minor>\d)_((STABLE)?(?P<patch>\d+))$`
      - `^SQUID_(?P<major>[4-9])_(?P<minor>\d+)$`
