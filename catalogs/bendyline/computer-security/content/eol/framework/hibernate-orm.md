---
id: "eol-hibernate-orm"
title: "Hibernate ORM end-of-life and support dates"
aliases:
  - "Hibernate ORM"
  - "hibernate-orm"
  - "hibernate"
eol:
  product: "hibernate-orm"
  category: "framework"
---

# Hibernate ORM end-of-life and support dates

> [Hibernate ORM](https://hibernate.org) (or simply Hibernate) is an open-source object–relational mapping tool for the Java programming language.
> It provides a framework for mapping an object-oriented domain model to a relational database.

Hibernate follows [Semantic Versioning](https://semver.org/).
A `{major}.{minor}` combination (6.0, 6.1, 6.2, e.g.) is called a series, and maintenance is based on series.

Series labeled _stable_, usually only the latest, are fully maintained with improvements, bug and security fixes.
Series labeled _limited-support_ [only receive updates that are requested by Red Hat customers](https://discourse.hibernate.org/t/which-version-is-long-term-support-version-for-hibernate-orm-version-5-5-3-or-5-6/9881/3),
and are not guaranteed to be available, except through [their commercial support offering](https://hibernate.org/support/).

Supported series, as well as their support level, are documented on the [Hibernate ORM releases page](https://hibernate.org/orm/releases/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Stable support | Limited support | Latest version | Latest release date | supportedJavaVersions | supportedJakartaEEVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7.4 | 2026-05-26 | No | No | 7.4.18 | 2026-12-07 | 17, 21, 25 or 26 | 11 | <https://github.com/hibernate/hibernate-orm/releases/tag/7.4.18> |
| 7.3 | 2026-03-16 | 2026-06-07 | Yes | 7.3.13 | 2026-08-02 | 17, 21, 25 or 26 | 11 | <https://github.com/hibernate/hibernate-orm/releases/tag/7.3.13> |
| 7.2 | 2025-10-08 | 2026-06-09 | No | 7.2.26 | 2026-11-19 | 17, 21 or 25 | 11 | <https://github.com/hibernate/hibernate-orm/releases/tag/7.2.26> |
| 7.1 | 2025-08-08 | 2026-06-07 | Yes | 7.1.36 | 2026-09-17 | 17, 21 or 25 | 11 | <https://github.com/hibernate/hibernate-orm/releases/tag/7.1.36> |
| 7.0 | 2025-05-20 | 2025-08-10 | Yes | 7.0.10 | 2025-08-10 | 17, 21 or 23 | 11 | <https://github.com/hibernate/hibernate-orm/releases/tag/7.0.10> |
| 6.6 | 2024-08-08 | 2026-06-09 | No | 6.6.59 | 2026-10-18 | 11, 17, 21 or 25 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.6.59> |
| 6.5 | 2024-04-25 | 2024-09-18 | Yes | 6.5.3 | 2024-09-18 | 11, 17, 21, 22 or 23 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.5.3> |
| 6.4 | 2023-11-23 | 2024-08-06 | Yes | 6.4.10 | 2024-08-06 | 11, 17 or 21 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.4.10> |
| 6.3 | 2023-09-01 | 2023-11-23 | Yes | 6.3.2 | 2023-11-23 | 11, 17, 20 or 21 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.3.2> |
| 6.2 | 2023-03-31 | 2026-05-03 | Yes | 6.2.52 | 2026-05-03 | 11, 17, 20 or 21 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.2.52> |
| 6.1 | 2022-06-07 | 2023-03-31 | Yes | 6.1.7 | 2023-02-07 | 11, 17 or 18 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.1.7> |
| 6.0 | 2022-04-01 | 2022-06-07 | Yes | 6.0.2 | 2022-05-25 | 11, 17 or 18 | 10 | <https://github.com/hibernate/hibernate-orm/releases/tag/6.0.2> |
| 5.6 | 2021-10-11 | 2023-02-06 | Yes | 5.6.15 | 2023-02-06 | 8, 11, 17 or 18 | 8 | <https://github.com/hibernate/hibernate-orm/releases/tag/5.6.15> |
| 5.5 | 2021-06-01 | 2021-12-16 | Yes | 5.5.9 | 2021-12-16 | 8, 11 or 17 | 8 | <https://github.com/hibernate/hibernate-orm/releases/tag/5.5.9> |
| 5.4 | 2018-12-12 | 2022-01-10 | Yes | 5.4.33 | 2022-01-10 | 8, 11 or 17 | 8 | <https://github.com/hibernate/hibernate-orm/releases/tag/5.4.33> |
| 5.3 | 2018-05-14 | 2026-01-19 | Yes | 5.3.39 | 2026-06-29 | 8, 11 or 17 | 8 | <https://github.com/hibernate/hibernate-orm/releases/tag/5.3.39> |

Changelog link template: `https://github.com/hibernate/hibernate-orm/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2026-01-10
- **category**: framework
- **iconSlug**: hibernate
- **permalink**: /hibernate-orm
- **releasePolicyLink**: <https://hibernate.org/support/maintenance-policy/>
- **eolColumn**: Stable support
- **eoesColumn**: Limited support

### Alternate urls

- /hibernate

### Custom fields

- **name**: supportedJavaVersions; **display**: api-only; **label**: JDK; **description**: Supported JDK versions; **link**: <https://hibernate.org/orm/releases/>
- **name**: supportedJakartaEEVersions; **display**: api-only; **label**: Jakarta EE; **description**: Supported Jakarta EE versions; **link**: <https://hibernate.org/orm/releases/>

### Identifiers

- **cpe**: `cpe:/a:hibernate:hibernate_orm`
- **cpe**: `cpe:2.3:a:hibernate:hibernate_orm`
- **purl**: `pkg:maven/org.hibernate.orm/hibernate-core`
- **purl**: `pkg:maven/org.hibernate/hibernate-core`
- **purl**: `pkg:github/hibernate/hibernate-orm`

### Auto

- **methods**:
  - **git**: <https://github.com/hibernate/hibernate-orm.git>
