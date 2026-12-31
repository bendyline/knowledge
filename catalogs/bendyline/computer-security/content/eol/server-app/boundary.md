---
id: "eol-boundary"
title: "Hashicorp Boundary end-of-life and support dates"
aliases:
  - "Hashicorp Boundary"
  - "boundary"
eol:
  product: "boundary"
  category: "server-app"
---

# Hashicorp Boundary end-of-life and support dates

> [Hashicorp Boundary](https://www.hashicorp.com/products/boundary) is an identity-aware proxy
> aimed at simplifying and securing least-privileged access to cloud infrastructure.

Generally Available (GA) releases of active products are supported for up to two (2) years.
Eligible code-fixes and hot-fixes are provided via a new minor release (Z) on top of the latest "major release" branch,
for up to two (2) releases from the most current major release.

A major release is identified by a change in the first (X) or second (Y) digit in the following versioning nomenclature: `Version X.Y.Z.`

Hashicorp uses the same support period and EoL Policy for all its products.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 0.21 | 2025-12-11 | No | 0.21.3 | 2026-04-30 | <https://github.com/hashicorp/boundary/blob/release/0.21.x/CHANGELOG.md> |
| 0.20 | 2025-09-25 | No | 0.20.3 | 2026-04-30 | <https://github.com/hashicorp/boundary/blob/release/0.20.x/CHANGELOG.md> |
| 0.19 | 2025-02-10 | No | 0.19.5 | 2026-04-30 | <https://github.com/hashicorp/boundary/blob/release/0.19.x/CHANGELOG.md> |
| 0.18 | 2024-10-14 | 2025-12-11 | 0.18.2 | 2024-12-12 | <https://github.com/hashicorp/boundary/blob/release/0.18.x/CHANGELOG.md> |
| 0.17 | 2024-07-31 | 2025-09-25 | 0.17.2 | 2024-10-14 | <https://github.com/hashicorp/boundary/blob/release/0.17.x/CHANGELOG.md> |
| 0.16 | 2024-04-30 | 2025-02-10 | 0.16.3 | 2024-08-22 | <https://github.com/hashicorp/boundary/blob/release/0.16.x/CHANGELOG.md> |

Changelog link template: `https://github.com/hashicorp/boundary/blob/release/__RELEASE_CYCLE__.x/CHANGELOG.md`

## Product details

- **addedAt**: 2025-08-04
- **category**: server-app
- **tags**: hashicorp
- **iconSlug**: hashicorp
- **permalink**: /boundary
- **versionCommand**: boundary --version
- **releasePolicyLink**: <https://support.hashicorp.com/hc/en-us/articles/360021185113-Support-Period-and-End-of-Life-EOL-Policy>

### Identifiers

- **purl**: `pkg:github/hashicorp/boundary`
- **repology**: boundary
- **cpe**: `cpe:2.3:a:hashicorp:boundary`

### Auto

- **methods**:
  - github_releases: hashicorp/boundary; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
