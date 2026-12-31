---
id: "eol-cilium"
title: "Cilium end-of-life and support dates"
aliases:
  - "Cilium"
  - "cilium"
eol:
  product: "cilium"
  category: "server-app"
---

# Cilium end-of-life and support dates

> [Cilium](https://cilium.io/) is open source software for transparently securing the network connectivity between application services
> deployed using Linux container management platforms like Docker and Kubernetes.

Cilium typically makes a new release approximately every six months.
The three most recent minor releases are supported with bug and security fixes, based upon community demand and severity.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Maintenance Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1.20 | 2026-07-29 | No | 1.20.6 | 2026-12-17 | <https://github.com/cilium/cilium/releases/tag/v1.20.6> |
| 1.19 | 2026-02-03 | No | 1.19.12 | 2026-12-17 | <https://github.com/cilium/cilium/releases/tag/v1.19.12> |
| 1.18 | 2025-07-29 | No | 1.18.18 | 2026-12-17 | <https://github.com/cilium/cilium/releases/tag/v1.18.18> |
| 1.17 | 2025-02-04 | 2026-07-29 | 1.17.18 | 2026-07-16 | <https://github.com/cilium/cilium/releases/tag/v1.17.18> |
| 1.16 | 2024-07-24 | 2026-02-03 | 1.16.19 | 2026-01-13 | <https://github.com/cilium/cilium/releases/tag/v1.16.19> |
| 1.15 | 2024-01-31 | 2025-07-29 | 1.15.19 | 2025-07-16 | <https://github.com/cilium/cilium/releases/tag/v1.15.19> |
| 1.14 | 2023-07-27 | 2025-02-04 | 1.14.19 | 2025-01-21 | <https://github.com/cilium/cilium/releases/tag/v1.14.19> |
| 1.13 | 2023-02-15 | 2024-07-24 | 1.13.18 | 2024-07-11 | <https://github.com/cilium/cilium/releases/tag/v1.13.18> |

Changelog link template: `https://github.com/cilium/cilium/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-12-14
- **category**: server-app
- **tags**: cncf linux-foundation
- **iconSlug**: cilium
- **permalink**: /cilium
- **versionCommand**: cilium version
- **releasePolicyLink**: <https://docs.cilium.io/en/stable/contributing/release/>
- **eolColumn**: Maintenance Support

### Identifiers

- **purl**: `pkg:github/cilium/cilium`
- **purl**: `pkg:docker/cilium/cilium`
- **cpe**: `cpe:2.3:a:cilium:cilium`

### Auto

- **methods**:
  - **git**: <https://github.com/cilium/cilium.git>; **regex**: `^v(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
