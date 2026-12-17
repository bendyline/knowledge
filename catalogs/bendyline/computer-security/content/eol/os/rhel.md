---
id: "eol-rhel"
title: "Red Hat Enterprise Linux end-of-life and support dates"
aliases:
  - "Red Hat Enterprise Linux"
  - "rhel"
  - "redhat"
  - "redhatlinux"
eol:
  product: "rhel"
  category: "os"
---

# Red Hat Enterprise Linux end-of-life and support dates

> Red Hat Enterprise Linux is a Linux distribution developed by Red Hat for the commercial market.

Red Hat Enterprise Linux versions 5, 6, and 7 each deliver ten years of support in Full Support,
Maintenance Support 1, and Maintenance Support 2 Phases followed by an Extended Life Phase.
In addition, for Red Hat Enterprise Linux 5 and 6, customers may purchase annual Add-on subscriptions called Extended Life-cycle Support (ELS)
to extend limited subscription services beyond the Maintenance Support 2 Phase.

With the introduction of Red Hat Enterprise Linux version 8, Red Hat is simplifying the RHEL product phases from four to three:
Full Support, Maintenance Support, and Extended Life Phase.

## Full Support Phase

During the Full Support Phase, qualified Critical and Important Security errata advisories (RHSAs)
and Urgent and Selected High Priority Bug Fix errata advisories (RHBAs) may be released as they become available.
If available, new or improved hardware enablement and select enhanced software functionality may be provided at Red Hat’s discretion.

## Maintenance Support Phase

During the Maintenance Support Phase (called "Maintenance Support 2" for RHEL 7), qualified RHSAs and RHBAs may be released as they become available.
Other errata advisories may be delivered as appropriate.
New functionality and new hardware enablement are at the discretion of Red Hat and vary by operating system release.

## Extended Life Cycle Support (ELS)

This is offered by the [Extended Life Phase](https://access.redhat.com/support/policy/updates/errata#Extended_Life_Cycle_Phase) (which provides access to documentation and support),
during **Extended Life Cycle Support (ELS)** certain critical-impact security fixes,
selected urgent priority bug fixes, and troubleshooting for the last minor release of a given version of Red Hat Enterprise Linux.

- On RHEL 7 ELS is not available for the architectures System z (Structure A), ARM, and POWER9.
- On RHEL 6 ELS is only available for the IBM z Systems and the x86 architecture, both 32-bit and 64-bit variants.
- On RHEL 6 a specific number of packages are supported under ELS, which is listed [here](https://access.redhat.com/articles/4997301).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Full Support | Maintenance Support | Extended Life Cycle Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 2025-05-20 | 2035-05-31 | 2030-05-31 | 2035-05-31 | 2039-05-31 | 10.3 | 2026-11-11 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/10/html/10.3_release_notes/index> |
| 9 | 2022-05-18 | 2032-05-31 | 2027-05-31 | 2032-05-31 | 2036-05-31 | 9.9 | 2026-11-11 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/9/html/9.9_release_notes/index> |
| 8 | 2019-05-07 | 2029-05-31 | 2024-05-31 | 2029-05-31 | 2033-05-31 | 8.10 | 2024-05-22 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/8/html/8.10_release_notes/index> |
| 7 | 2014-06-10 | 2024-06-30 | 2019-08-06 | 2024-06-30 | 2029-05-31 | 7.9 | 2020-09-29 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/7.9_release_notes/index> |
| 6 | 2010-11-10 | 2020-11-30 | 2016-05-10 | 2020-11-30 | 2024-06-30 | 6.10 | 2018-06-19 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/6/html/6.10_release_notes/index> |
| 5 | 2007-03-15 | 2017-03-31 | 2013-01-08 | 2017-03-31 | 2020-11-30 | 5.11 | 2014-09-16 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/5/html/5.11_release_notes/index> |
| 4 | 2005-02-15 |  | 2009-03-31 | 2012-02-29 | 2017-03-31 | 4.9 | 2011-02-16 | <https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/4/html/4.9_release_notes/index> |

Changelog link template: `https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/__RELEASE_CYCLE__/html/__LATEST___release_notes/index`

## Product details

- **addedAt**: 2019-05-29
- **category**: os
- **tags**: red-hat linux-distribution
- **iconSlug**: redhat
- **permalink**: /rhel
- **versionCommand**: cat /etc/redhat-release
- **releasePolicyLink**: <https://access.redhat.com/support/policy/updates/errata>
- **LTSLabel**: \<abbr title='Extended Life Cycle Support'\>ELS\</abbr\>
- **eoasColumn**: Full Support
- **eolColumn**: Maintenance Support
- **eoesColumn**: Extended Life Cycle Support

### Alternate urls

- /redhat
- /redhatlinux

### Identifiers

- **cpe**: `cpe:/o:redhat:enterprise_linux`
- **cpe**: `cpe:2.3:o:redhat:enterprise_linux`

### Auto

- **methods**:
  - json_releases: <https://access.redhat.com/product-life-cycles/api/v1/products?name=Red%20Hat%20Enterprise%20Linux>; **selector**: `$.data[0].versions[*]`
    - **fields**:
      - **releaseCycle**: `$.name`
      - **releaseDate**: \$.phases\[?(@.name == 'General availability')\].date
      - **eoas**: \$.phases\[?(@.name == 'Full support')\].date
      - **eol**: \$.phases\[?(@.name == 'Maintenance support')\].date
      - **eoes**: \$.phases\[?(@.name == 'Extended life cycle support (ELS) add-on')\].date
