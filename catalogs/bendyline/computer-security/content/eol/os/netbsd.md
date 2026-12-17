---
id: "eol-netbsd"
title: "NetBSD end-of-life and support dates"
aliases:
  - "NetBSD"
  - "netbsd"
eol:
  product: "netbsd"
  category: "os"
---

# NetBSD end-of-life and support dates

> [NetBSD](https://www.netbsd.org/) is a free, fast, secure, and extremely portable UNIX-like
> operating system.

NetBSD makes new major [releases](https://www.netbsd.org/releases/) approximately every 2–3 years,
with point releases occurring every 6–12 months for the latest and prior major release. One month
after a new major release, support typically ends for the NetBSD major release 2 versions prior.
NetBSD also releases daily snapshots of the development source code tree as
[NetBSD-current][current].

## [Supported Branches](https://releng.netbsd.org/ "NetBSD Release Engineering Status Site")

At any given time, typically [3 branches](https://www.netbsd.org/releases/release-map.html#maintenance "NetBSD Maintenance Branches")
of NetBSD are [supported with security patches](https://www.netbsd.org/support/security/ "Security and NetBSD")
and bug fixes:

- [NetBSD-current][current]: Snapshots of the development branch.
- [The Latest Major Release](https://www.netbsd.org/releases/#formal "NetBSD Latest Formal Release"):
  The latest major [formal release][formal] of NetBSD.
- [The Prior Major Release](https://www.netbsd.org/releases/#supported "NetBSD Supported Releases"):
  The previous major [formal release][formal] of NetBSD (the release before the previous release is
  typically supported for one month after a new major release, leading to 4 releases being currently
  supported).

NetBSD publishes security advisories on the
[announcement mailing list](https://www.netbsd.org/mailinglists/#netbsd-announce "General NetBSD Announcements Mailing List"),
the [security announcements mailing list](https://www.netbsd.org/mailinglists/#security-announce "Announcements of NetBSD Security Advisories"),
and the [tech-security discussion mailing list](https://www.netbsd.org/mailinglists/#tech-security "NetBSD Security Discussion Mailing List").
[RSS feeds](https://netbsd.org/changes/rss.html "NetBSD RSS Feeds") providing
[news](https://www.netbsd.org/changes/rss-netbsd.xml "NetBSD News RSS Feed") and
[security](https://www.netbsd.org/support/security/rss-advisories.xml "NetBSD Security RSS Feed")
information are also available.

[formal]: https://www.netbsd.org/releases/formal.html "NetBSD Formal Releases"
[current]: https://www.netbsd.org/releases/current.html "NetBSD-current"

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 11 | 2026-07-30 | No | No | 11.1 | 2026-11-02 | <https://www.netbsd.org/releases/formal-11/NetBSD-11.1.html> |
| 10 | 2024-03-28 | 2026-07-30 | No | 10.2 | 2026-09-15 | <https://www.netbsd.org/releases/formal-10/NetBSD-10.2.html> |
| 9 | 2020-02-14 | 2024-03-28 | 2026-08-31 | 9.5 | 2026-08-31 | <https://www.netbsd.org/releases/formal-9/NetBSD-9.5.html> |
| 8 | 2018-07-17 | 2020-02-14 | 2024-05-04 | 8.3 | 2024-05-04 | <https://www.netbsd.org/releases/formal-8/NetBSD-8.3.html> |
| 7 | 2015-09-25 | 2018-07-17 | 2020-06-30 | 7.2 | 2018-08-29 | <https://www.netbsd.org/releases/formal-7/NetBSD-7.2.html> |
| 6 | 2012-10-17 | 2015-09-25 | 2018-08-23 | 6.1.5 | 2014-09-22 | <https://www.netbsd.org/releases/formal-6/NetBSD-6.1.5.html> |
| 5 | 2009-04-29 | 2012-10-17 | 2015-11-11 | 5.2.3 | 2014-11-15 | <https://www.netbsd.org/releases/formal-5/NetBSD-5.2.3.html> |
| 4 | 2007-12-19 | 2009-04-29 | Yes | 4.0.1 | 2008-10-14 | <https://www.netbsd.org/releases/formal-4/NetBSD-4.0.1.html> |
| 3 | 2005-12-23 | 2007-12-19 | 2009-05-30 | 3.1 | 2006-11-04 | <https://www.netbsd.org/releases/formal-3/NetBSD-3.1.html> |
| 2 | 2004-12-09 | 2005-12-23 | 2008-08-21 | 2.1 | 2005-11-02 | <https://www.netbsd.org/releases/formal-2.0/NetBSD-2.1.html> |
| 1 | 1994-10-26 | 2004-12-09 | 2006-05-17 | 1.6.2 | 2004-03-01 | <https://www.netbsd.org/releases/formal-1.6/NetBSD-1.6.2.html> |

Changelog link template: `https://www.netbsd.org/releases/formal-__RELEASE_CYCLE__/NetBSD-__LATEST__.html`

## Product details

- **addedAt**: 2022-10-31
- **category**: os
- **tags**: bsd-distribution unix-distribution
- **iconSlug**: netbsd
- **permalink**: /netbsd
- **versionCommand**: uname -r
- **releasePolicyLink**: <https://www.netbsd.org/releases/>
- **eoasColumn**: true
- **staleReleaseThresholdDays**: 1095

### Identifiers

- **cpe**: `cpe:/o:netbsd:netbsd`
- **cpe**: `cpe:2.3:o:netbsd:netbsd`

### Auto

- **methods**:
  - version_table: <https://www.netbsd.org/releases/formal.html>; name_column: Version; date_column: Released; **regex**: ^NetBSD (?P\<version\>\\d+(?:\\.\\d+)\*); **template**: `{{version}}`
  - release_table: <https://www.netbsd.org/releases/formal.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^NetBSD (?P\<value\>\\d+)(?:\\.\\d+)\*\$
      - **eol**: End of support
