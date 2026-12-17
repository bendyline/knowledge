---
id: "eol-virtualbox"
title: "VirtualBox end-of-life and support dates"
aliases:
  - "VirtualBox"
  - "virtualbox"
  - "vbox"
  - "oracle-virtualbox"
  - "oracle-vm-virtualbox"
eol:
  product: "virtualbox"
  category: "app"
---

# VirtualBox end-of-life and support dates

> [VirtualBox](https://www.virtualbox.org/) is a general-purpose full virtualization software.

VirtualBox release, support and EOL policies are not documented, but EOL dates for each minor version can be found on <https://www.virtualbox.org/wiki/Download_Old_Builds>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Maintenance support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 7.2 | 2025-08-14 | No | 7.2.22 | 2026-10-20 | <https://www.virtualbox.org/wiki/Changelog-7.2> |
| 7.1 | 2024-09-09 | 2026-03-31 | 7.1.18 | 2026-09-15 | <https://www.virtualbox.org/wiki/Changelog-7.1> |
| 7.0 | 2022-10-10 | 2025-03-31 | 7.0.26 | 2025-04-15 | <https://www.virtualbox.org/wiki/Changelog-7.0> |
| 6.1 | 2019-12-10 | 2024-01-31 | 6.1.50 | 2024-01-16 | <https://www.virtualbox.org/wiki/Changelog-6.1> |
| 6.0 | 2018-12-18 | 2020-07-31 | 6.0.24 | 2020-07-14 | <https://www.virtualbox.org/wiki/Changelog-6.0> |
| 5.2 | 2017-10-17 | 2020-07-31 | 5.2.44 | 2020-10-21 | <https://www.virtualbox.org/wiki/Changelog-5.2> |
| 5.1 | 2016-07-12 | 2018-04-30 | 5.1.38 | 2018-10-24 | <https://www.virtualbox.org/wiki/Changelog-5.1> |
| 5.0 | 2015-07-09 | 2017-05-31 | 5.0.40 | 2017-04-29 | <https://www.virtualbox.org/wiki/Changelog-5.0> |
| 4.3 | 2013-10-15 | 2015-12-31 | 4.3.40 | 2016-08-23 | <https://www.virtualbox.org/wiki/Changelog-4.3> |
| 4.2 | 2012-09-13 | 2015-12-31 | 4.2.38 | 2016-09-14 | <https://www.virtualbox.org/wiki/Changelog-4.2> |
| 4.1 | 2011-07-19 | 2015-12-31 | 4.1.44 | 2015-11-11 | <https://www.virtualbox.org/wiki/Changelog-4.1> |
| 4.0 | 2010-12-22 | 2015-12-31 | 4.0.36 | 2015-11-11 | <https://www.virtualbox.org/wiki/Changelog-4.0> |

Changelog link template: `https://www.virtualbox.org/wiki/Changelog-__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2025-02-08
- **category**: app
- **tags**: oracle
- **iconSlug**: virtualbox
- **permalink**: /virtualbox
- **versionCommand**: virtualbox -h
- **eolColumn**: Maintenance support

### Alternate urls

- /vbox
- /oracle-virtualbox
- /oracle-vm-virtualbox

### Identifiers

- **repology**: virtualbox
- **cpe**: `cpe:/a:oracle:virtualbox`
- **cpe**: `cpe:2.3:a:oracle:virtualbox`

### Auto

- **methods**:
  - **virtualbox-releases**: <https://www.virtualbox.org/wiki/Download_Old_Builds>; **regex**: ^VirtualBox (?P\<value\>\\d+\\.\\d+)\$
  - **virtualbox-versions**: <https://download.virtualbox.org/virtualbox/>; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)\/$`
