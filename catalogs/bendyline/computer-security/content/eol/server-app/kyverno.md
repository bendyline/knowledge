---
id: "eol-kyverno"
title: "Kyverno end-of-life and support dates"
aliases:
  - "Kyverno"
  - "kyverno"
eol:
  product: "kyverno"
  category: "server-app"
---

# Kyverno end-of-life and support dates

> Kyverno is a policy engine designed for Kubernetes. Kyverno allows cluster administrators to manage environment
> specific configurations independently of workload configurations and enforce configuration best
> practices for their clusters.

Kyverno uses the [Semantic Versioning](https://semver.org/) scheme. A new minor version is released
roughly every 3 months.

Only the latest minor version receives community patch support, until the next minor version is
released (approximately 3 months). Patches are strictly limited to fixes for critical bugs and
critical-to-high severity security vulnerabilities.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | supportedK8sVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.20 | 2026-11-11 | No | 1.20.0 | 2026-11-11 | 1.34 - 1.37 | <https://github.com/kyverno/kyverno/releases/tag/v1.20.0> |
| 1.19 | 2026-08-20 | 2026-11-11 | 1.19.2 | 2026-10-21 | 1.33 - 1.35 | <https://github.com/kyverno/kyverno/releases/tag/v1.19.2> |
| 1.18 | 2026-04-29 | 2026-08-20 | 1.18.2 | 2026-07-10 | 1.33 - 1.35 | <https://github.com/kyverno/kyverno/releases/tag/v1.18.2> |
| 1.17 | 2026-02-02 | 2026-04-29 | 1.17.2 | 2026-04-23 | 1.32 - 1.35 | <https://github.com/kyverno/kyverno/releases/tag/v1.17.2> |
| 1.16 | 2025-11-10 | 2026-04-29 | 1.16.4 | 2026-04-23 | 1.31 - 1.34 | <https://github.com/kyverno/kyverno/releases/tag/v1.16.4> |
| 1.15 | 2025-07-31 | 2026-04-29 | 1.15.3 | 2026-01-27 | 1.30 - 1.33 | <https://github.com/kyverno/kyverno/releases/tag/v1.15.3> |
| 1.14 | 2025-04-24 | 2026-02-02 | 1.14.5 | 2025-11-05 | 1.29 - 1.32 | <https://github.com/kyverno/kyverno/releases/tag/v1.14.5> |
| 1.13 | 2024-10-29 | 2025-11-10 | 1.13.6 | 2025-05-08 | 1.28 - 1.31 | <https://github.com/kyverno/kyverno/releases/tag/v1.13.6> |
| 1.12 | 2024-04-26 | 2025-07-31 | 1.12.7 | 2025-01-16 | 1.26 - 1.29 | <https://github.com/kyverno/kyverno/releases/tag/v1.12.7> |
| 1.11 | 2023-11-10 | 2025-04-25 | 1.11.5 | 2024-05-09 | 1.25 - 1.28 | <https://github.com/kyverno/kyverno/releases/tag/v1.11.5> |
| 1.10 | 2023-05-30 | 2024-10-29 | 1.10.7 | 2023-12-20 | 1.24 - 1.26 | <https://github.com/kyverno/kyverno/releases/tag/v1.10.7> |
| 1.9 | 2023-02-01 | 2024-04-26 | 1.9.5 | 2023-05-29 | 1.24 - 1.26 | <https://github.com/kyverno/kyverno/releases/tag/v1.9.5> |
| 1.8 | 2022-10-10 | 2023-11-10 | 1.8.5 | 2022-12-20 | 1.23.3 - 1.25 | <https://github.com/kyverno/kyverno/releases/tag/v1.8.5> |

Changelog link template: `https://github.com/kyverno/kyverno/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-07-04
- **category**: server-app
- **tags**: cncf kubernetes linux-foundation
- **permalink**: /kyverno
- **versionCommand**: kyverno version
- **releasePolicyLink**: <https://kyverno.io/docs/installation/releases/>
- **eolColumn**: Support

### Custom fields

- **name**: supportedK8sVersions; **display**: after-release-column; **label**: Kubernetes Version; **description**: Supported Kubernetes versions; **link**: <https://kyverno.io/docs/installation/releases/>

### Identifiers

- **purl**: `pkg:github/kyverno/kyverno`
- **purl**: `pkg:docker/nirmata/kyverno`
- **repology**: kyverno
- **purl**: `pkg:oci/kyverno?repository_url=cgr.dev/chainguard`

### Auto

- **methods**:
  - **git**: <https://github.com/kyverno/kyverno.git>; regex_exclude: `^v1\.15\.20$`
