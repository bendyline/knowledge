---
id: "eol-prometheus"
title: "Prometheus end-of-life and support dates"
aliases:
  - "Prometheus"
  - "prometheus"
eol:
  product: "prometheus"
  category: "server-app"
---

# Prometheus end-of-life and support dates

> [Prometheus](https://prometheus.io/) is an open-source system monitoring and alerting toolkit.
> Prometheus is part of the Cloud Native Computing Foundation (CNCF) and is released under the
> Apache 2.0 license.

## Release Cadence

Every 6 weeks, a new Prometheus minor release cycle begins. After those 6 weeks, minor releases
generally no longer receive bugfixes. If a user is impacted by a bug in a minor release, they often
need to upgrade to the latest Prometheus release.

Prometheus promises API stability within a major version and strives to avoid breaking changes for
key features. Some features, which are cosmetic, still under development, or depend on 3rd party
services, are not covered by this.

## Long-Term Support

Prometheus LTS releases only receive bug, security, and documentation fixes, but over a time window
of one year. The build toolchain is also kept up to date. The following features are excluded
from [LTS Support](https://prometheus.io/docs/introduction/release-cycle/#limitations-of-lts-support):

- features listed as `unstable` in the [API stability guarantees](https://prometheus.io/docs/prometheus/latest/stability/),
- experimental features,
- OpenBSD support.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 3.17 | 2026-12-11 |  | 2027-01-22 | 3.17.0 | 2026-12-11 | <https://github.com/prometheus/prometheus/releases/tag/v3.17.0> |
| 3.16 | 2026-11-04 |  | 2026-12-16 | 3.16.0 | 2026-11-05 | <https://github.com/prometheus/prometheus/releases/tag/v3.16.0> |
| 3.15 | 2026-09-24 |  | 2026-11-06 | 3.15.1 | 2026-10-21 | <https://github.com/prometheus/prometheus/releases/tag/v3.15.1> |
| 3.14 | 2026-08-17 |  | 2026-09-30 | 3.14.0 | 2026-08-17 | <https://github.com/prometheus/prometheus/releases/tag/v3.14.0> |
| 3.13 | 2026-07-01 | Yes | 2027-07-31 | 3.13.7 | 2026-12-09 | <https://github.com/prometheus/prometheus/releases/tag/v3.13.7> |
| 3.12 | 2026-05-28 |  | 2026-07-09 | 3.12.0 | 2026-05-28 | <https://github.com/prometheus/prometheus/releases/tag/v3.12.0> |
| 3.11 | 2026-04-02 |  | 2026-05-14 | 3.11.3 | 2026-04-27 | <https://github.com/prometheus/prometheus/releases/tag/v3.11.3> |
| 3.10 | 2026-02-25 |  | 2026-04-08 | 3.10.0 | 2026-02-25 | <https://github.com/prometheus/prometheus/releases/tag/v3.10.0> |
| 3.9 | 2026-01-06 |  | 2026-02-17 | 3.9.1 | 2026-01-07 | <https://github.com/prometheus/prometheus/releases/tag/v3.9.1> |
| 3.8 | 2025-11-28 |  | 2026-01-09 | 3.8.1 | 2025-12-16 | <https://github.com/prometheus/prometheus/releases/tag/v3.8.1> |
| 3.7 | 2025-10-15 |  | 2025-11-26 | 3.7.3 | 2025-10-30 | <https://github.com/prometheus/prometheus/releases/tag/v3.7.3> |
| 3.6 | 2025-09-17 |  | 2025-11-02 | 3.6.0 | 2025-09-21 | <https://github.com/prometheus/prometheus/releases/tag/v3.6.0> |
| 3.5 | 2025-07-14 | Yes | 2026-07-31 | 3.5.5 | 2026-07-09 | <https://github.com/prometheus/prometheus/releases/tag/v3.5.5> |
| 3.4 | 2025-05-17 |  | 2025-06-28 | 3.4.2 | 2025-06-26 | <https://github.com/prometheus/prometheus/releases/tag/v3.4.2> |
| 3.3 | 2025-04-15 |  | 2025-05-27 | 3.3.1 | 2025-05-02 | <https://github.com/prometheus/prometheus/releases/tag/v3.3.1> |
| 3.2 | 2025-02-17 |  | 2025-03-31 | 3.2.1 | 2025-02-26 | <https://github.com/prometheus/prometheus/releases/tag/v3.2.1> |
| 3.1 | 2025-01-02 |  | 2025-02-13 | 3.1.0 | 2025-01-02 | <https://github.com/prometheus/prometheus/releases/tag/v3.1.0> |
| 3.0 | 2024-11-14 |  | 2024-12-26 | 3.0.1 | 2024-11-28 | <https://github.com/prometheus/prometheus/releases/tag/v3.0.1> |
| 2.55 | 2024-10-22 |  | 2024-12-03 | 2.55.1 | 2024-11-06 | <https://github.com/prometheus/prometheus/releases/tag/v2.55.1> |
| 2.54 | 2024-08-09 |  | 2024-09-20 | 2.54.1 | 2024-08-27 | <https://github.com/prometheus/prometheus/releases/tag/v2.54.1> |
| 2.53 | 2024-06-16 | Yes | 2025-07-31 | 2.53.5 | 2025-06-30 | <https://github.com/prometheus/prometheus/releases/tag/v2.53.5> |
| 2.52 | 2024-05-08 |  | 2024-06-19 | 2.52.0 | 2024-05-08 | <https://github.com/prometheus/prometheus/releases/tag/v2.52.0> |
| 2.51 | 2024-03-19 |  | 2024-04-30 | 2.51.2 | 2024-04-10 | <https://github.com/prometheus/prometheus/releases/tag/v2.51.2> |
| 2.50 | 2024-02-22 |  | 2024-04-04 | 2.50.1 | 2024-02-26 | <https://github.com/prometheus/prometheus/releases/tag/v2.50.1> |
| 2.49 | 2024-01-15 |  | 2024-02-26 | 2.49.1 | 2024-01-15 | <https://github.com/prometheus/prometheus/releases/tag/v2.49.1> |
| 2.48 | 2023-11-15 |  | 2023-12-28 | 2.48.1 | 2023-12-08 | <https://github.com/prometheus/prometheus/releases/tag/v2.48.1> |
| 2.47 | 2023-09-06 |  | 2023-10-18 | 2.47.2 | 2023-10-12 | <https://github.com/prometheus/prometheus/releases/tag/v2.47.2> |
| 2.46 | 2023-07-25 |  | 2023-09-05 | 2.46.0 | 2023-07-25 | <https://github.com/prometheus/prometheus/releases/tag/v2.46.0> |
| 2.45 | 2023-06-23 | Yes | 2024-07-31 | 2.45.6 | 2024-06-21 | <https://github.com/prometheus/prometheus/releases/tag/v2.45.6> |
| 2.44 | 2023-05-14 |  | 2023-08-06 | 2.44.0 | 2023-05-14 | <https://github.com/prometheus/prometheus/releases/tag/v2.44.0> |
| 2.43 | 2023-03-21 |  | 2023-05-02 | 2.43.1 | 2023-05-04 | <https://github.com/prometheus/prometheus/releases/tag/v2.43.1> |
| 2.42 | 2023-01-31 |  | 2023-03-14 | 2.42.0 | 2023-01-31 | <https://github.com/prometheus/prometheus/releases/tag/v2.42.0> |
| 2.41 | 2022-12-20 |  | 2023-01-31 | 2.41.0 | 2022-12-20 | <https://github.com/prometheus/prometheus/releases/tag/v2.41.0> |
| 2.40 | 2022-11-07 |  | 2022-12-19 | 2.40.7 | 2022-12-14 | <https://github.com/prometheus/prometheus/releases/tag/v2.40.7> |
| 2.39 | 2022-10-05 |  | 2022-11-16 | 2.39.2 | 2022-11-09 | <https://github.com/prometheus/prometheus/releases/tag/v2.39.2> |
| 2.38 | 2022-08-16 |  | 2022-09-27 | 2.38.0 | 2022-08-16 | <https://github.com/prometheus/prometheus/releases/tag/v2.38.0> |
| 2.37 | 2022-07-14 | Yes | 2023-07-31 | 2.37.9 | 2023-07-28 | <https://github.com/prometheus/prometheus/releases/tag/v2.37.9> |
| 2.36 | 2022-05-30 |  | 2022-07-11 | 2.36.2 | 2022-06-20 | <https://github.com/prometheus/prometheus/releases/tag/v2.36.2> |

Changelog link template: `https://github.com/prometheus/prometheus/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-07-17
- **category**: server-app
- **tags**: linux-foundation
- **iconSlug**: prometheus
- **versionCommand**: prometheus --version
- **permalink**: /prometheus
- **releasePolicyLink**: <https://prometheus.io/docs/introduction/release-cycle/>

### Identifiers

- **repology**: prometheus
- **purl**: `pkg:docker/prom/prometheus`
- **purl**: `pkg:docker/bitnami/prometheus`
- **purl**: `pkg:docker/rapidfort/prometheus-official`
- **purl**: `pkg:oci/prometheus?repository_url=quay.io/repository/prometheus`
- **purl**: `pkg:oci/prometheus?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:github/prometheus/prometheus`
- **purl**: `pkg:golang/github.com/prometheus/prometheus`
- **cpe**: `cpe:2.3:a:prometheus:prometheus`

### Auto

- **methods**:
  - **git**: <https://github.com/prometheus/prometheus.git>
  - release_table: <https://prometheus.io/docs/introduction/release-cycle>; **selector**: `table:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: ^Prometheus (?P\<value\>\\d+\\.\\d+)\$
      - **releaseDate**: Date
      - **eol**: End of support
