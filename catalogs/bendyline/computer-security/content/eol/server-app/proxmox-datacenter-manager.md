---
id: "eol-proxmox-datacenter-manager"
title: "Proxmox Datacenter Manager end-of-life and support dates"
aliases:
  - "Proxmox Datacenter Manager"
  - "proxmox-datacenter-manager"
  - "pdm"
eol:
  product: "proxmox-datacenter-manager"
  category: "server-app"
---

# Proxmox Datacenter Manager end-of-life and support dates

> [Proxmox Datacenter Manager](https://www.proxmox.com/en/products/proxmox-datacenter-manager/overview) is a centralized management solution to oversee and manage multiple nodes and clusters of Proxmox-based virtual environments.

Proxmox Datacenter Manager releases follow the [Debian](https://wiki.debian.org/LTS) release cycle.
Each major version is based on a corresponding Debian release and is supported for as long as that Debian release receives standard support - approximately 3 years.
Proxmox typically provides an overlap period of roughly one year of security and critical bug fixes for the previous major version after a new major version is released, to allow time for upgrades.

Only the latest minor release within each major cycle receives updates; upgrading to the latest minor version within a supported major cycle is always recommended.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1 | 2025-12-04 | No | 1.1 | 2026-05-28 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-datacenter-manager-1-1> |
| 0 | 2024-12-19 | 2025-12-04 | 0.1 | 2024-12-19 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-datacenter-manager-alpha> |

Changelog link template: `https://pdm.proxmox.com/docs/roadmap.html#release-history`

## Product details

- **addedAt**: 2026-06-01
- **category**: server-app
- **tags**: proxmox
- **iconSlug**: proxmox
- **permalink**: /proxmox-datacenter-manager
- **versionCommand**: proxmox-datacenter-manager-admin versions
- **releasePolicyLink**: <https://pdm.proxmox.com/docs/faq.html#how-long-will-my-proxmox-datacenter-manager-version-be-supported>

### Alternate urls

- /pdm

### Identifiers

- **purl**: `pkg:github/proxmox/proxmox-datacenter-manager`
