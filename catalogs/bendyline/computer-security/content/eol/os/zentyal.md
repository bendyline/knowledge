---
id: "eol-zentyal"
title: "Zentyal end-of-life and support dates"
aliases:
  - "Zentyal"
  - "zentyal"
eol:
  product: "zentyal"
  category: "os"
---

# Zentyal end-of-life and support dates

> [Zentyal](https://zentyal.com) is an easy Linux alternative to Windows Server offering native
> interoperability with Microsoft Active Directory.

{: .note }
This page tracks both the Development and Commercial editions of Zentyal.

Major versions are published every two years, when a new Ubuntu Server LTS version becomes available.
Minor versions are published between major releases, usually introducing new features.
Zentyal Server Editions are solely based on Ubuntu Server LTS.

Zentyal offers 4.5 years of official support for the Commercial Edition, including support for all
security issues, commercial technical support, and subscription services support.
For Development Edition, only the latest version is maintained.

In-place upgrades between major versions are not automatic and fresh installations are highly
recommended. It is not possible to upgrade directly from the Development Edition to a Commercial
Edition.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Development Edition Support | Commercial Support | ubuntuVersion |
| --- | --- | --- | --- | --- |
| 8 | 2024-02-29 | No | 2027-04-30 | 24.04 |
| 7 | 2021-01-31 | 2024-02-01 | 2025-04-30 | 20.04 |
| 6 | 2018-11-30 | 2021-01-01 | 2023-04-30 | 18.04 |
| 5 | 2016-11-30 | 2018-11-01 | 2021-04-30 | 16.04 |
| 4 | 2014-10-31 | 2016-01-01 | 2019-04-30 | 14.04 |
| 3.2 | 2013-09-30 | 2014-10-01 | 2018-03-31 | 12.04 |
| 3.0 | 2012-09-30 | 2013-09-01 | 2015-09-30 | 12.04 |
| 2.2 | 2011-09-30 | 2012-09-01 | 2014-09-30 | 10.04 |

## Product details

- **addedAt**: 2024-08-15
- **category**: os
- **tags**: linux-distribution
- **permalink**: /zentyal
- **releasePolicyLink**: <https://zentyal.com/release-policy/>
- **latestColumn**: false
- **eolColumn**: Development Edition Support
- **eoesColumn**: Commercial Support
- **staleReleaseThresholdDays**: 1825

### Custom fields

- **name**: ubuntuVersion; **display**: after-release-column; **label**: Ubuntu Version; **description**: Ubuntu LTS corresponding version

### Auto

- **methods**:
  - release_table: <https://zentyal.com/release-policy/>; **selector**: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Zentyal Server Edition
        - **regex**: ^Zentyal (?P\<value\>\\d+(\\.\\d+)?)(\\.X)?\$
      - **releaseDate**: Release Date
      - **eoes**: Supported Until
      - **ubuntuVersion**:
        - **column**: Base Ubuntu Server Edition
        - **regex**: ^Ubuntu LTS (?P\<value\>\\d+\\.\\d+)\$
