---
id: "eol-istio"
title: "Istio end-of-life and support dates"
aliases:
  - "Istio"
  - "istio"
eol:
  product: "istio"
  category: "server-app"
---

# Istio end-of-life and support dates

> [Istio](https://www.istio.io/) is a service mesh that extends Kubernetes to establish a
> programmable, application-aware network using the Envoy service proxy. Working with both
> Kubernetes and traditional workloads, Istio brings standard, universal traffic management,
> telemetry, and security to complex deployments.

Istio follows [Semantic Versioning](https://istio.io/latest/docs/releases/supported-releases/#naming-scheme).
A new minor version is released approximately once a quarter. Minor releases are supported for 6
weeks after the N+2 minor release (for example, 1.14 is supported until 6 weeks after 1.16.0 is
released).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | supportedKubernetesVersions |
| --- | --- | --- | --- | --- | --- |
| 1.32 | 2026-11-09 | 2027-06-30 | 1.32.2 | 2026-12-17 | 1.33 - 1.37 |
| 1.31 | 2026-08-31 | 2027-03-31 | 1.31.6 | 2026-12-17 | 1.32 - 1.37 |
| 1.30 | 2026-05-18 | 2026-12-16 | 1.30.10 | 2026-12-17 | 1.32 - 1.36 |
| 1.29 | 2026-02-16 | 2026-10-15 | 1.29.10 | 2026-10-22 | 1.31 - 1.35 |
| 1.28 | 2025-11-05 | 2026-07-01 | 1.28.10 | 2026-07-01 | 1.30 - 1.34 |
| 1.27 | 2025-08-11 | 2026-04-07 | 1.27.9 | 2026-04-07 | 1.29 - 1.33 |
| 1.26 | 2025-05-08 | 2025-12-22 | 1.26.8 | 2025-12-22 | 1.29 - 1.33 |
| 1.25 | 2025-03-03 | 2025-09-30 | 1.25.5 | 2025-09-03 | 1.29 - 1.32 |
| 1.24 | 2024-11-07 | 2025-06-24 | 1.24.6 | 2025-05-13 | 1.28 - 1.31 |
| 1.23 | 2024-08-14 | 2025-04-16 | 1.23.6 | 2025-04-07 | 1.27 - 1.30 |
| 1.22 | 2024-05-13 | 2025-01-22 | 1.22.8 | 2025-01-23 | 1.27 - 1.30 |
| 1.21 | 2024-03-13 | 2024-09-27 | 1.21.6 | 2024-09-23 | 1.26 - 1.29 |
| 1.20 | 2023-11-14 | 2024-06-25 | 1.20.8 | 2024-07-01 | 1.25 - 1.29 |
| 1.19 | 2023-09-05 | 2024-04-24 | 1.19.10 | 2024-04-22 | 1.25 - 1.28 |
| 1.18 | 2023-06-07 | 2024-01-04 | 1.18.7 | 2024-01-03 | 1.24 - 1.27 |
| 1.17 | 2023-02-14 | 2023-10-27 | 1.17.8 | 2023-10-11 | 1.23 - 1.26 |
| 1.16 | 2022-11-15 | 2023-07-25 | 1.16.7 | 2023-07-25 | 1.22 - 1.25 |
| 1.15 | 2022-08-31 | 2023-04-04 | 1.15.7 | 2023-04-04 | 1.22 - 1.25 |
| 1.14 | 2022-06-01 | 2022-12-27 | 1.14.6 | 2022-12-12 | 1.21 - 1.24 |
| 1.13 | 2022-02-11 | 2022-10-12 | 1.13.9 | 2022-10-11 | 1.20 - 1.23 |
| 1.12 | 2021-11-18 | 2022-07-12 | 1.12.9 | 2022-07-12 | 1.19 - 1.22 |
| 1.11 | 2021-08-12 | 2022-03-25 | 1.11.8 | 2022-03-09 | 1.18 - 1.22 |
| 1.10 | 2021-05-18 | 2022-01-07 | 1.10.6 | 2021-12-06 | 1.18 - 1.21 |
| 1.9 | 2021-02-09 | 2021-10-08 | 1.9.9 | 2021-10-08 | 1.17 - 1.20 |
| 1.8 | 2020-11-19 | 2021-05-12 | 1.8.6 | 2021-05-11 | 1.16 - 1.19 |
| 1.7 | 2020-08-21 | 2021-02-25 | 1.7.8 | 2021-02-25 | 1.16 - 1.18 |

Changelog link template: `https://istio.io/latest/news/releases/__RELEASE_CYCLE__.x/announcing-{{'__LATEST__'|drop_zero_patch}}/`

## Product details

- **addedAt**: 2023-03-31
- **category**: server-app
- **iconSlug**: istio
- **permalink**: /istio
- **versionCommand**: istioctl version
- **releasePolicyLink**: <https://istio.io/latest/docs/releases/supported-releases/#support-policy>

### Custom fields

- **name**: supportedKubernetesVersions; **display**: after-release-column; **label**: Kubernetes; **description**: Supported Kubernetes versions; **link**: <https://istio.io/latest/docs/releases/supported-releases/#support-status-of-istio-releases>

### Identifiers

- **repology**: istio
- **repology**: istioctl
- **repology**: `go:istio-pkg`
- **repology**: `go:istio-api`
- **purl**: `pkg:brew/istioctl`
- **purl**: `pkg:docker/istio/base`
- **purl**: `pkg:docker/istio/pilot`
- **purl**: `pkg:docker/istio/distroless`
- **purl**: `pkg:docker/istio/install-cni`
- **purl**: `pkg:docker/istio/app`
- **purl**: `pkg:docker/istio/proxyv2`
- **purl**: `pkg:docker/istio/operator`
- **purl**: `pkg:github/istio/istio`
- **cpe**: `cpe:2.3:a:istio:istio`

### Auto

- **methods**:
  - **git**: <https://github.com/istio/istio.git>
  - release_table: <https://istio.io/latest/docs/releases/supported-releases/>
    - **fields**:
      - **releaseCycle**: Version
      - **eol**:
        - **column**: End of Life
        - **regex**: ^\~?(?P\<value\>\\w+ \\d+(, \\d+)?).\*
      - **supportedKubernetesVersions**:
        - **column**: Supported Kubernetes Versions
        - **type**: range
