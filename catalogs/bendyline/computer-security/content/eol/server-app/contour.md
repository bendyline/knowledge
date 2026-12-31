---
id: "eol-contour"
title: "Contour end-of-life and support dates"
aliases:
  - "Contour"
  - "contour"
eol:
  product: "contour"
  category: "server-app"
---

# Contour end-of-life and support dates

> [Contour](https://projectcontour.io/) is an ingress controller for Kubernetes
> that works by deploying [Envoy](https://www.envoyproxy.io/) as a reverse proxy and load balancer.
> Contour supports dynamic configuration updates out of the box while maintaining a lightweight profile.

Contour follows [Semantic Versioning](https://semver.org/).
New releases are made on demand rather than on a fixed schedule.

Contour supports a single release track at a time: when a new release is published, the previous release is
no longer supported. Supported releases receive fixes for security and other critical bugs.
Before May 2026, the latest three releases were supported.

A [compatibility matrix](https://projectcontour.io/resources/compatibility-matrix/) is published
for compatibility with the Envoy/Kubernetes versions supported for every release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Bug and Security Fixes | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1.34 | 2026-12-20 | No | 1.34.0 | 2026-12-20 | <https://github.com/projectcontour/contour/releases/tag/v1.34.0> |
| 1.33 | 2025-09-08 | 2026-12-20 | 1.33.8 | 2026-10-31 | <https://github.com/projectcontour/contour/releases/tag/v1.33.8> |
| 1.32 | 2025-05-15 | 2026-05-29 | 1.32.5 | 2026-04-20 | <https://github.com/projectcontour/contour/releases/tag/v1.32.5> |
| 1.31 | 2025-05-06 | 2026-05-29 | 1.31.6 | 2026-04-20 | <https://github.com/projectcontour/contour/releases/tag/v1.31.6> |
| 1.30 | 2024-07-31 | 2025-09-08 | 1.30.5 | 2025-08-15 | <https://github.com/projectcontour/contour/releases/tag/v1.30.5> |
| 1.29 | 2024-05-07 | 2025-05-15 | 1.29.5 | 2025-03-25 | <https://github.com/projectcontour/contour/releases/tag/v1.29.5> |
| 1.28 | 2024-02-12 | 2025-05-06 | 1.28.8 | 2025-01-13 | <https://github.com/projectcontour/contour/releases/tag/v1.28.8> |
| 1.27 | 2023-10-30 | 2024-07-31 | 1.27.4 | 2024-06-12 | <https://github.com/projectcontour/contour/releases/tag/v1.27.4> |
| 1.26 | 2023-08-29 | 2024-05-07 | 1.26.3 | 2024-04-10 | <https://github.com/projectcontour/contour/releases/tag/v1.26.3> |
| 1.25 | 2023-05-09 | 2024-02-12 | 1.25.3 | 2023-10-17 | <https://github.com/projectcontour/contour/releases/tag/v1.25.3> |
| 1.24 | 2023-01-31 | 2023-10-30 | 1.24.6 | 2023-10-17 | <https://github.com/projectcontour/contour/releases/tag/v1.24.6> |

Changelog link template: `https://github.com/projectcontour/contour/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-06-18
- **category**: server-app
- **tags**: cncf kubernetes linux-foundation
- **permalink**: /contour
- **releasePolicyLink**: <https://projectcontour.io/resources/support/>
- **eolColumn**: Bug and Security Fixes

### Identifiers

- **purl**: `pkg:github/projectcontour/contour`
- **purl**: `pkg:docker/projectcontour/contour`
- **purl**: `pkg:docker/bitnami/contour`
- **purl**: `pkg:oci/contour?repository_url=ghcr.io/projectcontour`
- **cpe**: `cpe:2.3:a:projectcontour:contour`
- **cpe**: `cpe:/a:projectcontour:contour`

### Auto

- **methods**:
  - **git**: <https://github.com/projectcontour/contour.git>
