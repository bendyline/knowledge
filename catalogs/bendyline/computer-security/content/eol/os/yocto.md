---
id: "eol-yocto"
title: "Yocto Project end-of-life and support dates"
aliases:
  - "Yocto Project"
  - "yocto"
  - "yocto-project"
eol:
  product: "yocto"
  category: "os"
---

# Yocto Project end-of-life and support dates

> The [Yocto Project](https://www.yoctoproject.org/) is a Linux Foundation project that helps
> developers create custom Linux-based systems and distributions regardless of the hardware
> architecture.

Long-Term Support (LTS) releases are usually made every 2 years and maintained for 2 years after
their initial release. Minor releases for supported stable and LTS branches (e.g. 3.0.1, 3.0.2,
3.1.1, …) are released on an unscheduled basis, usually when enough significant bug fixes have been
accumulated.

After the maintenance window has ended, releases can enter a community support phase if a
community maintainer steps up. Community support is best-effort, and testing usually does not cover
all initially supported platforms. A release enters End-of-Life status if no community maintainer
steps up or when there is no longer an active community maintainer for 2 months.

Yocto stable releases (e.g. 3.0, 3.1, 3.2, 3.3…) are made about every 6 months, usually in April
and October. Stable releases are maintained seven months after the initial release.

A list of releases and support level is published at <https://wiki.yoctoproject.org/wiki/Releases>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | LTS | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.1 | Blacksail | 2026-10-20 |  | 2027-04-30 | 6.1.1 | 2026-12-02 | <https://docs.yoctoproject.org/migration-guides/migration-6.1.html> |
| 6.0 | Wrynose | 2026-05-13 | Yes | 2030-04-30 | 6.0.5 | 2026-12-02 | <https://docs.yoctoproject.org/migration-guides/migration-6.0.html> |
| 5.3 | Whinlatter | 2025-12-15 |  | 2026-06-15 | 5.3.4 | 2026-05-12 | <https://docs.yoctoproject.org/migration-guides/migration-5.3.html> |
| 5.2 | Walnascar | 2025-05-07 |  | 2025-12-07 | 5.2.4 | 2025-10-14 | <https://docs.yoctoproject.org/migration-guides/migration-5.2.html> |
| 5.1 | Styhead | 2024-10-16 |  | 2025-05-16 | 5.1.4 | 2025-04-01 | <https://docs.yoctoproject.org/migration-guides/migration-5.1.html> |
| 5.0 | Scarthgap | 2024-04-29 | Yes | 2028-04-30 | 5.0.22 | 2026-12-16 | <https://docs.yoctoproject.org/migration-guides/migration-5.0.html> |
| 4.3 | Nanbield | 2023-11-09 |  | 2024-06-09 | 4.3.4 | 2024-04-09 | <https://docs.yoctoproject.org/migration-guides/migration-4.3.html> |
| 4.2 | Mickledore | 2023-05-03 |  | 2023-11-05 | 4.2.4 | 2023-12-07 | <https://docs.yoctoproject.org/migration-guides/migration-4.2.html> |
| 4.1 | Langdale | 2022-10-23 |  | 2023-05-27 | 4.1.4 | 2023-05-11 | <https://docs.yoctoproject.org/migration-guides/migration-4.1.html> |
| 4.0 | Kirkstone | 2022-04-25 | Yes | 2026-04-27 | 4.0.35 | 2026-04-29 | <https://docs.yoctoproject.org/migration-guides/migration-4.0.html> |
| 3.4 | Honister | 2021-10-25 |  | 2022-05-01 | 3.4.4 | 2022-05-12 | <https://docs.yoctoproject.org/migration-guides/migration-3.4.html> |
| 3.3 | Hardknott | 2021-04-19 |  | 2022-04-20 | 3.3.6 | 2022-04-27 | <https://docs.yoctoproject.org/migration-guides/migration-3.3.html> |
| 3.2 | Gatesgarth | 2020-11-03 |  | 2021-05-01 | 3.2.4 | 2021-05-17 | <https://docs.yoctoproject.org/migration-guides/migration-3.2.html> |
| 3.1 | Dunfell | 2020-04-21 | Yes | 2024-04-30 | 3.1.33 | 2024-05-03 | <https://docs.yoctoproject.org/migration-guides/migration-3.1.html> |
| 3.0 | Zeus | 2019-10-22 |  | 2020-08-01 | 3.0.4 | 2020-08-20 | <https://docs.yoctoproject.org/migration-guides/migration-3.0.html> |
| 2.7 | Warrior | 2019-05-01 |  | 2020-06-01 | 2.7.4 | 2020-06-02 | <https://docs.yoctoproject.org/migration-guides/migration-2.7.html> |

Changelog link template: `https://docs.yoctoproject.org/migration-guides/migration-__RELEASE_CYCLE__.html`

## Product details

- **addedAt**: 2021-10-18
- **category**: os
- **tags**: linux-distribution
- **permalink**: /yocto
- **versionCommand**: bitbake -e \| grep '^DISTRO_VERSION\\\|DISTRO_CODENAME='
- **releasePolicyLink**: <https://wiki.yoctoproject.org/wiki/Stable_Release_and_LTS>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ '\_\_CODENAME\_\_'
- **eolColumn**: Support Status

### Alternate urls

- /yocto-project

### Auto

- **methods**:
  - **git**: <https://github.com/yoctoproject/meta-yocto.git>; **regex**: `^yocto-(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.?(?P<patch>\d+)?$`

### Identifiers

- **purl**: `pkg:github/yoctoproject/meta-yocto`
- **cpe**: `cpe:2.3:a:linuxfoundation:yocto`
- **cpe**: `cpe:/a:linuxfoundation:yocto`
