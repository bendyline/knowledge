---
id: "eol-red-hat-build-of-openjdk"
title: "Red Hat build of OpenJDK end-of-life and support dates"
aliases:
  - "Red Hat build of OpenJDK"
  - "red-hat-build-of-openjdk"
  - "redhat-openjdk"
  - "redhat-jdk"
  - "red-hat-openjdk"
  - "rh-openjdk"
  - "rhjdk"
eol:
  product: "red-hat-build-of-openjdk"
  category: "lang"
---

# Red Hat build of OpenJDK end-of-life and support dates

> [Red Hat build of OpenJDK](https://access.redhat.com/products/openjdk/) is a build of the Open
> Java Development Kit (OpenJDK) with long-term support and patches from Red Hat. It is distributed
> as part of Red Hat Enterprise Linux, but is also available with [OpenShift](https://www.redhat.com/en/technologies/cloud-computing/openshift)
> and [Red Hat Middleware](https://developers.redhat.com/middleware). It is available on Linux,
> Windows, macOS, and as container images.

This page covers the Red Hat build of OpenJDK production packages, which require a
[valid entitlement](https://access.redhat.com/articles/1299013#OpenJDK_Entitlements).
[Developer Builds](https://developers.redhat.com/products/openjdk/download) are released
for personal use under the [Red Hat Developer Subscription](https://developers.redhat.com/terms-and-conditions)
and are unsupported.

Red Hat only provides support for Red Hat build of OpenJDK based on LTS
OpenJDK releases (11, 17, 21…). The Red Hat build of OpenJDK release
cadence follows the OpenJDK release cadence, with a new major version every
two years (since 2021) supported for at least four years with quarterly
maintenance/security updates (typically January, April, July, and October).

Red Hat documents [the differences between Red Hat build of OpenJDK and Oracle JDK](https://access.redhat.com/solutions/2489791).

## Support

Red Hat build of OpenJDK versions can fall out of support on versions of
RHEL if the retirement date of the underlying RHEL platform precedes the
retirement date of the OpenJDK version.

OpenJDK 8 is [not supported on RHEL6](https://access.redhat.com/articles/4997301), even with
Extended Life Cycle Support (ELS) Add-on for RHEL 6.

Red Hat build of OpenJDK is one of the many builds of OpenJDK. For
recommendations on which JDK build to use, check out [whichjdk.com](https://whichjdk.com/#red-hat-openjdk).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Full support | Extended lifecycle support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25 |  | 2025-11-13 | 2030-12-31 | 2033-09-30 | 25.0.5.1.2-1.1 | 2026-11-19 | <https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/25> |
| 21 |  | 2023-11-14 | 2029-12-31 | 2031-09-30 | 21.0.13.1.2-1.2 | 2026-11-19 | <https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/21> |
| 17 |  | 2021-11-11 | 2027-12-31 | 2029-01-31 | 17.0.21.1.2-2.2 | 2026-11-19 | <https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/17> |
| 11 |  | 2018-10-01 | 2024-10-31 | 2032-01-31 | 11.0.33.1.1-1 | 2026-11-19 | <https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/11> |
| 8 | OpenJDK 8 (1.8) | 2014-10-01 | 2026-11-30 | 2032-12-31 | 1.8.0.514.b01-1.2 | 2026-11-19 | <https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/8> |
| 7 | OpenJDK 7 (1.7) | 2007-03-15 | 2020-06-30 | No | 1.7.0.261-2.6.22.2 | 2020-04-21 | None |
| 6 | OpenJDK 6 (1.6) | 2007-03-15 | 2016-12-31 | No | 1.6.0.41-1.13.13.1 | 2017-01-13 | None |

Changelog link template: `https://access.redhat.com/documentation/en-us/red_hat_build_of_openjdk/__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2023-07-13
- **category**: lang
- **tags**: java-distribution red-hat
- **iconSlug**: openjdk
- **permalink**: /redhat-build-of-openjdk
- **versionCommand**: java -version
- **releasePolicyLink**: <https://access.redhat.com/articles/1299013>
- **eolColumn**: Full support
- **eoesColumn**: Extended lifecycle support
- **releaseLabel**: OpenJDK \_\_RELEASE_CYCLE\_\_

### Alternate urls

- /redhat-openjdk
- /redhat-jdk
- /red-hat-openjdk
- /rh-openjdk
- /rhjdk
- /red-hat-build-of-openjdk

### Identifiers

- **purl**: `pkg:rpm/redhat/java-1.6.0-openjdk`
- **purl**: `pkg:rpm/redhat/java-1.7.0-openjdk`
- **purl**: `pkg:rpm/redhat/java-1.7.0-openjdk-headless`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk-debug`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk-headless`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk-headless-debug`
- **purl**: `pkg:rpm/redhat/java-11-openjdk`
- **purl**: `pkg:rpm/redhat/java-11-openjdk-debug`
- **purl**: `pkg:rpm/redhat/java-11-openjdk-headless-debug`
- **purl**: `pkg:rpm/redhat/java-1.6.0-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-1.7.0-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-1.8.0-openjdk-devel-debug`
- **purl**: `pkg:rpm/redhat/java-11-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-11-openjdk-devel-debug`
- **purl**: `pkg:rpm/redhat/java-17-openjdk`
- **purl**: `pkg:rpm/redhat/java-17-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-17-openjdk-headless`
- **purl**: `pkg:rpm/redhat/java-17-openjdk-headless-devel`
- **purl**: `pkg:rpm/redhat/java-21-openjdk`
- **purl**: `pkg:rpm/redhat/java-21-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-21-openjdk-headless`
- **purl**: `pkg:rpm/redhat/java-21-openjdk-headless-devel`
- **purl**: `pkg:rpm/redhat/java-25-openjdk`
- **purl**: `pkg:rpm/redhat/java-25-openjdk-devel`
- **purl**: `pkg:rpm/redhat/java-25-openjdk-headless`
- **purl**: `pkg:rpm/redhat/java-25-openjdk-headless-devel`

### Auto

- **methods**:
  - json_releases: <https://access.redhat.com/product-life-cycles/api/v1/products?name=Red%20Hat%20build%20of%20OpenJDK>; **selector**: `$.data[0].versions[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.name`
        - **regex**: ^OpenJDK (?P\<major\>\\d+).\*\$
        - **template**: `{{major}}`
      - **releaseDate**: \$.phases\[?(@.name == 'General availability')\].date
      - **eol**: \$.phases\[?(@.name == 'Full support')\].date
      - **eoes**: \$.phases\[?(@.name == 'Extended life cycle support (ELS) 1')\].date
  - **red-hat-build-of-openjdk**: <https://access.redhat.com/hydra/rest/securitydata/csaf.json>
    - **packages**:
      - **6**: java-1.6.0-openjdk
      - **7**: java-1.7.0-openjdk
      - **8**: java-1.8.0-openjdk
      - **11**: java-11-openjdk
      - **17**: java-17-openjdk
      - **21**: java-21-openjdk
      - **25**: java-25-openjdk
