---
id: "eol-flux"
title: "Flux end-of-life and support dates"
aliases:
  - "Flux"
  - "flux"
  - "flux2"
  - "fluxcd"
eol:
  product: "flux"
  category: "server-app"
---

# Flux end-of-life and support dates

> [Flux](https://fluxcd.io) is a tool for keeping Kubernetes clusters in sync with sources of
> configuration (like Git repositories) and automating updates to configuration when there is new
> code to deploy. Flux is built from the ground up to use Kubernetes' API extension system, and to
> integrate with Prometheus and other core components of the Kubernetes ecosystem. Flux supports
> multi-tenancy and support for syncing an arbitrary number of Git repositories.

The project supports the last three minor releases of the CLI and its controllers with critical bug
and security fixes.

## [Release Cadence](https://fluxcd.io/flux/releases/#release-cadence)

Flux is at least released at the same rate as Kubernetes, following their cadence of three minor
releases per year. After each Kubernetes minor release, the CLI and all controllers are tested
against the latest Kubernetes version and are released approximately two weeks after Kubernetes.
The newly released Flux version offers support for Kubernetes N-2 minor versions.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.10 | 2026-10-26 | No | 2.10.2 | 2026-12-10 | <https://github.com/fluxcd/flux2/releases/tag/v2.10.2> |
| 2.9 | 2026-06-30 | No | 2.9.6 | 2026-10-01 | <https://github.com/fluxcd/flux2/releases/tag/v2.9.6> |
| 2.8 | 2026-02-24 | No | 2.8.8 | 2026-05-20 | <https://github.com/fluxcd/flux2/releases/tag/v2.8.8> |
| 2.7 | 2025-09-30 | 2026-10-26 | 2.7.5 | 2025-11-27 | <https://github.com/fluxcd/flux2/releases/tag/v2.7.5> |
| 2.6 | 2025-05-29 | 2026-06-30 | 2.6.4 | 2025-07-08 | <https://github.com/fluxcd/flux2/releases/tag/v2.6.4> |
| 2.5 | 2025-02-20 | 2026-02-24 | 2.5.1 | 2025-02-25 | <https://github.com/fluxcd/flux2/releases/tag/v2.5.1> |
| 2.4 | 2024-09-30 | 2025-09-30 | 2.4.0 | 2024-09-30 | <https://github.com/fluxcd/flux2/releases/tag/v2.4.0> |
| 2.3 | 2024-05-13 | 2025-05-29 | 2.3.0 | 2024-05-13 | <https://github.com/fluxcd/flux2/releases/tag/v2.3.0> |
| 2.2 | 2023-12-12 | 2025-02-20 | 2.2.3 | 2024-02-05 | <https://github.com/fluxcd/flux2/releases/tag/v2.2.3> |
| 2.1 | 2023-08-24 | 2024-09-30 | 2.1.2 | 2023-10-12 | <https://github.com/fluxcd/flux2/releases/tag/v2.1.2> |
| 2.0 | 2023-07-05 | 2024-05-13 | 2.0.1 | 2023-07-11 | <https://github.com/fluxcd/flux2/releases/tag/v2.0.1> |
| 1.25 | 2022-03-30 | 2022-11-02 | 1.25.4 | 2022-08-30 | <https://github.com/fluxcd/flux/releases/tag/1.25.4> |

Changelog link template: `https://github.com/fluxcd/flux2/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-08-27
- **category**: server-app
- **tags**: cncf linux-foundation
- **permalink**: /flux
- **iconSlug**: flux
- **versionCommand**: flux version
- **releasePolicyLink**: <https://fluxcd.io/flux/releases/#supported-releases>
- **eolColumn**: Support

### Alternate urls

- /flux2
- /fluxcd

### Auto

- **methods**:
  - **git**: <https://github.com/fluxcd/flux2.git>
  - **git**: <https://github.com/fluxcd/flux.git>

### Identifiers

- **purl**: `pkg:github/fluxcd/flux2`
- **purl**: `pkg:github/fluxcd/flux`
- **repology**: fluxcd
- **cpe**: `cpe:2.3:a:fluxcd:flux2`
