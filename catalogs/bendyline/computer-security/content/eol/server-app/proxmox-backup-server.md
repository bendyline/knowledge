---
id: "eol-proxmox-backup-server"
title: "Proxmox Backup Server end-of-life and support dates"
aliases:
  - "Proxmox Backup Server"
  - "proxmox-backup-server"
  - "pbs"
eol:
  product: "proxmox-backup-server"
  category: "server-app"
---

# Proxmox Backup Server end-of-life and support dates

> [Proxmox Backup Server](https://www.proxmox.com/en/proxmox-backup-server) is an open-source enterprise backup solution for backing up and restoring virtual machines, containers, and physical hosts.

Proxmox Backup Server releases follow the [Debian](https://wiki.debian.org/LTS) release cycle.
Each major version is based on a corresponding Debian release and is supported for as long as that Debian release receives standard support — approximately 3 years.
Proxmox typically provides an overlap period of roughly one year of security and critical bug fixes for the previous major version after a new major version is released, to allow time for upgrades.

Only the latest minor release within each major cycle receives updates; upgrading to the latest minor version within a supported major cycle is always recommended.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 4 | 2025-08-06 | No | 4.2.15 | 2026-12-01 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-backup-server-4-2> |
| 3 | 2023-06-28 | 2026-08-31 | 3.4 | 2025-04-10 | <https://www.proxmox.com/en/about/company-details/press-releases/proxmox-backup-server-3-4> |
| 2 | 2021-07-13 | 2024-07-31 | 2.4.1 | 2023-03-28 | <https://www.proxmox.com/en/news/press-releases/proxmox-backup-server-2-4> |
| 1 | 2020-11-11 | 2022-09-30 | 1.1.10 | 2021-06-16 | <https://forum.proxmox.com/threads/proxmox-backup-server-1-1-released.83728/> |

Changelog link template: `https://pbs.proxmox.com/wiki/index.php/Roadmap#Proxmox_Backup_Server___RELEASE_CYCLE__`

## Product details

- **addedAt**: 2026-05-23
- **category**: server-app
- **tags**: proxmox
- **iconSlug**: proxmox
- **permalink**: /proxmox-backup-server
- **versionCommand**: proxmox-backup-manager versions
- **releasePolicyLink**: <https://pbs.proxmox.com/docs/faq.html#how-long-will-my-proxmox-backup-server-version-be-supported>

### Alternate urls

- /pbs

### Identifiers

- **purl**: `pkg:github/proxmox/proxmox-backup`

### Auto

- **methods**:
  - **git**: <https://git.proxmox.com/git/proxmox-backup.git>
