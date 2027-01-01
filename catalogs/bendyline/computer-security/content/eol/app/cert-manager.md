---
id: "eol-cert-manager"
title: "cert-manager end-of-life and support dates"
aliases:
  - "cert-manager"
eol:
  product: "cert-manager"
  category: "app"
---

# cert-manager end-of-life and support dates

> [cert-manager](https://cert-manager.io) is a powerful and extensible X.509 certificate controller
> for Kubernetes and OpenShift workloads

cert-manager adheres to [Semantic Versioning (SemVer)](https://semver.org/). New releases are
typically issued every 4 months and are supported with bug and security fixes until the release
of the second following version (N+2). This means that each release receives support for
approximately 8 months.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.22 | 2026-12-17 |  | No | 1.22.0 | 2026-12-17 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.22.0> |
| 1.21 | 2026-07-08 |  | No | 1.21.4 | 2026-12-17 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.21.4> |
| 1.20 | 2026-03-10 |  | 2026-12-17 | 1.20.5 | 2026-10-28 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.20.5> |
| 1.19 | 2025-10-07 |  | 2026-07-08 | 1.19.6 | 2026-06-25 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.19.6> |
| 1.18 | 2025-06-10 |  | 2026-03-10 | 1.18.6 | 2026-02-24 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.18.6> |
| 1.17 | 2025-02-03 |  | 2025-10-07 | 1.17.4 | 2025-07-02 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.17.4> |
| 1.16 | 2024-10-03 |  | 2025-06-10 | 1.16.5 | 2025-04-24 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.16.5> |
| 1.15 | 2024-06-05 |  | 2025-02-03 | 1.15.5 | 2025-01-15 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.15.5> |
| 1.14 | 2024-01-31 |  | 2024-10-03 | 1.14.7 | 2024-06-21 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.14.7> |
| 1.13 | 2023-09-12 |  | 2024-06-05 | 1.13.6 | 2024-04-25 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.13.6> |
| 1.12 | 2023-05-19 | Yes | 2025-05-19 | 1.12.17 | 2025-04-25 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.12.17> |
| 1.11 | 2023-01-11 |  | 2023-09-12 | 1.11.5 | 2023-09-01 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.11.5> |
| 1.10 | 2022-10-17 |  | 2023-05-19 | 1.10.2 | 2023-01-10 | <https://github.com/cert-manager/cert-manager/releases/tag/v1.10.2> |

Changelog link template: `https://github.com/cert-manager/cert-manager/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-12-15
- **category**: app
- **tags**: cncf linux-foundation
- **permalink**: /cert-manager
- **versionCommand**:

  \# cmctl must be installed separately, see <https://cert-manager.io/docs/reference/cmctl/>.\
  cmctl version

- **releasePolicyLink**: <https://cert-manager.io/docs/releases/>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/cert-manager/cert-manager`
- **repology**: cert-manager

### Auto

- **methods**:
  - **git**: <https://github.com/cert-manager/cert-manager.git>
