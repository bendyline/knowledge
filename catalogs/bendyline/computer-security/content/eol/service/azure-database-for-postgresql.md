---
id: "eol-azure-database-for-postgresql"
title: "Azure Database for PostgreSQL end-of-life and support dates"
aliases:
  - "Azure Database for PostgreSQL"
  - "azure-database-for-postgresql"
  - "azure-postgresql"
eol:
  product: "azure-database-for-postgresql"
  category: "service"
---

# Azure Database for PostgreSQL end-of-life and support dates

> [Azure Database for PostgreSQL](https://azure.microsoft.com/en-us/products/postgresql/) is a fully managed
> relational database service from Microsoft, based on the community version of the open-source
> [PostgreSQL](/postgresql) database engine.

Azure Database for PostgreSQL follows the [PostgreSQL community versioning policy](https://www.postgresql.org/support/versioning/).
Microsoft supports a PostgreSQL major version until its Azure Standard Support End Date.
New PostgreSQL major versions are typically made available on Azure within a few months of their community release.

For more details about upgrades, see [the major version upgrade documentation](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-perform-major-version-upgrade).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life |
| --- | --- | --- |
| 18 | 2025-09-25 | 2030-11-14 |
| 17 | 2024-09-30 | 2029-11-08 |
| 16 | 2023-10-15 | 2028-11-09 |
| 15 | 2023-05-15 | 2027-11-11 |
| 14 | 2022-06-29 | 2027-01-31 |
| 13 | 2021-05-25 | 2026-07-31 |
| 12 | 2020-09-22 | 2026-07-31 |
| 11 | 2019-07-24 | 2026-07-31 |

## Product details

- **addedAt**: 2026-04-09
- **category**: service
- **tags**: database microsoft
- **permalink**: /azure-database-for-postgresql
- **releasePolicyLink**: <https://learn.microsoft.com/en-us/azure/postgresql/configure-maintain/concepts-version-policy>
- **latestColumn**: false

### Alternate urls

- /azure-postgresql

### Auto

- **methods**:
  - release_table: <https://learn.microsoft.com/en-us/azure/postgresql/configure-maintain/concepts-version-policy>
    - **fields**:
      - **releaseCycle**:
        - **column**: PostgreSQL Version
        - **regex**: `^PostgreSQL\s+(?P<value>\d+).*$`
      - **releaseDate**: Azure Standard Support Start Date
      - **eol**: Azure Standard Support End Date
