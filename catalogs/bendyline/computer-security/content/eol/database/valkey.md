---
id: "eol-valkey"
title: "Valkey end-of-life and support dates"
aliases:
  - "Valkey"
  - "valkey"
eol:
  product: "valkey"
  category: "database"
---

# Valkey end-of-life and support dates

> [Valkey](https://valkey.io/) is an open source (BSD) high-performance key/value datastore
> that supports a variety of workloads such as caching, message queues,
> and can act as a primary database. Valkey can run as either a standalone
> daemon or in a cluster, with options for replication and high availability.

The Valkey community typically releases a stable major version once each year.
Stable minor versions are introduced as needed between major releases,
with at least one minor version published annually.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Maintenance Support | Extended Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 9.2 | 2026-11-19 | 2029-11-19 | 2031-11-19 | 9.2.2 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/9.2.2> |
| 9.1 | 2026-05-19 | 2029-05-19 | 2031-05-19 | 9.1.5 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/9.1.5> |
| 9.0 | 2025-10-21 | 2028-10-21 | 2028-10-21 | 9.0.9 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/9.0.9> |
| 8.1 | 2025-03-31 | 2028-03-31 | 2030-03-31 | 8.1.13 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/8.1.13> |
| 8.0 | 2024-09-15 | 2027-09-15 | 2027-09-15 | 8.0.14 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/8.0.14> |
| 7.2 | 2024-04-16 | 2027-04-16 | 2029-04-16 | 7.2.17 | 2026-12-08 | <https://github.com/valkey-io/valkey/releases/tag/7.2.17> |

Changelog link template: `https://github.com/valkey-io/valkey/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2025-01-14
- **category**: database
- **tags**: linux-foundation
- **permalink**: /valkey
- **versionCommand**: valkey-server --version
- **releasePolicyLink**: <https://valkey.io/topics/releases/>
- **eoasColumn**: Maintenance Support
- **eolColumn**: Extended Security Support

### Identifiers

- **repology**: valkey
- **purl**: `pkg:github/valkey-io/valkey`
- **purl**: `pkg:docker/valkey/valkey`
- **cpe**: `cpe:2.3:a:lfprojects:valkey`

### Auto

- **methods**:
  - **git**: <https://github.com/valkey-io/valkey.git>
