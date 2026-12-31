---
id: "eol-qt"
title: "Qt end-of-life and support dates"
aliases:
  - "Qt"
  - "qt"
eol:
  product: "qt"
  category: "framework"
---

# Qt end-of-life and support dates

> [Qt](https://www.qt.io/) is a widget toolkit for creating graphical user interfaces as well as
> native cross-platform applications that supports Linux, Windows, macOS, Android and embedded
> systems. It is available under
> [both commercial licenses and open-source](https://www.qt.io/development/qt-framework/qt-licensing "Licensing page on the Qt Website")
> GPL 2.0, GPL 3.0, and LGPL 3.0 licenses.

Releases follow [Semantic Versioning](https://semver.org/). There is a new minor release
[approximately every six months](https://wiki.qt.io/QtReleasing), which is supported with bug and
security fixes until the next minor release.

From Qt 6.8 onwards, every 4th minor release is designated as a Long-Term Support (LTS) release,
issued every 2 years and [maintained for 5 years](https://www.qt.io/development/qt-framework/qt-lts) exclusively for commercial license holders.
Open-source (Community Edition) users do not receive LTS benefits and are expected to update to
every new minor release approximately [every 6 months](https://www.qt.io/development/qt-framework/maintenance-periods).
For versions prior to Qt 6.8, LTS releases were supported for 3 years under commercial licenses.

Extended support beyond EOL is available as a [commercial offering](https://www.qt.io/qt-support/)
from The Qt Company. For Qt 5.15 LTS and Qt 6.5 LTS, the separate
[Extended Security Maintenance](https://doc.qt.io/qt-6/security.html#extended-security-maintenance)
subscription provides critical security patches after standard support ends.

{: .warning }

> The [KDE Project](https://kde.org/) maintains a patch collection to support [Qt 5.15 LTS](https://community.kde.org/Qt5PatchCollection)
> for open-source users. Moreover, [the code of commercial releases is made open within 12 months](https://kde.org/community/whatiskde/kdefreeqtfoundation/)
> and some level of security support still seems to continue [in the form of code patches](https://www.qt.io/blog/security-advisory-potential-integer-overflow-in-qts-http2-implementation).
> This does not reflect in the table above as we only track official releases from <https://www.qt.io>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | OSS support | Commercial support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.12 | 2026-09-30 | Yes | 2027-04-01 | 2031-09-30 | 6.12.1 | 2026-11-23 |  |
| 6.11 | 2026-03-23 |  | 2026-09-30 | 2027-03-17 | 6.11.3 | 2026-10-26 |  |
| 6.10 | 2025-10-07 |  | 2026-04-07 | 2026-10-07 | 6.10.3 | 2026-04-02 |  |
| 6.9 | 2025-04-02 |  | 2025-10-07 | 2026-04-02 | 6.9.3 | 2025-09-30 |  |
| 6.8 | 2024-10-07 | Yes | 2025-04-02 | 2029-10-08 | 6.8.3 | 2025-03-26 |  |
| 6.7 | 2024-03-28 |  | 2024-10-07 | 2025-04-02 | 6.7.3 | 2024-09-27 |  |
| 6.6 | 2023-10-09 |  | 2024-04-02 | 2024-10-09 | 6.6.3 | 2024-03-26 |  |
| 6.5 | 2023-03-31 | Yes | 2023-12-13 | 2026-03-31 | 6.5.8 | 2023-12-13 | <https://www.qt.io/blog/commercial-lts-qt-6.5.8-released> |
| 6.4 | 2022-09-28 |  | 2023-03-31 | 2023-09-28 | 6.4.3 | 2023-03-16 |  |
| 6.3 | 2022-04-11 |  | 2022-09-28 | 2023-04-11 | 6.3.2 | 2022-09-08 |  |
| 6.2 | 2021-09-30 | Yes | 2022-04-11 | 2024-09-30 | 6.2.4 | 2022-03-16 |  |
| 6.1 | 2021-05-05 |  | 2021-09-30 | 2022-05-05 | 6.1.3 | 2021-08-31 |  |
| 6.0 | 2020-12-08 |  | 2021-05-05 | 2021-12-08 | 6.0.4 | 2021-05-03 |  |
| 5.15 | 2020-05-25 | Yes | 2020-12-08 | 2025-05-25 | 5.15.17 | 2025-05-22 | <https://www.qt.io/blog/commercial-lts-qt-5.15.17-released> |
| 5.14 | 2019-12-11 |  | 2020-12-12 |  | 5.14.2 | 2020-03-30 | <https://www.qt.io/blog/qt-5.14-has-released> |
| 5.13 | 2019-06-18 |  | 2020-06-19 |  | 5.13.2 | 2019-10-28 |  |
| 5.12 | 2018-12-04 | Yes | 2021-12-05 |  | 5.12.12 | 2021-11-25 |  |
| 5.9 | 2017-05-29 |  | 2020-05-31 |  | 5.9.9 | 2019-12-16 |  |
| 5.6 | 2016-03-15 | Yes | 2019-03-16 |  | 5.6.3 | 2017-09-20 | <https://www.qt.io/blog/2017/09/21/qt-5-6-3-released> |
| 4.8 | 2011-12-15 | Yes | 2015-12-31 |  | 4.8.7 | 2015-05-26 | <https://web.archive.org/web/20240814204109/https://www.qt.io/blog/2015/05/26/qt-4-8-7-released> |

Changelog link template: `https://www.qt.io/blog/qt-{{'__LATEST__' | drop_zero_patch}}-released`

## Product details

- **addedAt**: 2021-07-09
- **category**: framework
- **iconSlug**: qt
- **permalink**: /qt
- **versionCommand**: qmake --version
- **releasePolicyLink**: <https://www.qt.io/development/qt-framework/maintenance-periods>
- **eolColumn**: OSS support
- **eoesColumn**: Commercial support

### Identifiers

- **purl**: `pkg:github/qt/qt5`
- **repology**: qt
- **cpe**: `cpe:/a:qt:qt`
- **cpe**: `cpe:2.3:a:qt:qt`

### Auto

- **methods**:
  - **git**: <https://github.com/qt/qt5.git>
