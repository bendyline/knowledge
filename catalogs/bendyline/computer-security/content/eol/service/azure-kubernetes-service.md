---
id: "eol-azure-kubernetes-service"
title: "Azure Kubernetes Service end-of-life and support dates"
aliases:
  - "Azure Kubernetes Service"
  - "azure-kubernetes-service"
  - "aks"
eol:
  product: "azure-kubernetes-service"
  category: "service"
---

# Azure Kubernetes Service end-of-life and support dates

> [Azure Kubernetes Service (AKS)](https://learn.microsoft.com/azure/aks/) is a managed service used to run Kubernetes on Azure
> without needing to install, operate, and maintain your own Kubernetes control plane or nodes.

AKS defines a generally available version as a version enabled in all SLO or SLA measurements and available in all regions.
AKS supports three GA minor versions of Kubernetes:

- The latest GA minor version released in AKS.
- Two previous minor versions.

AKS introduced commercial [Long-Term Support](https://learn.microsoft.com/en-us/azure/aks/long-term-support) for all versions starting with 1.27.
This extends support and security updates for two years, instead of the usual one year.
Note that due to reliance on the upstream Kubernetes Community for component updates,
[several addons and features aren't supported in LTS Support beyond one year](https://learn.microsoft.com/en-us/azure/aks/long-term-support#unsupported-add-ons-and-features).

Also:

- AKS release notes are available on [https://github.com/Azure/AKS/](https://github.com/Azure/AKS/).
- News about AKS can be received by following [the AKS feed in Azure Updates](https://azure.microsoft.com/updates/?product=kubernetes-service).
- Release status by regions can be monitored at [AKS-Release-Tracker](https://releases.aks.azure.com/).
- AKS Docs include an [Upgrade Guide](https://learn.microsoft.com/azure/aks/upgrade-cluster).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | LTS Support | Changelog |
| --- | --- | --- | --- | --- |
| 1.37 | 2026-10-25 | 2027-10-31 | 2028-10-31 | <https://github.com/Azure/AKS/releases/tag/2026-10-25> |
| 1.36 | 2026-06-30 | 2027-06-30 | 2028-06-30 | <https://github.com/Azure/AKS/releases/tag/2026-06-19> |
| 1.35 | 2026-03-05 | 2027-03-31 | 2028-03-31 | <https://github.com/Azure/AKS/releases/tag/2026-03-05> |
| 1.34 | 2026-01-04 | 2026-11-30 | 2027-11-30 | <https://github.com/Azure/AKS/releases/tag/2026-01-04> |
| 1.33 | 2025-06-17 | 2026-07-31 | 2027-07-31 | <https://github.com/Azure/AKS/releases/tag/2025-06-17> |
| 1.32 | 2025-04-06 | 2026-03-31 | 2027-03-31 | <https://github.com/Azure/AKS/releases/tag/2025-04-06> |
| 1.31 | 2024-10-25 | 2025-11-01 | 2026-11-30 | <https://github.com/Azure/AKS/releases/tag/2024-10-25> |
| 1.30 | 2024-08-05 | 2025-08-22 | 2026-07-31 | <https://github.com/Azure/AKS/releases/tag/2024-08-05> |
| 1.29 | 2024-03-18 | 2025-03-31 | 2026-04-30 | <https://azure.microsoft.com/en-us/updates?id=generally-available-kubernetes-129-support-in-aks> |
| 1.28 | 2023-11-07 | 2025-01-31 | 2026-02-28 | <https://azure.microsoft.com/updates?id=ga-kubernetes-128-support-in-azure-kubernetes-service-aks> |
| 1.27 | 2023-08-16 | 2024-07-31 | 2025-07-31 | <https://azure.microsoft.com/updates?id=generally-available-kubernetes-127-support-in-aks> |
| 1.26 | 2023-04-18 | 2024-04-11 |  | <https://azure.microsoft.com/updates?id=generally-available-kubernetes-126-support-in-aks> |
| 1.25 | 2022-12-14 | 2024-01-14 |  | <https://azure.microsoft.com/updates?id=generally-available-kubernetes-125-support-in-aks> |
| 1.24 | 2022-08-17 | 2023-07-31 |  | <https://azure.microsoft.com/updates?id=generally-available-kubernetes-124-support> |
| 1.23 | 2022-04-26 | 2023-04-02 |  | <https://github.com/Azure/AKS/issues/2730> |
| 1.22 | 2022-01-10 | 2022-12-04 |  | <https://github.com/Azure/AKS/issues/2502#issuecomment-1008549356> |
| 1.21 | 2021-08-18 | 2022-07-31 |  | <https://azure.microsoft.com/updates?id=general-availability-aks-support-for-kubernetes-121-2> |

## Product details

- **addedAt**: 2022-12-28
- **category**: service
- **tags**: managed-kubernetes microsoft
- **permalink**: /azure-kubernetes-service
- **versionCommand**: az aks show --resource-group myResourceGroup --name myAKSCluster
- **releasePolicyLink**: <https://learn.microsoft.com/azure/aks/supported-kubernetes-versions>
- **latestColumn**: false
- **eolColumn**: Support
- **eoesColumn**: LTS Support

### Alternate urls

- /aks

### Auto

- **methods**:
  - release_table: <https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions>
    - **fields**:
      - **releaseCycle**: Kubernetes version
      - **releaseDate**: AKS GA
      - **eol**: End of life
      - **eoes**: LTS End of life
  - **declare**: azure-kubernetes-service
    - **releases**:
      - **name**: 1.37; **releaseDate**: 2026-10-25
      - **name**: 1.36; **releaseDate**: 2026-06-30
      - **name**: 1.35; **releaseDate**: 2026-03-05
      - **name**: 1.34; **releaseDate**: 2026-01-04
      - **name**: 1.33; **releaseDate**: 2025-06-17
      - **name**: 1.32; **releaseDate**: 2025-04-06
      - **name**: 1.31; **releaseDate**: 2024-10-25
      - **name**: 1.30; **releaseDate**: 2024-08-05
      - **name**: 1.29; **releaseDate**: 2024-03-18
      - **name**: 1.28; **releaseDate**: 2023-11-07
      - **name**: 1.27; **releaseDate**: 2023-08-16
      - **name**: 1.26; **releaseDate**: 2023-04-18
      - **name**: 1.25; **releaseDate**: 2022-12-14
      - **name**: 1.24; **releaseDate**: 2022-08-17
      - **name**: 1.23; **releaseDate**: 2022-04-26
      - **name**: 1.22; **releaseDate**: 2022-01-10
      - **name**: 1.21; **releaseDate**: 2021-08-18
