---
id: "eol-cnspec"
title: "cnspec end-of-life and support dates"
aliases:
  - "cnspec"
eol:
  product: "cnspec"
  category: "app"
---

# cnspec end-of-life and support dates

> [cnspec](https://mondoo.com/cnspec/) is an open source, cloud-native security and policy tool.
> It assesses an entire infrastructure's security and compliance and finds vulnerabilities and misconfigurations across
> public and private cloud environments, Kubernetes clusters, containers, container registries, servers, endpoints,
> SaaS products, infrastructure as code, APIs, and more.

cnspec follows an N-1 support strategy,
meaning the current major version (N) and the immediate previous major version (N-1) are officially supported
with non-breaking changes, bug and security fixes.
During this time, both major versions can communicate with the Mondoo Platform and execute all published policies and query packs.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 14 | 2026-09-23 | No | No | 14.22.0 | 2026-12-15 | <https://github.com/mondoohq/cnspec/releases/tag/v14.22.0> |
| 13 | 2026-03-10 | 2026-09-23 | No | 13.39.0 | 2026-09-15 | <https://github.com/mondoohq/cnspec/releases/tag/v13.39.0> |
| 12 | 2025-09-05 | 2026-03-10 | 2026-09-23 | 12.23.1 | 2026-02-17 | <https://github.com/mondoohq/cnspec/releases/tag/v12.23.1> |
| 11 | 2024-04-17 | 2025-09-05 | 2026-03-10 | 11.69.1 | 2025-08-26 | <https://github.com/mondoohq/cnspec/releases/tag/v11.69.1> |
| 10 | 2024-01-23 | 2024-04-17 | 2025-09-05 | 10.12.2 | 2024-04-16 | <https://github.com/mondoohq/cnspec/releases/tag/v10.12.2> |
| 9 | 2023-10-05 | 2024-01-23 | 2024-04-17 | 9.14.0 | 2024-01-09 | <https://github.com/mondoohq/cnspec/releases/tag/v9.14.0> |
| 8 | 2023-03-09 | 2023-10-05 | 2024-01-23 | 8.28.4 | 2023-09-20 | <https://github.com/mondoohq/cnspec/releases/tag/v8.28.4> |
| 7 | 2022-10-18 | 2023-03-09 | 2023-10-05 | 7.19.2 | 2023-03-02 | <https://github.com/mondoohq/cnspec/releases/tag/v7.19.2> |
| 6 | 2022-10-11 | 2022-10-18 | 2023-03-09 | 6.19.0 | 2022-10-11 | <https://github.com/mondoohq/cnspec/releases/tag/v6.19.0> |

Changelog link template: `https://github.com/mondoohq/cnspec/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-01-04
- **category**: app
- **tags**: mondoo
- **permalink**: /cnspec
- **versionCommand**: cnspec version
- **releasePolicyLink**: <https://mondoo.com/docs/cnspec/install/update>
- **eoasColumn**: true

### Identifiers

- **cpe**: `cpe:2.3:a:cnspec:cnspec`
- **repology**: cnspec
- **purl**: `pkg:github/mondoohq/cnspec`
- **purl**: `pkg:docker/mondoo/cnspec`

### Auto

- **methods**:
  - github_releases: mondoohq/cnspec
