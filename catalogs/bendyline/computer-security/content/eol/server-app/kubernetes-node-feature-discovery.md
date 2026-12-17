---
id: "eol-kubernetes-node-feature-discovery"
title: "Kubernetes Node Feature Discovery end-of-life and support dates"
aliases:
  - "Kubernetes Node Feature Discovery"
  - "kubernetes-node-feature-discovery"
  - "k8s-node-feature-discovery"
  - "node-feature-discovery"
eol:
  product: "kubernetes-node-feature-discovery"
  category: "server-app"
---

# Kubernetes Node Feature Discovery end-of-life and support dates

> [node-feature-discovery](https://kubernetes-sigs.github.io/node-feature-discovery/) is a Kubernetes add-on for
> detecting hardware features and system configuration. It advertises these features using node labels and optionally
> node extended resources, annotations and node taints.

Looking at prior releases, a new release is made every two weeks, and the latest two releases receive bug fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 0.20 | 2026-10-16 | No | 0.20.1 | 2026-10-23 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.20.1> |
| 0.19 | 2026-07-10 | No | 0.19.0 | 2026-07-10 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.19.0> |
| 0.18 | 2025-10-02 | 2026-10-16 | 0.18.3 | 2025-11-05 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.18.3> |
| 0.17 | 2024-12-22 | 2026-07-10 | 0.17.4 | 2025-09-22 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.17.4> |
| 0.16 | 2024-05-27 | 2025-10-02 | 0.16.9 | 2025-09-22 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.16.9> |
| 0.15 | 2023-08-08 | 2024-12-24 | 0.15.7 | 2024-10-28 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.15.7> |
| 0.14 | 2023-04-19 | 2024-05-27 | 0.14.6 | 2024-04-05 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.14.6> |
| 0.13 | 2022-12-21 | 2023-04-19 | 0.13.6 | 2023-10-23 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.13.6> |
| 0.12 | 2022-06-07 | 2023-09-12 | 0.12.5 | 2023-07-21 | <https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v0.12.5> |

Changelog link template: `https://github.com/kubernetes-sigs/node-feature-discovery/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-05-06
- **category**: server-app
- **tags**: kubernetes
- **iconSlug**: kubernetes
- **permalink**: /kubernetes-node-feature-discovery
- **versionCommand**:

  \# Exec Into Kubectl Po and get version\
  kubectl exec -it deploy/node-feature-discovery-gc -n node-feature-delivery -- bash\
  \$ nfd-gc -version

- **releasePolicyLink**: <https://github.com/kubernetes-sigs/node-feature-discovery/releases>
- **eolColumn**: Support

### Alternate urls

- /k8s-node-feature-discovery
- /node-feature-discovery

### Auto

- **methods**:
  - github_releases: kubernetes-sigs/node-feature-discovery; **regex**: `^v?(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`

### Identifiers

- **purl**: `pkg:github/kubernetes-sigs/node-feature-discovery`
