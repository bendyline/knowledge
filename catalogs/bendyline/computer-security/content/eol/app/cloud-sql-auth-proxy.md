---
id: "eol-cloud-sql-auth-proxy"
title: "Cloud SQL Auth Proxy end-of-life and support dates"
aliases:
  - "Cloud SQL Auth Proxy"
  - "cloud-sql-auth-proxy"
  - "cloud-sql-proxy"
eol:
  product: "cloud-sql-auth-proxy"
  category: "app"
---

# Cloud SQL Auth Proxy end-of-life and support dates

> [Cloud SQL Auth Proxy](https://docs.cloud.google.com/sql/docs/mysql/sql-proxy) enables secure, short-lived connections to Cloud SQL databases without exposing them to the public internet.

Cloud SQL Auth Proxy follows [semantic versioning](https://semver.org/). Each major version has two support phases:

- **Active**: New major versions receive both new features and bug fixes for a minimum of 1 year.
- **Maintenance**: After the active phase, releases receive only critical security and bug fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Support | Maintenance | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 2023-01-17 | 2026-04-28 | No | 2.28.4 | 2026-12-22 | <https://github.com/GoogleCloudPlatform/cloud-sql-proxy/releases/tag/v2.28.4> |
| 1 | 2020-01-01 | 2023-08-22 | No | 1.38.9 | 2026-12-22 | <https://github.com/GoogleCloudPlatform/cloud-sql-proxy/releases/tag/v1.38.9> |

Changelog link template: `https://github.com/GoogleCloudPlatform/cloud-sql-proxy/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-10-11
- **category**: app
- **tags**: google
- **iconSlug**: googlecloud
- **permalink**: /cloud-sql-auth-proxy
- **versionCommand**: cloud-sql-proxy --version
- **releasePolicyLink**: <https://github.com/GoogleCloudPlatform/cloud-sql-proxy?tab=readme-ov-file#support-policy>
- **eolColumn**: Maintenance
- **eoasColumn**: Active Support

### Alternate urls

- /cloud-sql-proxy

### Identifiers

- **purl**: `pkg:github/googlecloudplatform/cloud-sql-proxy`

### Auto

- **methods**:
  - **git**: <https://github.com/GoogleCloudPlatform/cloud-sql-proxy.git>
