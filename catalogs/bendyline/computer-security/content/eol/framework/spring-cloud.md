---
id: "eol-spring-cloud"
title: "Spring Cloud end-of-life and support dates"
aliases:
  - "Spring Cloud"
  - "spring-cloud"
eol:
  product: "spring-cloud"
  category: "framework"
---

# Spring Cloud end-of-life and support dates

> [Spring Cloud](https://spring.io/projects/spring-cloud) provides tools for developers to quickly build some of the common patterns in distributed systems
> (e.g. configuration management, service discovery, circuit breakers, intelligent routing, micro-proxy, control bus, short-lived microservices and contract testing).

See [Spring Cloud Milestones page](https://github.com/spring-cloud/spring-cloud-release/milestones)
for upcoming releases and [Spring Cloud Support page](https://spring.io/projects/spring-cloud#support)
for more details about the support roadmap.

Spring Cloud release trains are designed to work with specific versions of [Spring Boot](/spring-boot).
Refer to the table above or the [official compatibility matrix](https://spring.io/projects/spring-cloud#overview) for detailed information.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | OSS support | Commercial Support | Latest version | Latest release date | supportedSpringBootVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026.0 | Paddington | 2026-11-19 | 2027-12-31 | 2028-12-31 | 2026.0.1 | 2026-12-17 | 4.2.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2026.0.1> |
| 2025.1 | Oakwood | 2025-11-24 | 2027-07-31 | 2028-07-31 | 2025.1.6 | 2026-12-17 | 4.0.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2025.1.6> |
| 2025.0 | Northfields | 2025-05-29 | 2026-06-30 | 2032-06-30 | 2025.0.3 | 2026-06-11 | 3.5.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2025.0.3> |
| 2024.0 | Moorgate | 2024-12-03 | 2025-12-31 | 2026-12-31 | 2024.0.3 | 2025-12-11 | 3.4.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2024.0.3> |
| 2023.0 | Leyton | 2023-12-06 | 2025-06-30 | 2026-06-30 | 2023.0.6 | 2025-06-24 | 3.3.x, 3.2.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2023.0.6> |
| 2022.0 | Kilburn | 2022-12-16 | 2024-06-30 | 2025-06-30 | 2022.0.5 | 2024-01-26 | 3.1.x, 3.0.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2022.0.5> |
| 2021.0 | Jubilee | 2021-12-01 | 2023-06-30 | 2029-06-30 | 2021.0.9 | 2023-12-19 | 2.7.x, 2.6.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2021.0.9> |
| 2020.0 | Ilford | 2020-12-22 | 2022-05-31 | 2023-08-31 | 2020.0.6 | 2022-06-30 | 2.5.x, 2.4.x | <https://github.com/spring-cloud/spring-cloud-release/releases/tag/v2020.0.6> |

Changelog link template: `https://github.com/spring-cloud/spring-cloud-release/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-04-19
- **category**: framework
- **tags**: java-runtime vmware
- **iconSlug**: spring
- **permalink**: /spring-cloud
- **releasePolicyLink**: <https://spring.io/projects/spring-cloud#support>
- **eolColumn**: OSS support
- **eoesColumn**: Commercial Support
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_)

### Custom fields

- **name**: supportedSpringBootVersions; **display**: after-release-column; **label**: Spring Boot; **description**: Supported Spring Boot versions

### Identifiers

- **purl**: `pkg:github/spring-cloud/spring-cloud-release`
- **purl**: `pkg:maven/org.springframework.cloud/spring-cloud-dependencies`
- **purl**: `pkg:maven/org.springframework.cloud/spring-cloud-commons`
- **purl**: `pkg:maven/org.springframework.cloud/spring-cloud-config`
- **purl**: `pkg:maven/org.springframework.cloud/spring-cloud-gateway`
- **purl**: `pkg:maven/org.springframework.cloud/spring-cloud-netflix`

### Auto

- **methods**:
  - **git**: <https://github.com/spring-cloud/spring-cloud-release.git>; **regex**: `^v?(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
  - release_table: <https://spring.io/projects/spring-cloud#support>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Branch
        - **regex**: `^(?P<value>\d+\.\d+)\.x$`
      - **eol**: End of OSS Support
      - **eoes**: End Enterprise Support \*
