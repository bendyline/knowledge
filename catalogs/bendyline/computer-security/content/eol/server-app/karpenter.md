---
id: "eol-karpenter"
title: "Karpenter end-of-life and support dates"
aliases:
  - "Karpenter"
  - "karpenter"
eol:
  product: "karpenter"
  category: "server-app"
---

# Karpenter end-of-life and support dates

> [Karpenter](https://karpenter.sh) is an open-source node lifecycle management controller for Kubernetes.

Karpenter follows [Semantic Versioning](https://semver.org/).
[Regular releases](https://karpenter.sh/docs/upgrading/compatibility/#support-policy) are supported only until the
next minor release is published.

Every 6 months, a minor release is designated as a Long-Term Support (LTS) release. Each LTS release is supported
for 12 months from its release date: 6 months of active support (security patches and availability fixes), then
6 months of security patches only. At most 2 LTS releases are supported at the same time.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | supportedKubernetesVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.16 | 2026-12-24 |  | No | 1.16.0 | 2026-12-24 | 1.32 - 1.37 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.16.0> |
| 1.15 | 2026-10-10 |  | 2026-12-24 | 1.15.3 | 2026-12-15 | 1.37 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.15.3> |
| 1.14 | 2026-07-11 | Yes | 2027-07-11 | 1.14.5 | 2026-12-15 | 1.29 - 1.36 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.14.5> |
| 1.13 | 2026-06-10 |  | 2026-07-11 | 1.13.0 | 2026-06-10 | 1.29 - 1.36 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.13.0> |
| 1.12 | 2026-04-24 |  | 2026-06-10 | 1.12.1 | 2026-05-28 | 1.29 - 1.35 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.12.1> |
| 1.11 | 2026-04-06 |  | 2026-04-24 | 1.11.2 | 2026-07-08 | 1.29 - 1.35 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.11.2> |
| 1.10 | 2026-03-20 |  | 2026-04-06 | 1.10.1 | 2026-07-08 | 1.29 - 1.35 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.10.1> |
| 1.9 | 2026-02-06 | Yes | 2027-02-06 | 1.9.1 | 2026-07-08 | 1.29 - 1.35 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.9.1> |
| 1.8 | 2025-10-08 |  | 2026-01-15 | 1.8.3 | 2026-07-08 | 1.29 - 1.34 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.8.3> |
| 1.7 | 2025-09-16 |  | 2026-02-06 | 1.7.2 | 2026-07-08 | 1.29 - 1.34 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.7.2> |
| 1.6 | 2025-07-14 |  | 2025-10-08 | 1.6.4 | 2026-07-08 | 1.29 - 1.34 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.6.4> |
| 1.5 | 2025-05-24 |  | 2025-09-16 | 1.5.5 | 2026-07-08 | 1.29 - 1.33 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.5.5> |
| 1.4 | 2025-04-16 |  | 2025-07-14 | 1.4.2 | 2026-07-08 | 1.29 - 1.32 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.4.2> |
| 1.3 | 2025-03-04 |  | 2025-05-24 | 1.3.5 | 2026-07-08 | 1.29 - 1.32 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.3.5> |
| 1.2 | 2025-01-28 |  | 2025-04-16 | 1.2.5 | 2026-07-08 | 1.29 - 1.32 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.2.5> |
| 1.1 | 2024-11-30 |  | 2025-03-04 | 1.1.5 | 2026-07-08 | 1.29 - 1.31 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.1.5> |
| 1.0 | 2024-08-14 |  | 2025-01-28 | 1.0.9 | 2026-07-08 | 1.29 - 1.31 | <https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.0.9> |

Changelog link template: `https://github.com/kubernetes-sigs/karpenter/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-03-10
- **category**: server-app
- **tags**: cncf kubernetes
- **iconSlug**: kubernetes
- **permalink**: /karpenter
- **releasePolicyLink**: <https://karpenter.sh/docs/upgrading/compatibility/#support-policy>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/kubernetes-sigs/karpenter`
- **purl**: `pkg:oci/karpenter?repository_url=public.ecr.aws/karpenter`
- **purl**: `pkg:oci/karpenter?repository_url=dhi.io`
- **purl**: `pkg:oci/karpenter?repository_url=cgr.dev/chainguard`

### Auto

- **methods**:
  - github_releases: kubernetes-sigs/karpenter

### Custom fields

- **name**: supportedKubernetesVersion; **display**: after-latest-column; **label**: Kubernetes Compatibility; **description**: Supported Kubernetes Versions; **link**: <https://karpenter.sh/docs/upgrading/compatibility>
