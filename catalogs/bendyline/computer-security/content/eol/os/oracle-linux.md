---
id: "eol-oracle-linux"
title: "Oracle Linux end-of-life and support dates"
aliases:
  - "Oracle Linux"
  - "oracle-linux"
  - "oraclelinux"
eol:
  product: "oracle-linux"
  category: "os"
---

# Oracle Linux end-of-life and support dates

> [Oracle Linux](https://www.oracle.com/linux/) is an Open Source, free RHEL derivative developed by Oracle
> to be a 100% application binary compatible alternative to Red Hat Enterprise Linux.

## [Support Tiers](https://www.oracle.com/contracts/docs/enterprise_linux_support_policies_069172.pdf)

- **Basic Support**: Available for 10 years from the general availability of each major release.
  Includes access to patches, fixes, security patches and security alerts.
- **Premier Support**: Available for 10 years from the general availability of each major release.
  Includes access to patches, fixes, security patches and security alerts.
  Additionally, includes live kernel patching (Certain security patches that may be applied without a reboot).
- **Extended Support**: Available for a limited time, after Premier Support ends, as per agreement with Oracle.
  Includes patches and fixes for critical security errata and select high-impact critical bug fixes.
  Updates are limited to select packages listed at <https://linux.oracle.com/es/packagelist.html>.
  Also includes live kernel patching.
- **Sustaining Support**: Available after Extended support ends.
  Does not include any new security fixes or alerts.

## Differences with Upstream RHEL

- Unlike RHEL, [Oracle Linux does not support point releases once a newer one is available](https://forums.oracle.com/ords/apexds/post/what-is-the-lifecycle-of-oracle-linux-for-minor-releases-2173).
  Once a new minor point release is available, the older one is immediately considered end of life
  and users must upgrade to continue receiving security updates.
  For example, once 8.5 gets a general release, 8.4 is immediately end of life.
  Whereas on RHEL [this is not the case](https://access.redhat.com/articles/rhel-eus).
- Oracle Linux offers different support periods than upstream RHEL, with extra fees for using extended support,
  which is explained [here](https://www.oracle.com/a/ocom/docs/linux/oracle-linux-extended-support-ds.pdf).
- By default, Oracle Linux does not use the same kernel upstream RHEL uses,
  instead they support their own kernel builds called [UEK](https://docs.oracle.com/en/operating-systems/uek/),
  which may not be compatible with upstream kernels.
  [There is a Red Hat Compatible Kernel (RHCK) available as an alternative](https://forums.oracle.com/ords/apexds/post/oracle-linux-how-to-change-default-kernel-3742).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Basic/Premier Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | 2025-06-26 | 2035-06-30 | 2038-06-30 | 10.1 | 2025-12-06 | <https://docs.oracle.com/en/operating-systems/oracle-linux/10/relnotes10.1/> |
| 9 | 2022-07-06 | 2032-06-30 | 2035-06-30 | 9.8 | 2026-06-23 | <https://docs.oracle.com/en/operating-systems/oracle-linux/9/relnotes9.8/> |
| 8 | 2019-07-19 | 2029-07-31 | 2032-07-31 | 8.10 | 2024-05-28 | <https://docs.oracle.com/en/operating-systems/oracle-linux/8/relnotes8.10/> |
| 7 | 2014-07-23 | 2024-12-31 | 2029-07-31 | 7.9 | 2020-10-08 | <https://docs.oracle.com/en/operating-systems/oracle-linux/7/relnotes7.9/> |
| 6 | 2011-02-12 | 2021-03-31 | 2024-12-31 | 6.10 | 2018-07-02 | <https://docs.oracle.com/en/operating-systems/oracle-linux/6/relnotes6.10/> |

Changelog link template: `https://docs.oracle.com/en/operating-systems/oracle-linux/__RELEASE_CYCLE__/relnotes__LATEST__/`

## Product details

- **addedAt**: 2022-06-19
- **category**: os
- **tags**: linux-distribution oracle
- **iconSlug**: oracle
- **permalink**: /oracle-linux
- **versionCommand**: cat /etc/oracle-release
- **releasePolicyLink**: <https://www.oracle.com/a/ocom/docs/elsp-lifetime-069338.pdf>
- **eolColumn**: Basic/Premier Support
- **eoesColumn**: Extended Support

### Alternate urls

- /oraclelinux

### Auto

- **methods**:
  - **distrowatch**: oracle; **regex**: ^Distribution Release: Oracle( Enterprise\| Unbreakable)? Linux R?(?P\<major\>\\d+)(-U\|\\.\| Update )?(?P\<minor\>\\d+)?\$

### Identifiers

- **cpe**: `cpe:/o:oracle:linux`
- **cpe**: `cpe:2.3:o:oracle:linux`
- **purl**: `pkg:oci/oraclelinux?repository_url=container-registry.oracle.com/ords/ocr/ba/os`
- **purl**: `pkg:oci/oraclelinux?repository_url=ghcr.io/oracle`
- **purl**: `pkg:docker/library/oraclelinux`
