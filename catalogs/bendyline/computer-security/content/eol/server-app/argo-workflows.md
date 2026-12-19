---
id: "eol-argo-workflows"
title: "Argo Workflows end-of-life and support dates"
aliases:
  - "Argo Workflows"
  - "argo-workflows"
eol:
  product: "argo-workflows"
  category: "server-app"
---

# Argo Workflows end-of-life and support dates

> [Argo Workflows](https://argoproj.github.io/workflows/) is an open-source container-native workflow engine for orchestrating parallel jobs on Kubernetes.

Argo Workflows maintains release branches for the two most recent minor versions.
New minor releases occur approximately every 6 months.
Patch releases are typically released every two weeks.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 4.1 | 2026-08-11 | No | 4.1.8 | 2026-12-18 | <https://github.com/argoproj/argo-workflows/releases/tag/v4.1.8> |
| 4.0 | 2026-02-04 | No | 4.0.17 | 2026-12-18 | <https://github.com/argoproj/argo-workflows/releases/tag/v4.0.17> |
| 3.7 | 2025-07-23 | 2026-08-14 | 3.7.18 | 2026-08-14 | <https://github.com/argoproj/argo-workflows/releases/tag/v3.7.18> |
| 3.6 | 2024-11-14 | 2026-02-04 | 3.6.19 | 2026-02-16 | <https://github.com/argoproj/argo-workflows/releases/tag/v3.6.19> |
| 3.5 | 2023-10-13 | 2025-07-23 | 3.5.15 | 2025-06-13 | <https://github.com/argoproj/argo-workflows/releases/tag/v3.5.15> |
| 3.4 | 2022-09-18 | 2024-11-14 | 3.4.18 | 2024-10-07 | <https://github.com/argoproj/argo-workflows/releases/tag/v3.4.18> |
| 3.3 | 2022-03-14 | 2023-10-13 | 3.3.10 | 2022-11-29 | <https://github.com/argoproj/argo-workflows/releases/tag/v3.3.10> |

Changelog link template: `https://github.com/argoproj/argo-workflows/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-11-16
- **category**: server-app
- **tags**: cncf linux-foundation
- **iconSlug**: argo
- **permalink**: /argo-workflows
- **versionCommand**: argo version
- **releasePolicyLink**: <https://argo-workflows.readthedocs.io/en/latest/releases/>
- **eolColumn**: Supported

### Identifiers

- **purl**: `pkg:github/argoproj/argo-workflows`
- **purl**: `pkg:docker/argoproj/argocli`
- **purl**: `pkg:docker/argoproj/workflow-controller`

### Auto

- **methods**:
  - **git**: <https://github.com/argoproj/argo-workflows.git>; **regex**: `^v(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
