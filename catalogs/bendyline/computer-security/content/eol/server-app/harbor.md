---
id: "eol-harbor"
title: "Harbor end-of-life and support dates"
aliases:
  - "Harbor"
  - "harbor"
eol:
  product: "harbor"
  category: "server-app"
---

# Harbor end-of-life and support dates

> [Harbor](https://goharbor.io/) is an open-source registry server that stores and distributes
> container images and other artifacts. It is a graduated CNCF project.

The latest 3 minor releases are supported with critical community and security issues. Each minor release is maintained for approximately 9 months.

{: .warning }

> This page tracks the Harbor open-source edition. VMWare's Harbor Registry, the enterprise
> edition by VMWare is documented at [/vmware-harbor-registry](/vmware-harbor-registry).

## Upgrade Policy

Upgrades are only supported from the n-2 minor release. For example, upgrading from 2.9 to 2.11 is supported, but upgrading from 2.8 to 2.11 is not.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.16 | 2026-11-10 | No | 2.16.0 | 2026-11-10 | <https://github.com/goharbor/harbor/releases/tag/v2.16.0> |
| 2.15 | 2026-03-20 | No | 2.15.5 | 2026-11-12 | <https://github.com/goharbor/harbor/releases/tag/v2.15.5> |
| 2.14 | 2025-09-17 | No | 2.14.6 | 2026-10-23 | <https://github.com/goharbor/harbor/releases/tag/v2.14.6> |
| 2.13 | 2025-04-09 | 2026-11-10 | 2.13.6 | 2026-10-06 | <https://github.com/goharbor/harbor/releases/tag/v2.13.6> |
| 2.12 | 2024-11-05 | 2026-03-20 | 2.12.4 | 2025-05-23 | <https://github.com/goharbor/harbor/releases/tag/v2.12.4> |
| 2.11 | 2024-06-04 | 2025-09-17 | 2.11.2 | 2024-11-19 | <https://github.com/goharbor/harbor/releases/tag/v2.11.2> |
| 2.10 | 2023-12-14 | 2025-04-09 | 2.10.3 | 2024-07-04 | <https://github.com/goharbor/harbor/releases/tag/v2.10.3> |
| 2.9 | 2023-08-31 | 2024-11-08 | 2.9.5 | 2024-07-01 | <https://github.com/goharbor/harbor/releases/tag/v2.9.5> |
| 2.8 | 2023-04-13 | 2024-06-04 | 2.8.6 | 2024-04-22 | <https://github.com/goharbor/harbor/releases/tag/v2.8.6> |
| 2.7 | 2022-12-16 | 2023-12-14 | 2.7.4 | 2023-11-30 | <https://github.com/goharbor/harbor/releases/tag/v2.7.4> |
| 2.6 | 2022-08-28 | 2023-08-31 | 2.6.4 | 2023-02-22 | <https://github.com/goharbor/harbor/releases/tag/v2.6.4> |
| 2.5 | 2022-04-07 | 2023-04-13 | 2.5.6 | 2023-02-23 | <https://github.com/goharbor/harbor/releases/tag/v2.5.6> |
| 2.4 | 2021-10-25 | 2022-12-16 | 2.4.3 | 2022-08-03 | <https://github.com/goharbor/harbor/releases/tag/v2.4.3> |
| 2.3 | 2021-06-17 | 2022-08-28 | 2.3.5 | 2021-12-15 | <https://github.com/goharbor/harbor/releases/tag/v2.3.5> |
| 2.2 | 2021-02-23 | 2022-04-07 | 2.2.4 | 2021-10-25 | <https://github.com/goharbor/harbor/releases/tag/v2.2.4> |
| 2.1 | 2020-09-18 | 2021-10-25 | 2.1.6 | 2021-07-09 | <https://github.com/goharbor/harbor/releases/tag/v2.1.6> |
| 2.0 | 2020-05-13 | 2021-06-17 | 2.0.6 | 2021-02-05 | <https://github.com/goharbor/harbor/releases/tag/v2.0.6> |
| 1.10 | 2019-12-12 | 2021-02-23 | 1.10.19 | 2024-09-20 | <https://github.com/goharbor/harbor/releases/tag/v1.10.19> |
| 1.9 | 2019-09-17 | 2020-09-18 | 1.9.4 | 2019-12-31 | <https://github.com/goharbor/harbor/releases/tag/v1.9.4> |

Changelog link template: `https://github.com/goharbor/harbor/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-07-05
- **category**: server-app
- **tags**: cncf linux-foundation
- **iconSlug**: harbor
- **permalink**: /harbor
- **releasePolicyLink**: <https://github.com/goharbor/harbor/blob/main/RELEASES.md>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/goharbor/harbor`
- **purl**: `pkg:docker/goharbor/harbor-core`
- **purl**: `pkg:docker/goharbor/harbor-exporter`
- **purl**: `pkg:docker/goharbor/harbor-jobservice`
- **purl**: `pkg:docker/goharbor/harbor-portal`
- **purl**: `pkg:docker/goharbor/harbor-registryctl`
- **purl**: `pkg:docker/goharbor/registry-photon`
- **purl**: `pkg:docker/bitnami/harbor-registry`
- **purl**: `pkg:docker/bitnami/harbor-core`
- **purl**: `pkg:docker/bitnami/harbor-exporter`
- **purl**: `pkg:docker/bitnami/harbor-jobservice`
- **purl**: `pkg:docker/bitnami/harbor-portal`
- **purl**: `pkg:docker/bitnami/harbor-registryctl`
- **purl**: `pkg:oci/harbor-core?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-jobservice?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-portal?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-registry?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-registryctl?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-core-fips?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-jobservice-fips?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-portal-fips?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-registry-fips?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-registryctl-fips?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:oci/harbor-core?repository_url=quay.io/goharbor`
- **purl**: `pkg:oci/harbor-portal?repository_url=quay.io/goharbor`
- **purl**: `pkg:oci/harbor-jobservice?repository_url=quay.io/goharbor`
- **cpe**: `cpe:2.3:a:linuxfoundation:harbor`

### Auto

- **methods**:
  - github_releases: goharbor/harbor
