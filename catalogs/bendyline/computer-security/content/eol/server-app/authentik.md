---
id: "eol-authentik"
title: "authentik end-of-life and support dates"
aliases:
  - "authentik"
eol:
  product: "authentik"
  category: "server-app"
---

# authentik end-of-life and support dates

> [authentik](https://goauthentik.io/) is an open source identity provider and single sign on platform.

The current released version and one version back gets security fixes. There is a new release about every 3 months.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 2026.11 | 2026-12-03 | No | 2026.11.1 | 2026-12-17 |
| 2026.8 | 2026-08-18 | No | 2026.8.7 | 2026-11-25 |
| 2026.5 | 2026-05-22 | 2026-12-03 | 2026.5.10 | 2026-12-10 |
| 2026.2 | 2026-02-24 | 2026-08-18 | 2026.2.7 | 2026-09-09 |
| 2025.12 | 2026-01-13 | 2026-05-22 | 2025.12.6 | 2026-05-28 |
| 2025.10 | 2025-10-27 | 2026-02-24 | 2025.10.4 | 2026-02-12 |
| 2025.8 | 2025-08-20 | 2026-01-13 | 2025.8.6 | 2026-02-12 |
| 2025.6 | 2025-06-03 | 2025-10-27 | 2025.6.4 | 2025-07-22 |
| 2025.4 | 2025-04-29 | 2025-08-20 | 2025.4.4 | 2025-07-22 |
| 2024.12 | 2024-12-19 | 2025-04-30 | 2024.12.5 | 2025-04-08 |
| 2023.10 | 2023-10-26 | 2024-04-24 | 2023.10.7 | 2024-01-29 |
| 2022.12 | 2022-12-28 | 2023-02-14 | 2022.12.3 | 2023-03-02 |
| 2021.12 | 2021-12-16 | 2022-02-16 | 2021.12.5 | 2022-01-06 |

Changelog link template: `https://docs.goauthentik.io/releases/__RELEASE_CYCLE__/#fixed-in-{{'__LATEST__'|replace:'.',''}}`

## Product details

- **addedAt**: 2026-01-06
- **category**: server-app
- **iconSlug**: authentik
- **permalink**: /authentik
- **releasePolicyLink**: <https://docs.goauthentik.io/enterprise/enterprise-support/#product-version-support>
- **eolColumn**: Supported
- **releaseDateColumn**: true

### Identifiers

- **repology**: authentik
- **purl**: `pkg:github/goauthentik/authentik`
- **purl**: `pkg:docker/authentik/server`
- **cpe**: `cpe:/a:goauthentik:authentik`
- **cpe**: `cpe:2.3:a:goauthentik:authentik`

### Auto

- **methods**:
  - **git**: <https://github.com/goauthentik/authentik.git>; **regex**: `^version\/(?P<major>\d+).(?P<minor>\d+).(?P<patch>\d+)$`
