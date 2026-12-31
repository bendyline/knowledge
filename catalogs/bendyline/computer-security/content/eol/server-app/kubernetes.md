---
id: "eol-kubernetes"
title: "Kubernetes end-of-life and support dates"
aliases:
  - "Kubernetes"
  - "kubernetes"
  - "k8s"
eol:
  product: "kubernetes"
  category: "server-app"
---

# Kubernetes end-of-life and support dates

> [Kubernetes](https://kubernetes.io/) is an open-source container-orchestration system for
> automating computer application deployment, scaling, and management.

Kubernetes follows an N-2 support policy (meaning that the 3 most recent minor versions receive
security and bug fixes) along with a [15-week release cycle][cadence]. This results in a release
being supported for 14 months (12 months of support and 2 months of upgrade period).

Applicable fixes, including security fixes, may be backported to those three release branches,
depending on severity and feasibility. Patch releases are cut from those branches at a
[regular cadence][cadence], plus additional urgent releases, when required.
The [Release Managers group](https://kubernetes.io/releases/release-managers/) owns this decision.
For more information, see [the patch release](https://kubernetes.io/releases/patch-releases/) page,
which also lists expected release dates for future releases, along with exact EoL dates for all
active branches.

Since Kubernetes has a client-server architecture, there is a [supported version skew](https://kubernetes.io/releases/version-skew-policy/#supported-version-skew)
between the client/server, which also determines the supported component upgrade order.

[cadence]: https://github.com/kubernetes/enhancements/tree/master/keps/sig-release/2572-release-cadence "KEP-2572: Defining the Kubernetes Release Cadence"

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Maintenance Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.38 | 2026-12-16 | 2027-12-28 | 2028-02-28 | 1.38.0 | 2026-12-16 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md> |
| 1.37 | 2026-08-26 | 2027-08-28 | 2027-10-28 | 1.37.4 | 2026-12-08 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md> |
| 1.36 | 2026-04-22 | 2027-04-28 | 2027-06-28 | 1.36.8 | 2026-12-08 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md> |
| 1.35 | 2025-12-17 | 2026-12-28 | 2027-02-28 | 1.35.12 | 2026-12-08 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.35.md> |
| 1.34 | 2025-08-27 | 2026-08-27 | 2026-10-27 | 1.34.13 | 2026-10-27 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.34.md> |
| 1.33 | 2025-04-23 | 2026-04-28 | 2026-06-28 | 1.33.13 | 2026-06-11 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.33.md> |
| 1.32 | 2024-12-11 | 2025-12-28 | 2026-02-28 | 1.32.13 | 2026-02-26 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.32.md> |
| 1.31 | 2024-08-13 | 2025-08-28 | 2025-11-11 | 1.31.14 | 2025-11-11 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.31.md> |
| 1.30 | 2024-04-17 | 2025-04-28 | 2025-07-15 | 1.30.14 | 2025-06-17 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.30.md> |
| 1.29 | 2023-12-13 | 2024-12-28 | 2025-02-28 | 1.29.15 | 2025-03-11 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.29.md> |
| 1.28 | 2023-08-15 | 2024-08-28 | 2024-10-22 | 1.28.15 | 2024-10-22 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.28.md> |
| 1.27 | 2023-04-11 | 2024-04-28 | 2024-07-16 | 1.27.16 | 2024-07-17 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.27.md> |
| 1.26 | 2022-12-08 | 2023-12-28 | 2024-02-28 | 1.26.15 | 2024-03-14 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.26.md> |
| 1.25 | 2022-08-23 | 2023-08-27 | 2023-10-28 | 1.25.16 | 2023-11-15 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.25.md> |
| 1.24 | 2022-05-03 | 2023-05-28 | 2023-07-28 | 1.24.17 | 2023-08-23 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.24.md> |
| 1.23 | 2021-12-07 | 2022-12-28 | 2023-02-28 | 1.23.17 | 2023-02-22 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.23.md> |
| 1.22 | 2021-08-04 | 2022-08-28 | 2022-12-08 | 1.22.17 | 2022-12-08 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.22.md> |
| 1.21 | 2021-04-08 | 2022-04-28 | 2022-06-28 | 1.21.14 | 2022-06-15 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.21.md> |
| 1.20 | 2020-12-08 | 2021-12-28 | 2022-02-28 | 1.20.15 | 2022-01-19 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.20.md> |
| 1.19 | 2020-08-26 | 2021-08-28 | 2021-10-28 | 1.19.16 | 2021-10-27 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.19.md> |
| 1.18 | 2020-03-25 | 2021-04-28 | 2021-06-18 | 1.18.20 | 2021-06-16 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.18.md> |
| 1.17 | 2019-12-07 | Yes | 2021-01-13 | 1.17.17 | 2021-01-13 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.17.md> |
| 1.16 | 2019-09-18 | Yes | 2020-09-02 | 1.16.15 | 2020-09-02 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.16.md> |
| 1.15 | 2019-06-19 | Yes | 2020-05-06 | 1.15.12 | 2020-05-06 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.15.md> |
| 1.14 | 2019-03-25 | Yes | 2019-12-11 | 1.14.10 | 2019-12-11 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.14.md> |
| 1.13 | 2018-12-03 | Yes | 2019-10-15 | 1.13.12 | 2019-10-15 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.13.md> |
| 1.12 | 2018-09-27 | Yes | 2019-07-08 | 1.12.10 | 2019-07-08 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.12.md> |
| 1.11 | 2018-06-27 | Yes | 2019-05-01 | 1.11.10 | 2019-05-01 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.11.md> |
| 1.10 | 2018-03-26 | Yes | 2019-02-13 | 1.10.13 | 2019-02-13 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.10.md> |
| 1.9 | 2017-12-15 | Yes | 2018-09-29 | 1.9.11 | 2018-09-28 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.9.md> |
| 1.8 | 2017-09-29 | Yes | 2018-07-12 | 1.8.15 | 2018-07-11 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.8.md> |
| 1.7 | 2017-06-30 | Yes | 2018-04-04 | 1.7.16 | 2018-04-04 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.7.md> |
| 1.6 | 2017-03-28 | Yes | 2017-11-23 | 1.6.13 | 2017-11-22 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.6.md> |
| 1.5 | 2016-12-13 | Yes | 2017-10-01 | 1.5.8 | 2017-09-30 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.5.md> |
| 1.4 | 2016-09-26 | Yes | 2017-04-21 | 1.4.12 | 2017-04-20 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.4.md> |
| 1.3 | 2016-07-01 | Yes | 2016-11-01 | 1.3.10 | 2016-10-31 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.3.md> |
| 1.2 | 2016-03-16 | Yes | 2016-10-23 | 1.2.7 | 2016-10-22 | <https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.2.md> |

Changelog link template: `https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-__RELEASE_CYCLE__.md`

## Product details

- **addedAt**: 2020-07-28
- **category**: server-app
- **tags**: linux-foundation
- **iconSlug**: kubernetes
- **permalink**: /kubernetes
- **versionCommand**: kubectl version
- **releasePolicyLink**: <https://kubernetes.io/releases/patch-releases/>
- **eoasColumn**: true
- **eolColumn**: Maintenance Support

### Alternate urls

- /k8s

### Identifiers

- **purl**: `pkg:github/kubernetes/kubernetes`
- **repology**: kubernetes
- **cpe**: `cpe:2.3:a:kubernetes:kubernetes`

### Auto

- **methods**:
  - **git**: <https://github.com/kubernetes/kubernetes.git>; **regex**: `^v(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
  - release_table: <https://kubernetes.io/releases/patch-releases/#non-active-branch-history>
    - **fields**:
      - **releaseCycle**: Minor Version
      - **eol**: End Of Life Date
