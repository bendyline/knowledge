---
id: "eol-alibaba-ack"
title: "Alibaba ACK end-of-life and support dates"
aliases:
  - "Alibaba ACK"
  - "alibaba-ack"
  - "ack"
eol:
  product: "alibaba-ack"
  category: "service"
---

# Alibaba ACK end-of-life and support dates

> [Alibaba Container Service for Kubernetes (ACK)](https://www.alibabacloud.com/en/product/kubernetes) is a managed
> service that can be used to run Kubernetes on Alibaba Cloud without needing to install, operate, and maintain a
> Kubernetes control plane or nodes. ACK runs patched Kubernetes versions and is certified Kubernetes conformant for a
> predictable experience.

The Kubernetes community releases a new minor version approximately every four months. ACK aligns with the upstream
release cycle, iterating through the creation, maintenance, and discontinuation of Kubernetes versions.

Starting from v1.31, ACK has expanded its support for Kubernetes versions from only even-numbered minor releases,
such as v1.28 and v1.30, to include all minor versions. Additionally, for Kubernetes minor versions 1.31 and later,
the standard support cycle is one year. For Kubernetes 1.34 and later, ACK Managed Pro clusters can optionally receive
12 months of extended support after standard support ends. The EOL dates listed here are the standard support end dates.

## Upgrading

ACK enables updating ACK clusters from one minor version to the next consecutive minor version.
Skipping minor versions or rolling back to an earlier version is not supported.
For example, updating a Kubernetes 1.30 cluster to Kubernetes 1.32 requires updating the cluster to Kubernetes 1.31 first.

ACK allows updating an ACK cluster to the latest patch version only. Updating to outdated patch versions is not possible.

## Platform Versions

The Kubernetes versions supported by ACK follow the semantic versioning scheme in the `x.y.z-aliyun.n` format.
`x.y.z` is the open source Kubernetes version, and `n` is the ACK patch version.

Minor Kubernetes versions are typically made available on Alibaba Cloud within two weeks of their release.

Patch Kubernetes versions may be accepted or not depending on the risk level of the fixed issues.
Patch Kubernetes versions containing high-severity vulnerability are assessed within 24 hours after their release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of Support |
| --- | --- | --- |
| 1.37 | 2026-10-31 | 2027-10-31 |
| 1.36 | 2026-05-31 | 2027-05-30 |
| 1.35 | 2026-02-28 | 2027-02-28 |
| 1.34 | 2025-09-30 | 2026-09-30 |
| 1.33 | 2025-05-31 | 2026-05-31 |
| 1.32 | 2025-01-31 | 2026-01-31 |
| 1.31 | 2024-09-30 | 2025-09-30 |
| 1.30 | 2024-06-30 | 2026-06-30 |
| 1.28 | 2023-10-31 | 2025-10-31 |
| 1.26 | 2023-04-30 | 2025-04-30 |
| 1.24 | 2022-09-30 | 2024-09-30 |
| 1.22 | 2021-12-31 | 2023-10-31 |
| 1.20 | 2021-04-30 | 2023-04-30 |
| 1.18 | 2020-09-30 | 2022-09-30 |
| 1.16 | 2020-02-29 | 2022-06-30 |
| 1.14 | 2019-08-31 | 2021-07-31 |
| 1.12 | 2019-03-31 | 2020-12-31 |

## Product details

- **addedAt**: 2025-03-18
- **category**: service
- **tags**: alibaba managed-kubernetes
- **iconSlug**: alibabacloud
- **permalink**: /alibaba-ack
- **versionCommand**: kubectl version
- **releasePolicyLink**: <https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/support-for-kubernetes-versions>
- **latestColumn**: false
- **eolColumn**: End of Support

### Alternate urls

- /ack

### Auto

- **methods**:
  - release_table: <https://www.alibabacloud.com/help/en/ack/ack-managed-and-ack-dedicated/user-guide/support-for-kubernetes-versions/>; **disabled**: true; header_selector: `tr:nth-of-type(1)`; render_javascript: true; render_javascript_headless: false
    - **fields**:
      - **releaseCycle**: Version
      - **releaseDate**: ACK Release date
      - **eol**:
        - **column**: ACK end of support
        - **regex**: `^(?P<value>.+\s+\d+).*$`
