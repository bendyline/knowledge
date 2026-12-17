---
id: "eol-openvpn"
title: "OpenVPN end-of-life and support dates"
aliases:
  - "OpenVPN"
  - "openvpn"
eol:
  product: "openvpn"
  category: "app"
---

# OpenVPN end-of-life and support dates

> [OpenVPN](https://openvpn.net/) is a widely used virtual private networking system.

OpenVPN Community Edition aka OpenVPN is a GPLv2 server and client.
OpenVPN Access Server (OpenVPN-AS) provides additional paid and proprietary features.
There is a strict dependency on [OpenSSL](https://endoflife.date/openssl)
which is documented at [Supported OpenSSL versions](https://community.openvpn.net/openvpn/wiki/SupportedVersions#SuppportedOpenSSLversions).
Windows versions older than 10 are not officially supported.

## Support

- **Full Stable**: This includes full security and bug fix support.
  Recommended for packaging, and includes Windows binaries/snapshots.
  A release stays in Full Stable Support for minimum 6 months after next major release.
- **Old Stable**: Releases are source-only, with no official binaries.
  Security and critical bug fix support.
  Other bug fixes may be delivered as appropriate.
  A minimum of 12 months long.
- **Git Tree Only**: Releases are source-only.
  Only includes critical security updates.
  A minimum of 12 months long.

This page uses the end of "Git Tree Only" support period as the End-of-Life date.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Full Stable Support | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.7 | 2026-02-11 | No | No | 2.7.10 | 2026-12-02 | <https://github.com/OpenVPN/openvpn/blob/release/2.7/ChangeLog> |
| 2.6 | 2023-01-25 | 2026-08-31 | 2028-08-31 | 2.6.24 | 2026-12-15 | <https://github.com/OpenVPN/openvpn/blob/release/2.6/ChangeLog> |
| 2.5 | 2020-10-27 | 2024-07-18 | 2025-07-31 | 2.5.11 | 2024-07-18 | <https://github.com/OpenVPN/openvpn/blob/release/2.5/ChangeLog> |
| 2.4 | 2016-12-16 | 2022-03-17 | 2023-03-31 | 2.4.12 | 2022-03-17 | <https://github.com/OpenVPN/openvpn/blob/release/2.4/ChangeLog> |
| 2.3 | 2013-01-02 | 2017-09-25 | 2021-06-30 | 2.3.18 | 2017-09-25 | <https://github.com/OpenVPN/openvpn/blob/release/2.3/ChangeLog> |
| 2.2 | 2011-04-21 | 2014-11-30 | 2015-11-30 | 2.2.3 | 2014-11-30 | <https://github.com/OpenVPN/openvpn/blob/release/2.2/ChangeLog> |
| 2.1 | 2009-12-11 | 2010-11-06 | 2011-11-30 | 2.1.4 | 2010-11-06 | <https://github.com/OpenVPN/openvpn/blob/release/2.1/ChangeLog> |

Changelog link template: `https://github.com/OpenVPN/openvpn/blob/release/__RELEASE_CYCLE__/ChangeLog`

## Product details

- **addedAt**: 2024-07-27
- **category**: app
- **iconSlug**: openvpn
- **permalink**: /openvpn
- **releasePolicyLink**: <https://community.openvpn.net/openvpn/wiki/SupportedVersions>
- **eoasColumn**: Full Stable Support

### Auto

- **methods**:
  - **git**: <https://github.com/OpenVPN/openvpn.git>

### Identifiers

- **repology**: openvpn
- **purl**: `pkg:deb/debian/openvpn`
- **purl**: `pkg:deb/ubuntu/openvpn`
- **purl**: `pkg:github/openvpn/openvpn`
