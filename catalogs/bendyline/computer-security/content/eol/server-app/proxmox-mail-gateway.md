---
id: "eol-proxmox-mail-gateway"
title: "Proxmox Mail Gateway end-of-life and support dates"
aliases:
  - "Proxmox Mail Gateway"
  - "proxmox-mail-gateway"
  - "pmg"
eol:
  product: "proxmox-mail-gateway"
  category: "server-app"
---

# Proxmox Mail Gateway end-of-life and support dates

> [Proxmox Mail Gateway](https://www.proxmox.com/en/products/proxmox-mail-gateway/overview) Proxmox Mail Gateway is an open-source email security solution helping you to protect your mail server against spam, viruses, Trojans, and phishing emails.

Proxmox Mail Gateway releases follow the Debian release cycle.
Each major version is based on a corresponding Debian release and is supported for as long as that Debian release receives standard support - approximately 3 years.
Proxmox typically provides an overlap period of roughly one year of security and critical bug fixes for the previous major version after a new major version is released, to allow time for upgrades.

Only the latest minor release within each major cycle receives updates; upgrading to the latest minor version within a supported major cycle is always recommended.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 9 | 2025-10-01 | No | 9.1 | 2026-06-11 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-9-1> |
| 8 | 2023-06-29 | 2026-08-31 | 8.2 | 2025-02-27 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-8-2> |
| 7 | 2021-07-15 | 2024-07-31 | 7.4 | 2024-02-29 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-7-0> |
| 6 | 2019-08-27 | 2022-09-30 | 6.4 | 2021-03-30 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-6-4> |
| 5 | 2018-01-23 | 2020-08-31 | 5.2 | 2019-03-26 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-5-2> |
| 4 | 2015-01-20 | 2018-06-30 | 4.1 | 2016-08-22 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-mail-gateway-4-1-released> |

Changelog link template: `https://pmg.proxmox.com/wiki/index.php/Roadmap`

## Product details

- **addedAt**: 2026-06-01
- **category**: server-app
- **tags**: proxmox
- **iconSlug**: proxmox
- **permalink**: /proxmox-mail-gateway
- **versionCommand**: pmgversion -v
- **releasePolicyLink**: <https://pmg.proxmox.com/wiki/index.php/Roadmap>

### Alternate urls

- /pmg

### Identifiers

- **purl**: `pkg:github/proxmox/pmg-api`
