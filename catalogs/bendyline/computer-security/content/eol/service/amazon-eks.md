---
id: "eol-amazon-eks"
title: "Amazon EKS end-of-life and support dates"
aliases:
  - "Amazon EKS"
  - "amazon-eks"
  - "eks"
  - "amazon-elastic-kubernetes-service"
eol:
  product: "amazon-eks"
  category: "service"
---

# Amazon EKS end-of-life and support dates

> [Amazon Elastic Kubernetes Service (Amazon EKS)](https://aws.amazon.com/eks/) is a managed service
> that you can use to run Kubernetes on AWS without needing to install, operate, and maintain your
> own Kubernetes control plane or nodes. EKS runs upstream Kubernetes and is certified Kubernetes
> conformant for a predictable experience.

Amazon EKS guarantees support for at least four production-ready versions of Kubernetes at any
given time. Standard support is provided by Amazon for as long as the upstream Kubernetes release
is supported (14 months from the Kubernetes GA date). Following the standard support period, Amazon
provides extended support for up to 12 months.

You can subscribe to upgrade notices on your [Personal Health Dashboard](https://aws.amazon.com/premiumsupport/technology/aws-health/).
The notice includes the end of support date, which is at least 60 days from the date of the notice.

Starting from version 1.23, Amazon EKS clusters running on an EOL version will automatically enter
extended support at the end of the of standard support, and Amazon will apply an additional charge
per cluster hour for all those clusters. Users that don’t want to be [automatically enrolled in
extended support](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html#extended-support-faqs)
must upgrade their cluster before the end of the standard support phase.

## Upgrading

Amazon EKS will automatically upgrade existing control planes (not nodes) to the oldest supported
version through a gradual deployment process after the end of extended support date. After the
automatic control plane update, users _must [manually update their cluster add-ons and Amazon EC2 nodes](https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html#update-existing-cluster)_.
Amazon EKS does not allow control planes to stay on a version that has reached end of support.

Because Amazon EKS runs a highly available control plane, you can update only
[one minor version at a time](https://kubernetes.io/releases/version-skew-policy/#kube-apiserver).
Therefore, if your current version is 1.19, and you want to update to 1.21, then you must first
update your cluster to 1.20 and then update it from 1.20 to 1.21.
Similarly, your node version can be at most 2 minor versions behind the control plane version.

Clusters are always created with the latest available Amazon EKS platform version (eks.n) for the
specified Kubernetes version. If you update your cluster to a new Kubernetes minor version, your
cluster receives the current Amazon EKS platform version for the Kubernetes minor version that you
updated to.

New Amazon EKS platform versions don't introduce breaking changes or cause service interruptions.

## Platform Versions

Not every Kubernetes patch release is published on EKS. EKS releases follow a "platform versioning",
which starts at `eks.1` for each Kubernetes minor version. The
[Platform Versions page](https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html)
lists the underlying Kubernetes version used in each EKS platform version. Note that the latest
EKS Distro version is not always available on the EKS platform.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of Support | Extended support ends | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.37 | 2026-10-01 | 2027-12-01 | 2028-12-01 | 1.37-eks-9 | 2026-11-09 |  |
| 1.36 | 2026-06-02 | 2027-08-02 | 2028-08-02 | 1.36-eks-19 | 2026-11-09 | <https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-eks-distro-kubernetes-version-1-36/> |
| 1.35 | 2026-01-28 | 2027-03-27 | 2028-03-27 | 1.35-eks-29 | 2026-11-09 | <https://aws.amazon.com/about-aws/whats-new/2026/01/amazon-eks-distro-kubernetes-version-1-35/> |
| 1.34 | 2025-10-06 | 2026-12-02 | 2027-12-02 | 1.34-eks-39 | 2026-11-09 | <https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-eks-distro-kubernetes-version-1-34/> |
| 1.33 | 2025-05-28 | 2026-07-29 | 2027-07-29 | 1.33-eks-53 | 2026-11-09 |  |
| 1.32 | 2025-01-25 | 2026-03-23 | 2027-03-23 | 1.32-eks-60 | 2026-11-09 |  |
| 1.31 | 2024-09-26 | 2025-11-26 | 2026-11-26 | 1.31-eks-76 | 2026-11-09 | <https://aws.amazon.com/about-aws/whats-new/2024/09/amazon-eks-distro-kubernetes-version-1-31/> |
| 1.30 | 2024-05-23 | 2025-07-23 | 2026-07-23 | 1.30-eks-76 | 2026-08-17 | <https://aws.amazon.com/about-aws/whats-new/2024/05/amazon-eks-distro-kubernetes-version-1-30/> |
| 1.29 | 2024-01-23 | 2025-03-23 | 2026-03-23 | 1.29-eks-66 | 2026-03-18 |  |
| 1.28 | 2023-09-26 | 2024-11-26 | 2025-11-26 | 1.28-eks-63 | 2025-11-18 |  |
| 1.27 | 2023-05-24 | 2024-07-24 | 2025-07-24 | 1.27-eks-53 | 2025-07-30 | <https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html#platform-versions-1-27> |
| 1.26 | 2023-04-11 | 2024-06-11 | 2025-06-11 | 1.26-eks-51 | 2025-06-11 | <https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html#platform-versions-1-26> |
| 1.25 | 2023-02-21 | 2024-05-01 | 2025-05-01 | 1.25-eks-48 | 2025-04-29 | <https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html#platform-versions-1-25> |
| 1.24 | 2022-11-15 | 2024-01-31 | 2025-01-31 | 1.24-eks-45 | 2025-02-24 | <https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html#platform-versions-1-24> |
| 1.23 | 2022-08-11 | 2023-10-11 | 2024-10-11 | 1.23-eks-30 | 2024-09-03 |  |
| 1.22 | 2022-04-04 | 2023-06-04 | 2024-09-01 | 1.22-eks-14 | 2023-06-30 |  |
| 1.21 | 2021-07-19 | 2023-02-16 | 2024-07-15 | 1.21-eks-18 | 2023-06-09 |  |
| 1.20 | 2021-05-18 | 2022-11-01 |  | 1.20-eks-14 | 2023-05-05 |  |
| 1.19 | 2021-02-16 | 2022-08-01 |  | 1.19-eks-11 | 2022-08-15 |  |
| 1.18 | 2020-10-13 | 2022-08-15 |  | 1.18-eks-13 | 2022-08-15 |  |

Changelog link template: `https://github.com/aws/eks-distro/releases/tag/v{{'__LATEST__'|replace:'.','-'}}`

## Product details

- **addedAt**: 2021-07-25
- **category**: service
- **tags**: amazon managed-kubernetes
- **iconSlug**: amazoneks
- **permalink**: /amazon-eks
- **versionCommand**: eksctl get cluster --name=cluster-name
- **releasePolicyLink**: <https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html>
- **eolColumn**: End of Support
- **eoesColumn**: true

### Alternate urls

- /eks
- /amazon-elastic-kubernetes-service

### Auto

- **methods**:
  - **amazon-eks**: <https://web.archive.org/web/20221007150452/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20230521061347/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20241010234951/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20250329184240/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20250505173928/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20250718054134/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://web.archive.org/web/20250802193454/https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - **amazon-eks**: <https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html>
  - release_table: <https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html>
    - **fields**:
      - **releaseCycle**: Kubernetes version
      - **eol**: End of standard support
      - **eoes**: End of extended support
