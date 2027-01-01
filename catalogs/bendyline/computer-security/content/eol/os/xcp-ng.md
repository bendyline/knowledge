---
id: "eol-xcp-ng"
title: "XCP-ng end-of-life and support dates"
aliases:
  - "XCP-ng"
  - "xcp-ng"
  - "xcpng"
eol:
  product: "xcp-ng"
  category: "os"
---

# XCP-ng end-of-life and support dates

> [XCP-ng](https://xcp-ng.org) is a free and open-source hypervisor based on
> [Xen](https://xenproject.org/). It is a fork of [XenServer](https://xenserver.com/), which was
> acquired by Citrix in 2013. It is a drop-in replacement for XenServer, and can be used to manage
> and run virtual machines on any hardware that supports the Xen hypervisor. XCP-ng is developed by
> a community of contributors and is available for free.

There are two kinds of XCP-ng releases: standard releases and Long-Term Support (LTS) releases.
Standard releases are supported until the next release, plus a few months to give the users some
time to transition. LTS releases are supported for 5 years.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 8.3 | 2024-10-07 | Yes | 2028-11-30 | 8.3.0 | 2024-08-23 | <https://docs.xcp-ng.org/releases/release-8-3/> |
| 8.2 | 2020-11-18 | Yes | 2025-09-16 | 8.2.1 | 2022-01-03 | <https://docs.xcp-ng.org/releases/release-8-2/> |
| 8.1 | 2020-03-31 |  | 2021-03-31 | 8.1.0 | 2020-03-25 | <https://docs.xcp-ng.org/releases/release-8-1/> |
| 8.0 | 2019-07-25 |  | 2020-11-13 | 8.0.0 | 2019-07-18 |  |
| 7.6 | 2018-10-31 |  | 2020-03-30 | 7.6.0 | 2018-10-10 |  |
| 7.5 | 2018-08-10 |  | 2019-07-25 | 7.5.0 | 2018-08-09 |  |
| 7.4 | 2018-03-31 |  | 2018-10-31 | 7.4.0 | 2018-03-31 |  |

## Product details

- **addedAt**: 2023-02-08
- **category**: os
- **tags**: linux-foundation
- **permalink**: /xcp-ng
- **versionCommand**: software-version
- **releasePolicyLink**: <https://xcp-ng.org/docs/releases.html>
- **eolColumn**: Support

### Alternate urls

- /xcpng

### Identifiers

- **purl**: `pkg:github/xcp-ng/xcp-ng-release`

### Auto

- **methods**:
  - **git**: <https://github.com/xcp-ng/xcp-ng-release.git>
  - release_table: <https://docs.xcp-ng.org/releases/#lts-releases>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Released
      - **eol**:
        - **column**: Support until
        - **regex**: `.*(?P<value>\d{4}-\d{2}-\d{2}).*`
