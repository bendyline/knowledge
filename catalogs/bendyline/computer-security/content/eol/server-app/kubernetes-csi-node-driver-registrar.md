---
id: "eol-kubernetes-csi-node-driver-registrar"
title: "Kubernetes CSI Node Driver Registrar end-of-life and support dates"
aliases:
  - "Kubernetes CSI Node Driver Registrar"
  - "kubernetes-csi-node-driver-registrar"
  - "k8s-csi-node-driver-registrar"
  - "node-driver-registrar"
eol:
  product: "kubernetes-csi-node-driver-registrar"
  category: "server-app"
---

# Kubernetes CSI Node Driver Registrar end-of-life and support dates

> The node-driver-registrar is a sidecar container for Kubernetes
> that registers the [CSI](https://kubernetes-csi.github.io/docs/introduction.html) driver
> with Kubelet using the kubelet plugin registration mechanism.

A list of supported releases is available in [Kubernetes Container Storage Interface (CSI) Documentation](https://kubernetes-csi.github.io/docs/node-driver-registrar.html#supported-versions),
but it doesn't seem to be updated regularly.

Base on the latest versions, it seems that only the latest release is supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.18 | 2026-09-03 | No | 2.18.1 | 2026-11-23 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.18.1> |
| 2.17 | 2026-05-21 | 2026-09-03 | 2.17.0 | 2026-05-21 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.17.0> |
| 2.16 | 2026-02-12 | 2026-05-21 | 2.16.0 | 2026-02-12 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.16.0> |
| 2.15 | 2025-09-12 | 2026-02-12 | 2.15.0 | 2025-09-12 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.15.0> |
| 2.14 | 2025-05-30 | 2025-09-12 | 2.14.0 | 2025-05-30 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.14.0> |
| 2.13 | 2024-12-19 | 2025-05-30 | 2.13.0 | 2024-12-19 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.13.0> |
| 2.12 | 2024-08-22 | 2024-12-19 | 2.12.0 | 2024-08-22 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.12.0> |
| 2.11 | 2024-05-22 | 2024-08-22 | 2.11.1 | 2024-07-16 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.11.1> |
| 2.10 | 2024-01-04 | 2024-05-22 | 2.10.1 | 2024-03-20 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.10.1> |
| 2.9 | 2023-09-11 | 2024-01-04 | 2.9.4 | 2024-03-20 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.9.4> |
| 2.8 | 2023-04-27 | 2023-09-11 | 2.8.0 | 2023-04-27 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.8.0> |
| 2.7 | 2022-12-28 | 2023-04-27 | 2.7.0 | 2022-12-28 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.7.0> |
| 2.6 | 2022-10-20 | 2022-12-28 | 2.6.3 | 2023-01-23 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.6.3> |
| 2.5 | 2022-02-02 | 2022-10-20 | 2.5.1 | 2022-05-06 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.5.1> |
| 2.4 | 2021-11-09 | 2021-11-09 | 2.4.0 | 2021-11-09 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.4.0> |
| 2.3 | 2021-08-11 | 2021-11-09 | 2.3.0 | 2021-08-11 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.3.0> |
| 2.2 | 2021-04-27 | 2021-08-11 | 2.2.0 | 2021-04-27 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.2.0> |
| 2.1 | 2020-12-17 | 2021-04-27 | 2.1.0 | 2020-12-17 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.1.0> |
| 2.0 | 2020-08-28 | 2020-12-17 | 2.0.1 | 2020-09-03 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v2.0.1> |
| 1.2 | 2019-09-09 | 2020-08-28 | 1.2.0 | 2019-09-09 | <https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v1.2.0> |

Changelog link template: `https://github.com/kubernetes-csi/node-driver-registrar/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-04-15
- **category**: server-app
- **tags**: kubernetes
- **permalink**: /kubernetes-csi-node-driver-registrar
- **versionCommand**: csi-node-driver-registrar --version
- **eolColumn**: Support

### Alternate urls

- /k8s-csi-node-driver-registrar
- /node-driver-registrar

### Auto

- **methods**:
  - **git**: <https://github.com/kubernetes-csi/node-driver-registrar>

### Identifiers

- **purl**: `pkg:oci/csi-node-driver-registrar?repository_url=k8s.gcr.io/sig-storage`
- **purl**: `pkg:github/kubernetes-csi/node-driver-registrar`
- **purl**: `pkg:golang/github.com/kubernetes-csi/node-driver-registrar`
