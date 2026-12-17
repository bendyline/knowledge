---
id: "eol-python"
title: "Python end-of-life and support dates"
aliases:
  - "Python"
  - "python"
eol:
  product: "python"
  category: "lang"
---

# Python end-of-life and support dates

> [Python](https://www.python.org/) is an interpreted, high-level, general-purpose programming
> language.

The end-of-life is scheduled 5 years after the first release but can be adjusted by the release
manager of each branch. Every release gets:

- 2 years of planned releases with bugfixes.
- 3 years of only security fixes and source distribution without precompiled binaries

The detailed release information (including schedules) can be found among [Release PEPs](https://peps.python.org/topic/release/)

A Python release only supports a Windows platform while Microsoft considers the platform under
extended support. Python 3.8 was the last version to support Windows 7.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | pep |
| --- | --- | --- | --- | --- | --- | --- |
| 3.15 | 2026-10-09 | 2028-10-09 | 2031-10-31 | 3.15.3 | 2026-12-08 | PEP-0790 |
| 3.14 | 2025-10-07 | 2027-10-01 | 2030-10-31 | 3.14.11 | 2026-12-08 | PEP-0745 |
| 3.13 | 2024-10-07 | 2026-10-01 | 2029-10-31 | 3.13.18 | 2026-10-25 | PEP-0719 |
| 3.12 | 2023-10-02 | 2025-04-02 | 2028-10-31 | 3.12.16 | 2026-10-25 | PEP-0693 |
| 3.11 | 2022-10-24 | 2024-04-01 | 2027-10-31 | 3.11.18 | 2026-10-25 | PEP-0664 |
| 3.10 | 2021-10-04 | 2023-04-05 | 2026-10-01 | 3.10.22 | 2026-10-01 | PEP-0619 |
| 3.9 | 2020-10-05 | 2022-05-17 | 2025-10-31 | 3.9.25 | 2025-10-31 | PEP-0596 |
| 3.8 | 2019-10-14 | 2021-05-03 | 2024-10-07 | 3.8.20 | 2024-09-06 | PEP-0569 |
| 3.7 | 2018-06-27 | 2020-06-27 | 2023-06-27 | 3.7.17 | 2023-06-05 | PEP-0537 |
| 3.6 | 2016-12-23 | 2018-12-24 | 2021-12-23 | 3.6.15 | 2021-09-03 | PEP-0494 |
| 3.5 | 2015-09-13 | Yes | 2020-09-30 | 3.5.10 | 2020-09-05 | PEP-0478 |
| 3.4 | 2014-03-16 | Yes | 2019-03-18 | 3.4.10 | 2019-03-18 | PEP-0429 |
| 3.3 | 2012-09-29 | Yes | 2017-09-29 | 3.3.7 | 2017-09-19 | PEP-0398 |
| 3.2 | 2011-02-20 | Yes | 2016-02-20 | 3.2.6 | 2014-10-12 | PEP-0392 |
| 2.7 | 2010-07-03 | Yes | 2020-01-01 | 2.7.18 | 2020-04-19 | PEP-0373 |
| 3.1 | 2009-06-27 | Yes | 2012-04-09 | 3.1.5 | 2012-04-06 | PEP-0375 |
| 3.0 | 2008-12-03 | Yes | 2009-06-27 | 3.0.1 | 2009-02-12 | PEP-0361 |
| 2.6 | 2008-10-01 | Yes | 2013-10-29 | 2.6.9 | 2013-10-29 | PEP-0361 |
| 2.5 | 2006-09-19 | Yes | 2011-05-26 | 2.5.6 | 2011-05-28 | PEP-0356 |
| 2.4 | 2004-11-30 | Yes | 2008-12-19 | 2.4.6 | 2008-12-19 | PEP-0320 |
| 2.3 | 2003-07-29 | Yes | 2008-03-11 | 2.3.7 | 2008-03-11 | PEP-0283 |
| 2.2 | 2001-12-21 | Yes | 2003-05-30 | 2.2.3 | 2003-05-30 | PEP-0251 |
| 2.1 | 2001-04-17 | Yes | 2002-04-09 | 2.1.3 | 2002-04-09 | PEP-0226 |

Changelog link template: `https://www.python.org/downloads/release/python-{{"__LATEST__" | replace:'.',''}}/`

## Product details

- **addedAt**: 2019-05-27
- **category**: lang
- **iconSlug**: python
- **permalink**: /python
- **versionCommand**:

  python --version

  \# or alternatively\
  python3 --version

- **releasePolicyLink**: <https://devguide.python.org/versions/>
- **eoasColumn**: true

### Custom fields

- **name**: pep; **display**: api-only; **label**: PEP; **description**: Python Enhancement Proposal (PEP) document for this release; **link**: <https://peps.python.org/topic/release/>

### Identifiers

- **purl**: `pkg:generic/python`
- **purl**: `pkg:deb/ubuntu/python`
- **purl**: `pkg:deb/ubuntu/python3.15`
- **purl**: `pkg:deb/ubuntu/python3.14`
- **purl**: `pkg:deb/ubuntu/python3.13`
- **purl**: `pkg:deb/ubuntu/python3.12`
- **purl**: `pkg:deb/ubuntu/python3.11`
- **purl**: `pkg:deb/ubuntu/python3.10`
- **purl**: `pkg:deb/ubuntu/python3.9`
- **purl**: `pkg:deb/ubuntu/python3.8`
- **purl**: `pkg:deb/ubuntu/python3.7`
- **purl**: `pkg:deb/ubuntu/python3.6`
- **purl**: `pkg:deb/ubuntu/python3.5`
- **purl**: `pkg:deb/ubuntu/python3.4`
- **purl**: `pkg:deb/ubuntu/python3.3`
- **purl**: `pkg:deb/ubuntu/python3.2`
- **purl**: `pkg:deb/ubuntu/python3.1`
- **purl**: `pkg:deb/ubuntu/python3.0`
- **purl**: `pkg:deb/ubuntu/python2.7`
- **purl**: `pkg:deb/ubuntu/python2.6`
- **purl**: `pkg:deb/ubuntu/python2.5`
- **purl**: `pkg:deb/ubuntu/python2.4`
- **purl**: `pkg:deb/ubuntu/python2.3`
- **purl**: `pkg:deb/ubuntu/python2.2`
- **purl**: `pkg:deb/ubuntu/python2.1`
- **purl**: `pkg:deb/debian/python`
- **purl**: `pkg:deb/debian/python3.15`
- **purl**: `pkg:deb/debian/python3.14`
- **purl**: `pkg:deb/debian/python3.13`
- **purl**: `pkg:deb/debian/python3.11`
- **purl**: `pkg:deb/debian/python3.9`
- **purl**: `pkg:deb/debian/python3.7`
- **purl**: `pkg:deb/debian/python3.5`
- **purl**: `pkg:deb/debian/python3.4`
- **purl**: `pkg:deb/debian/python3.2`
- **purl**: `pkg:deb/debian/python3.1`
- **purl**: `pkg:deb/debian/python2.7`
- **purl**: `pkg:deb/debian/python2.6`
- **purl**: `pkg:deb/debian/python2.5`
- **purl**: `pkg:deb/debian/python2.4`
- **purl**: `pkg:deb/debian/python2.3`
- **purl**: `pkg:deb/debian/python2.2`
- **purl**: `pkg:deb/debian/python2.1`
- **purl**: `pkg:deb/debian/python1.5`
- **purl**: `pkg:rpm/fedora/python3.15`
- **purl**: `pkg:rpm/fedora/python3.14`
- **purl**: `pkg:rpm/fedora/python3.13`
- **purl**: `pkg:rpm/fedora/python3.12`
- **purl**: `pkg:rpm/fedora/python3.11`
- **purl**: `pkg:rpm/fedora/python3.10`
- **purl**: `pkg:rpm/fedora/python3.9`
- **purl**: `pkg:rpm/fedora/python3.8`
- **purl**: `pkg:rpm/fedora/python3.6`
- **purl**: `pkg:rpm/fedora/python3.5`
- **purl**: `pkg:rpm/amzn/python`
- **purl**: `pkg:rpm/amzn/python2`
- **purl**: `pkg:rpm/amzn/python3`
- **purl**: `pkg:rpm/redhat/python`
- **purl**: `pkg:rpm/redhat/python2`
- **purl**: `pkg:rpm/redhat/python3`
- **purl**: `pkg:rpm/redhat/python27`
- **purl**: `pkg:rpm/redhat/python38`
- **purl**: `pkg:rpm/redhat/python39`
- **purl**: `pkg:rpm/redhat/python3.11`
- **purl**: `pkg:rpm/redhat/python3.12`
- **purl**: `pkg:rpm/centos/python`
- **purl**: `pkg:rpm/centos/python2`
- **purl**: `pkg:rpm/centos/python3`
- **purl**: `pkg:docker/library/python`
- **purl**: `pkg:docker/circleci/python`
- **purl**: `pkg:docker/bitnami/python`
- **purl**: `pkg:github/python/cpython`
- **repology**: python
- **cpe**: `cpe:/a:python:python`
- **cpe**: `cpe:2.3:a:python:python`

### Auto

- **methods**:
  - **git**: <https://github.com/python/cpython.git>; **regex**: `^v(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.?(?P<patch>\d+)?$`
  - release_table: <https://devguide.python.org/versions/>
    - **fields**:
      - **releaseCycle**: Branch
      - **releaseDate**: First release
      - **eol**: End of life
