---
id: "eol-kong-gateway"
title: "Kong Gateway end-of-life and support dates"
aliases:
  - "Kong Gateway"
  - "kong-gateway"
  - "kong"
  - "kong-api-gateway"
eol:
  product: "kong-gateway"
  category: "server-app"
---

# Kong Gateway end-of-life and support dates

> [Kong Gateway](https://konghq.com/products/kong-gateway) (also known as _Kong_ or
> _Kong API Gateway_) is a cloud-native, platform-agnostic, scalable API Gateway distinguished
> for its high performance and extensibility via plugins. By providing functionality for
> proxying, routing, load balancing, health checking, authentication (and more), Kong Gateway
> serves as the central layer for orchestrating microservices or conventional API traffic.

{: .warning }
This page is mainly about the Community Edition of Kong Gateway, which serves as the foundation
of the Enterprise Edition.

Kong Gateway follows [Semantic Versioning](https://semver.org/).
The Community Edition does not have a clearly defined release policy but, looking at the
recent history, minor versions are released every 10 weeks and supported until the next minor
release. Some minor versions are also designated LTS and supported much longer.

Extended support by Kong Inc. is also available with [Kong Gateway Enterprise Edition](https://developer.konghq.com/gateway/version-support-policy/).
With this edition there is 1 year of support for minor versions and 3 years for LTS versions.
This edition also follows a [different versioning scheme](https://developer.konghq.com/gateway/version-support-policy/#semantic-versioning)
with a fourth number called _Enterprise Patch Version_ (`{MAJOR}.{MINOR}.{PATCH}.{ENTERPRISE_PATCH}`).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Enterprise Support | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3.9 | 2024-12-12 |  | No | 2025-12-12 | 3.9.5 | 2026-11-19 |  | <https://github.com/Kong/kong/releases/tag/3.9.5> |
| 3.8 | 2024-09-09 |  | 2024-12-12 | 2025-09-11 | 3.8.1 | 2024-11-18 |  | <https://github.com/Kong/kong/releases/tag/3.8.1> |
| 3.7 | 2024-05-28 |  | 2024-09-09 | 2025-05-28 | 3.7.1 | 2024-06-21 |  | <https://github.com/Kong/kong/releases/tag/3.7.1> |
| 3.6 | 2024-02-09 |  | 2024-05-28 | 2025-02-12 | 3.6.1 | 2024-03-04 |  | <https://github.com/Kong/kong/releases/tag/3.6.1> |
| 3.5 | 2023-11-08 |  | 2024-02-15 | 2024-11-08 | 3.5.0 | 2023-11-08 |  | <https://github.com/Kong/kong/releases/tag/3.5.0> |
| 3.4 | 2023-08-09 | Yes | No | 2026-08-31 | 3.4.2 | 2023-10-12 | 1095 | <https://github.com/Kong/kong/releases/tag/3.4.2> |
| 3.3 | 2023-05-18 |  | 2023-08-09 | 2024-05-19 | 3.3.1 | 2023-07-11 |  | <https://github.com/Kong/kong/releases/tag/3.3.1> |
| 3.2 | 2023-02-20 |  | 2023-05-18 | 2024-02-28 | 3.2.2 | 2023-03-16 |  | <https://github.com/Kong/kong/releases/tag/3.2.2> |
| 3.1 | 2022-12-06 |  | 2023-02-21 | 2023-12-06 | 3.1.1 | 2022-12-09 |  | <https://github.com/Kong/kong/releases/tag/3.1.1> |
| 3.0 | 2022-09-12 |  | 2022-12-09 | 2023-09-09 | 3.0.2 | 2022-12-09 |  | <https://github.com/Kong/kong/releases/tag/3.0.2> |
| 2.8 | 2022-03-01 | Yes | 2024-06-24 | 2025-03-26 | 2.8.5 | 2024-06-24 |  | <https://github.com/Kong/kong/releases/tag/2.8.5> |

Changelog link template: `https://github.com/Kong/kong/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2023-10-04
- **category**: server-app
- **tags**: web-server
- **iconSlug**: kong
- **permalink**: /kong-gateway
- **eolColumn**: Support
- **eoesColumn**: Enterprise Support

### Alternate urls

- /kong
- /kong-api-gateway

### Auto

- **methods**:
  - **git**: <https://github.com/Kong/kong.git>
  - release_table: <https://developer.konghq.com/gateway/version-support-policy/#older-versions>; **selector**: #older-versions + .content table
    - **fields**:
      - **releaseCycle**: Version
      - **eoes**: End of Full Support

### Identifiers

- **purl**: `pkg:github/Kong/kong`
- **cpe**: `cpe:2.3:a:konghq:kong_gateway`
