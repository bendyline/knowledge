---
id: "eol-isc-dhcp"
title: "ISC DHCP end-of-life and support dates"
aliases:
  - "ISC DHCP"
  - "isc-dhcp"
eol:
  product: "isc-dhcp"
  category: "server-app"
---

# ISC DHCP end-of-life and support dates

> [ISC DHCP](https://www.isc.org/dhcp/) is an open source solution for DHCP servers, relay agents,
> and clients, both IPv4 and IPv6. It is suitable for use in high-volume and high-reliability
> applications. It [reached End-of-Life](https://www.isc.org/blogs/isc-dhcp-eol/) on October 5, 2022.

The 4.4.3-P1 and 4.1-ESV-R16-P2 versions of ISC DHCP, released on October 5, 2022, were the last
maintenance versions that ISC planned to publish. An exception might be made in case of a
significant security vulnerability, but ISC's intention is to cease actively maintaining ISC DHCP
codebase.

ISC suggests that new users consider [ISC Kea DHCP server](https://www.isc.org/kea/) or [any other
alternatives](https://en.wikipedia.org/wiki/Comparison_of_DHCP_server_software).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 4.4 | 2018-01-31 | 2022-10-05 | 4.4.3-P1 | 2022-10-05 | <https://ftp.isc.org/isc/dhcp/4.4.3-P1/dhcp-4.4.3-P1-RELNOTES> |
| 4.3 | 2014-02-04 | 2018-07-31 | 4.3.6-P1 | 2018-02-28 | <https://ftp.isc.org/isc/dhcp/4.3.6-P1/dhcp-4.3.6-P1-RELNOTES> |
| 4.2 | 2010-07-15 | 2015-08-31 | 4.2.8 | 2015-03-05 | <https://ftp.isc.org/isc/dhcp/4.2.8/dhcp-4.2.8-RELNOTES> |
| 4.1 | 2008-12-19 | 2022-10-05 | 4.1-ESV-R16-P2 | 2022-10-05 | <https://ftp.isc.org/isc/dhcp/4.1-ESV-R16-P2/dhcp-4.1-ESV-R16-P2-RELNOTES> |

Changelog link template: `https://ftp.isc.org/isc/dhcp/__LATEST__/dhcp-__LATEST__-RELNOTES`

## Product details

- **addedAt**: 2023-04-07
- **category**: server-app
- **tags**: discontinued
- **permalink**: /isc-dhcp
- **releasePolicyLink**: <https://kb.isc.org/docs/aa-00896#isc-dhcp-eol>
- **eolColumn**: Support

### Identifiers

- **repology**: dhcp
- **purl**: `pkg:docker/networkboot/dhcpd`
