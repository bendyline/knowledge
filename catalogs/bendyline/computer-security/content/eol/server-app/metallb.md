---
id: "eol-metallb"
title: "MetalLB end-of-life and support dates"
aliases:
  - "MetalLB"
  - "metallb"
eol:
  product: "metallb"
  category: "server-app"
---

# MetalLB end-of-life and support dates

> [MetalLB](https://metallb.io/) is a load-balancer implementation for bare metal Kubernetes clusters, using standard routing protocols.

**Note:** Despite the beta status of the project / API, MetalLB is known to be stable and reliable.
The [project maturity](https://metallb.io/concepts/maturity/) page explains what that implies.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest | Latest release date |
| --- | --- | --- | --- | --- |
| 0.16 | 2026-05-20 | No | 0.16.2 | 2026-11-04 |
| 0.15 | 2025-06-03 | 2026-05-20 | 0.15.3 | 2025-12-04 |
| 0.14 | 2024-01-29 | 2025-06-03 | 0.14.9 | 2024-12-17 |
| 0.13 | 2022-07-06 | 2024-01-29 | 0.13.12 | 2023-10-20 |

Changelog link template: `https://metallb.io/release-notes/#version-{{'__LATEST__'|replace:'.',''}}`

## Product details

- **addedAt**: 2026-03-26
- **category**: server-app
- **tags**: cncf kubernetes
- **permalink**: /metallb
- **releasePolicyLink**: <https://metallb.io/community/release-process/>
- **latestColumn**: Latest
- **releaseDateColumn**: Released

### Identifiers

- **purl**: `pkg:github/metallb/metallb`
- **repology**: metallb

### Auto

- **methods**:
  - **git**: <https://github.com/metallb/metallb.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)`
