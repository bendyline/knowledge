---
id: "eol-google-kubernetes-engine"
title: "Google Kubernetes Engine end-of-life and support dates"
aliases:
  - "Google Kubernetes Engine"
  - "google-kubernetes-engine"
  - "gke"
eol:
  product: "google-kubernetes-engine"
  category: "service"
---

# Google Kubernetes Engine end-of-life and support dates

> [Google Kubernetes Engine](https://cloud.google.com/kubernetes-engine) is the fully managed Kubernetes service from Google.

{: .warning }

> This page uses release information from the _No Channel (Static)_ channel.
> Releases only present in the _Rapid_ channel are not considered stable because they are excluded from [GKE SLA](https://cloud.google.com/kubernetes-engine/sla).

GKE offers [two modes of operations](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview#comparison):

- **Standard**: Users manage the cluster's underlying infrastructure.
  Node auto-upgrade is configurable but is enabled by default.
- **Autopilot**: GKE provisions and manages the cluster's underlying infrastructure, including nodes and node pools.
  Nodes are always upgraded automatically to the version of the control plane.

GKE performs automatic upgrades of your cluster control plane, regardless of whether your cluster is enrolled in a release channel or not.
Control plane upgrades cannot be disabled.

[GKE provides about 14 months of standard support](https://docs.cloud.google.com/kubernetes-engine/versioning) for each Kubernetes minor version once the version has been made available in the Regular channel.
Nodes and node pool versions can be up to two minor versions older than the control plane as per the [Kubernetes version skew policy](https://kubernetes.io/releases/version-skew-policy/).

New GKE Standard clusters are created with a default version, a stable release of a recent Kubernetes minor version or patch release.
Versions newer than the default are also generally available weekly.
Autopilot clusters are enrolled in a release channel (defaults to standard) instead.

## Release Channels

GKE offers [four release channels](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels):
Rapid, Regular (default), Stable, and Extended.

GKE automatically manages the version and upgrade cadence for a cluster and its node pools if it is enrolled in a release channel.
All channels offer supported releases of GKE and are considered generally available (GA).

Clusters enrolled in the Extended channel can stay on a minor version beyond the end of standard support.
They continue to receive security patches during the extended support period, for up to 24 months of total support from availability in the Regular channel.

## No Channel (Static)

Clusters with a static GKE version are not enrolled in a release channel.
Users are responsible for managing their upgrade strategy in this case.
They must still adhere to the Kubernetes version and version skew support policy and use supported GKE versions.

Google may automatically [upgrade your nodes for security and compatibility purposes](https://docs.cloud.google.com/kubernetes-engine/upgrades#automatic_node_upgrades_for_security_and_compatibility) in select cases.

[Security bulletins for GKE](https://docs.cloud.google.com/kubernetes-engine/security-bulletins) are published along with an [RSS Feed](https://docs.cloud.google.com/static/feeds/gke-security-bulletins.xml).
Please consult the [upgrade guide](https://docs.cloud.google.com/kubernetes-engine/upgrades) before upgrading.
[Upgrade notifications](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-notifications) are available over Pub/Sub as well.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Standard Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.37 | 2026-10-22 | 2027-10-31 | 2027-12-22 | 2028-10-22 | 1.37.4-gke.1361000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.36 | 2026-06-09 | 2027-06-30 | 2027-08-09 | 2028-06-09 | 1.36.8-gke.1290000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.35 | 2026-02-11 | 2027-02-28 | 2027-04-11 | 2028-02-11 | 1.35.12-gke.1210000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.34 | 2025-11-26 | 2026-11-30 | 2027-01-25 | 2027-11-25 | 1.34.13-gke.1571000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.33 | 2025-06-04 | 2026-06-30 | 2026-08-12 | 2027-06-12 | 1.33.13-gke.2914000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.32 | 2025-02-11 | 2026-02-28 | 2026-04-27 | 2027-02-11 | 1.32.13-gke.3618000 | 2026-12-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.31 | 2024-10-22 | 2025-11-30 | 2026-01-16 | 2026-10-22 | 1.31.14-gke.3042000 | 2026-10-26 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.30 | 2024-07-31 | 2025-07-31 | 2025-09-30 | 2026-07-30 | 1.30.14-gke.2866000 | 2026-07-30 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.29 | 2024-01-26 | 2025-02-28 | 2025-04-12 | 2026-01-25 | 1.29.15-gke.2725000 | 2026-01-29 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.28 | 2023-12-04 | 2024-12-31 | 2025-02-04 | 2026-01-09 | 1.28.15-gke.3290000 | 2026-01-07 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.27 | 2023-06-15 | 2024-07-31 | 2024-10-01 | 2025-06-14 | 1.27.16-gke.2894000 | 2025-06-18 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.26 | 2023-03-31 | 2024-04-30 | 2024-06-30 |  | 1.26.15-gke.1469001 | 2024-07-03 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.25 | 2022-12-14 | 2024-01-31 | 2024-03-30 |  | 1.25.16-gke.1759000 | 2024-04-18 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.24 | 2022-06-23 | 2023-08-31 | 2023-10-31 |  | 1.24.17-gke.2472000 | 2024-01-11 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.23 | 2022-05-03 | 2023-05-31 | 2023-07-31 |  | 1.23.17-gke.10700 | 2023-08-08 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.22 | 2022-03-07 | 2023-02-28 | 2023-04-30 |  | 1.22.17-gke.14100 | 2023-07-07 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.21 | 2021-10-01 | 2022-11-01 | 2023-01-31 |  | 1.21.14-gke.18800 | 2023-03-22 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.20 | 2021-06-09 | 2021-12-01 | 2022-08-01 |  | 1.20.15-gke.13700 | 2022-08-18 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.19 | 2021-04-14 | 2021-10-01 | 2022-06-01 |  | 1.19.16-gke.15700 | 2022-06-23 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.18 | 2021-03-29 | 2021-08-01 | 2022-03-01 |  | 1.18.20-gke.6000 | 2021-09-17 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |
| 1.17 | 2021-03-29 | 2021-07-01 | 2021-11-01 |  | 1.17.17-gke.9100 | 2021-06-09 | <https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel> |

Changelog link template: `https://docs.cloud.google.com/kubernetes-engine/docs/release-notes-nochannel`

## Product details

- **addedAt**: 2021-07-28
- **category**: service
- **tags**: google managed-kubernetes
- **iconSlug**: kubernetes
- **permalink**: /google-kubernetes-engine
- **versionCommand**: kubectl version
- **releasePolicyLink**: <https://docs.cloud.google.com/kubernetes-engine/docs/release-schedule>
- **eoasColumn**: true
- **eolColumn**: Standard Support
- **eoesColumn**: Extended Support

### Alternate urls

- /gke

### Auto

- **methods**:
  - **google-kubernetes-engine**: <https://cloud.google.com/kubernetes-engine/docs/release-notes-nochannel>; **regex**: `^(?P<version>\d+\.\d+\.\d+-gke\.\d+).*$`; **template**: `{{version}}`
  - release_table: <https://docs.cloud.google.com/kubernetes-engine/docs/release-schedule>; **selector**: table.gke-release-schedule
    - **fields**:
      - **releaseCycle**: Minor version (release date)
      - **releaseDate**:
        - **column**: 4
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})$`
      - **eol**:
        - **column**: 10
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})$`
      - **eoes**:
        - **column**: 11
        - **regex**: `^(?P<value>\d{4}-\d{2}-\d{2})$`
