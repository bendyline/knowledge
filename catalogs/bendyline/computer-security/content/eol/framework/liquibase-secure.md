---
id: "eol-liquibase-secure"
title: "Liquibase Secure end-of-life and support dates"
aliases:
  - "Liquibase Secure"
  - "liquibase-secure"
  - "liquibase-pro"
eol:
  product: "liquibase-secure"
  category: "framework"
---

# Liquibase Secure end-of-life and support dates

> [Liquibase Secure](https://www.liquibase.com/liquibase-secure) is the commercial edition of
> [Liquibase](/liquibase), a tool for tracking, managing and applying database schema changes.

Liquibase Secure follows a fix-forward model: fixes, including security fixes, ship only in the
newest release. When a new release ships, older releases are superseded. They are still supported,
but users must upgrade to the newest release to receive fixes.

Each release is supported for 24 months from its own release date. For each release cycle, the
dates above are those of its latest release.

Releases before 5.0 were published as Liquibase Pro.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Fixes | Technical Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 6.0 | 2026-09-29 | No | 2028-11-24 | 6.0.3 | 2026-11-24 |
| 5.2 | 2026-06-09 | 2026-09-29 | 2028-08-12 | 5.2.2 | 2026-08-12 |
| 5.1 | 2026-02-18 | 2026-06-09 | 2028-03-26 | 5.1.1 | 2026-03-26 |
| 5.0 | 2025-09-30 | 2026-02-18 | 2027-11-24 | 5.0.3 | 2025-11-24 |
| 4.33 | 2025-07-09 | 2025-09-30 | 2027-07-09 | 4.33.0 | 2025-07-09 |
| 4.32 | 2025-05-21 | 2025-07-09 | 2027-07-03 | 4.32.1 | 2025-07-03 |
| 4.31 | 2025-01-16 | 2025-05-21 | 2027-02-17 | 4.31.1 | 2025-02-17 |
| 4.30 | 2024-11-05 | 2025-01-16 | 2026-11-05 | 4.30.0 | 2024-11-05 |
| 4.29 | 2024-07-25 | 2024-11-05 | 2026-10-16 | 4.29.3 | 2024-10-16 |

## Product details

- **addedAt**: 2026-10-09
- **category**: framework
- **tags**: java-runtime
- **iconSlug**: liquibase
- **permalink**: /liquibase-secure
- **versionCommand**: liquibase --version
- **releasePolicyLink**: <https://docs.liquibase.com/secure/supported-versions>
- **eolColumn**: Technical Support
- **eoasColumn**: Fixes

### Alternate urls

- /liquibase-pro

### Identifiers

- **purl**: `pkg:maven/com.liquibase/liquibase-commercial`
- **purl**: `pkg:maven/org.liquibase/liquibase-commercial`
- **purl**: `pkg:docker/liquibase/liquibase-secure`

### Auto

- **methods**:
  - json_versions: <https://docs.liquibase.com/secure-lifecycle.json>; **selector**: `$.builds[*]`; **name**: `$.version`; **date**: `$.releaseDate`
  - json_releases: <https://docs.liquibase.com/secure-lifecycle.json>; **selector**: `$.cycles[*]`
    - **fields**:
      - **releaseCycle**: `$.cycle`
      - **releaseDate**: `$.releaseDate`
      - **eol**: `$.eol`
