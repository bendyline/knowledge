---
id: "eol-openzfs"
title: "OpenZFS end-of-life and support dates"
aliases:
  - "OpenZFS"
  - "openzfs"
  - "zfs"
eol:
  product: "openzfs"
  category: "app"
---

# OpenZFS end-of-life and support dates

> [OpenZFS](https://openzfs.github.io/openzfs-docs/) is an open-source storage platform that
> encompasses the functionality of traditional filesystems and volume manager. It includes
> protection against data corruption, support for high storage capacities, efficient data
> compression, snapshots and copy-on-write clones, continuous integrity checking and automatic
> repair, encryption, remote replication with ZFS send and receive, and RAID-Z. Linux and FreeBSD
> are officially supported, [with plans to support macOS in the future](https://github.com/openzfs/zfs/pull/12110).

## Release branches

OpenZFS maintains two release branches corresponding to the latest two `MAJOR.MINOR` releases: _OpenZFS current_ and _OpenZFS LTS_.

_OpenZFS current_ tracks the latest `MAJOR.MINOR` release.
This branch receive active support for the latest OpenZFS features and recently releases kernels.

_OpenZFS LTS_ tracks [the second latest](https://github.com/openzfs/zfs/issues/16945) `MAJOR.MINOR` release.
This branch may get minor updates, but won't receive support for newer kernels or features.

## Officially supported distributions

- [Fedora](https://openzfs.github.io/openzfs-docs/Getting%20Started/Fedora/index.html)
- [RHEL-based distributions](https://openzfs.github.io/openzfs-docs/Getting%20Started/RHEL-based%20distro/index.html)
- [FreeBSD](https://openzfs.github.io/openzfs-docs/Getting%20Started/FreeBSD.html)

These distributions have repositories provided directly by the OpenZFS community.
While other distributions likely will work, [they are not frequently tested and may exhibit issues](https://github.com/openzfs/zfs/issues/10333).

## Supported kernels

[Every Linux release](https://zfsonlinux.org/ "ZFS On Linux") includes a range of supported
kernels. Point releases are tagged as needed in order to support the stable kernel available from
[kernel.org](https://kernel.org).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support | LTS support | Latest version | Latest release date | supportedLinux | supportedFreeBSD | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.4 | 2025-12-18 | No | No | 2.4.5 | 2026-12-03 | 4.18 - 6.18 | 14, 15, 16 | <https://github.com/openzfs/zfs/releases/tag/zfs-2.4.5> |
| 2.3 | 2024-10-17 | 2025-12-18 | No | 2.3.10 | 2026-12-23 | 4.18 - 6.15 | 13.3+, 14.0+ | <https://github.com/openzfs/zfs/releases/tag/zfs-2.3.10> |
| 2.2 | 2023-07-27 | 2025-01-13 | No | 2.2.12 | 2026-12-01 | 4.18 - 6.15 | 13.3+, 14.0+ | <https://github.com/openzfs/zfs/releases/tag/zfs-2.2.12> |
| 2.1 | 2021-04-19 | 2023-10-12 | 2025-01-13 | 2.1.16 | 2024-12-06 | 3.10 - 6.7 | 12.2+ | <https://github.com/openzfs/zfs/releases/tag/zfs-2.1.16> |
| 2.0 | 2020-11-30 | 2021-07-02 | 2021-12-23 | 2.0.7 | 2021-12-23 | 3.10 - 5.15 | 12.2+ | <https://github.com/openzfs/zfs/releases/tag/zfs-2.0.7> |
| 0.8 | 2019-05-21 | 2020-12-14 | 2020-12-14 | 0.8.6 | 2020-12-14 | 2.6.32 - 5.9 | N/A | <https://github.com/openzfs/zfs/releases/tag/zfs-0.8.6> |

Changelog link template: `https://github.com/openzfs/zfs/releases/tag/zfs-__LATEST__`

## Product details

- **addedAt**: 2021-09-22
- **category**: app
- **iconSlug**: openzfs
- **permalink**: /openzfs
- **versionCommand**: zpool get version \[zpool name\]
- **releasePolicyLink**: <https://github.com/openzfs/zfs/blob/master/RELEASES.md>
- **eoasColumn**: Active support
- **eolColumn**: LTS support

### Alternate urls

- /zfs

### Custom fields

- **name**: supportedLinux; **display**: api-only; **label**: Linux; **description**: Supported Linux kernel versions
- **name**: supportedFreeBSD; **display**: api-only; **label**: FreeBSD; **description**: Supported FreeBSD versions

### Identifiers

- **purl**: `pkg:github/openzfs/zfs`
- **repology**: openzfs
- **cpe**: `cpe:/a:openzfs:openzfs`
- **cpe**: `cpe:2.3:a:openzfs:openzfs`

### Auto

- **methods**:
  - github_releases: openzfs/zfs; **regex**: `^zfs-(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
