---
id: "eol-almalinux"
title: "AlmaLinux OS end-of-life and support dates"
aliases:
  - "AlmaLinux OS"
  - "almalinux"
  - "alma-linux"
  - "alma"
eol:
  product: "almalinux"
  category: "os"
---

# AlmaLinux OS end-of-life and support dates

> [AlmaLinux OS](https://almalinux.org/) is an open source, community-owned and governed, forever-free enterprise Linux distribution.
> It is focused on long-term stability, providing a robust production-grade platform.
> AlmaLinux OS is binary-compatible with [RHEL](https://www.redhat.com/en/technologies/linux-platforms/enterprise-linux).
> It is owned and controlled by the non-profit AlmaLinux OS Foundation,
> and managed by a community-elected board of directors and the self-managed AlmaLinux Engineering Steering Committee.

AlmaLinux OS attempts to release regular updates within 1 business day of RHEL.
Each release, like RHEL, comes with a 10-year lifecycle.
Major releases are typically available within a few days to a couple weeks following a major RHEL release.

## Improvements and differences from RHEL

### Lifecycles

Unlike RHEL, each minor version reaches its end of life when the new version is released.
For example, AlmaLinux OS 9.2 reached its end of life with the release of AlmaLinux OS 9.3.

### Feature additions

In June 2023, Red Hat announced that they would no longer be providing the source code
that AlmaLinux and others used to build RHEL-like OSes for public consumption without the creation of a user account.
The user agreement indicates that Red Hat reserves the right to terminate a relationship with anyone who uses Red Hat's code to create a distribution.
AlmaLinux has agreed to build their OS in the way that Red Hat requested.
As a result of that change, the project has also been able to adopt differentiations from Red Hat to better serve its community.
Those differences are outlined in each version's release notes but primarily include extending hardware support that RHEL has removed,
adding architecture support beyond what Red Hat provides,
and enabling support for technologies like KVM and SPICE.

### CVE and bug patches

Occasionally, the AlmaLinux community requests a bug or security flaw be patched ahead of it being patched in RHEL.
When the AlmaLinux project complies with those requests, there is an announcement that comes with the release.
Additionally, the patch included outside the upstream release cycle is reverted in the event that a patch is eventually released upstream.
One example of this was with [CVE-2024-1086](https://almalinux.org/blog/2024-04-02-xz-and-cve-2024-1086/).

You can also see a full list of modified packages for each version of AlmaLinux OS on the [AlmaLinux Wiki](https://wiki.almalinux.org/development/Modified-packages.html).

### Additional supported architectures

AlmaLinux OS supports additional architectures beyond those provided by RHEL.
See the [release notes](https://wiki.almalinux.org/release-notes/) for the full list of supported architectures for each release.

### Support

The AlmaLinux community provides support for itself in the various places that the community gathers.
Commercial support, Extended Life Cycle Support (ELS), and live kernel patching are available through third party providers.
AlmaLinux provides a list of those companies who have also sponsored the project on the website's front page.

*[RHEL]: Red Hat Enterprise Linux

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | 2025-05-27 | 2030-05-31 | 2035-05-31 | 10.3 | 2026-11-16 | <https://wiki.almalinux.org/release-notes/10.3.html> |
| 9 | 2022-05-26 | 2027-05-31 | 2032-05-31 | 9.9 | 2026-11-16 | <https://wiki.almalinux.org/release-notes/9.9.html> |
| 8 | 2021-03-30 | 2024-05-31 | 2029-05-31 | 8.10 | 2024-05-28 | <https://wiki.almalinux.org/release-notes/8.10.html> |

Changelog link template: `https://wiki.almalinux.org/release-notes/__LATEST__.html`

## Product details

- **addedAt**: 2022-03-20
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: almalinux
- **permalink**: /almalinux
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://wiki.almalinux.org/release-notes/>
- **eoasColumn**: true

### Alternate urls

- /alma-linux
- /alma

### Identifiers

- **cpe**: `cpe:/o:almalinux:almalinux`
- **cpe**: `cpe:2.3:o:almalinux:almalinux`

### Auto

- **methods**:
  - version_table: <https://wiki.almalinux.org/release-notes/>; name_column: Release; date_column: Release Date; **regex**: `^(?P<version>\d+\.\d+)$`; **template**: `{{version}}`
  - release_table: <https://wiki.almalinux.org/release-notes/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+)\.0$`
      - **releaseDate**: Release Date
  - xml_releases: <https://wiki.almalinux.org/release-notes/>; **selector**: h3 + p
    - **fields**:
      - **releaseCycle**:
        - **selector**: `:scope`
        - **regex**: ^Version (?P\<value\>\\d+).+\$
      - **eoas**:
        - **selector**: `:scope`
        - **regex**: ^.+will have active support until (?P\<value\>\\d+ \\w+ \\d+).+\$
      - **eol**:
        - **selector**: `:scope`
        - **regex**: ^.+security support until (?P\<value\>\\d+ \\w+ \\d+).+\$
