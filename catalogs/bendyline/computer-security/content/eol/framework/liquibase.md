---
id: "eol-liquibase"
title: "Liquibase end-of-life and support dates"
aliases:
  - "Liquibase"
  - "liquibase"
eol:
  product: "liquibase"
  category: "framework"
---

# Liquibase end-of-life and support dates

> [Liquibase](https://www.liquibase.com/community) is an open-source database-independent library for
> tracking, managing and applying database schema changes.

Liquibase OSS is published under the Apache License 2.0.
Its commercial edition, Liquibase Secure (formerly Liquibase Pro), has its own release cycles and
support policy, documented on the [Liquibase Secure](/liquibase-secure) page.

Liquibase runs a loosely semantic versioning scheme (breaking changes may happen in minor
releases).

The support policy is not documented, but based on the releases' history, only the latest release is
actively maintained.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 5 | 2025-09-30 | No | 5.0.5 | 2026-12-09 | <https://github.com/liquibase/liquibase/releases/tag/v5.0.5> |
| 4 | 2020-07-13 | 2025-09-30 | 4.33.0 | 2025-07-09 | <https://github.com/liquibase/liquibase/releases/tag/v4.33.0> |

Changelog link template: `https://github.com/liquibase/liquibase/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-06-06
- **category**: framework
- **tags**: java-runtime
- **iconSlug**: liquibase
- **permalink**: /liquibase
- **versionCommand**: liquibase --version

### Identifiers

- **purl**: `pkg:github/liquibase/liquibase`
- **repology**: liquibase
- **cpe**: `cpe:2.3:a:liquibase:liquibase`

### Auto

- **methods**:
  - github_releases: liquibase/liquibase
