---
id: "eol-heroku-postgres"
title: "Heroku Postgres end-of-life and support dates"
aliases:
  - "Heroku Postgres"
  - "heroku-postgres"
eol:
  product: "heroku-postgres"
  category: "service"
---

# Heroku Postgres end-of-life and support dates

> [Heroku Postgres](https://www.heroku.com/postgres/) is the Cloud database (DBaaS) service for Heroku based on PostgreSQL.
> Heroku Postgres provides features like continuous protection, rollback, and high availability; also forks, followers, and data clips.

{: .warning }
> On February 6, 2026, Heroku published [a blog post](https://www.heroku.com/blog/an-update-on-heroku/) announcing a transition to a "sustaining engineering model".
> Enterprise Account contracts will no longer be offered to new customers.
> Existing Enterprise subscriptions and support contracts will continue to be fully honored and may renew as usual.

The [PostgreSQL](/postgresql) project releases new major releases yearly.
Heroku Postgres supports each major release after testing for compatibility with its platform.
Major releases are supported for three years.

When a new major release is out, Heroku deprecates the third major release before it.

- On the deprecation date, Heroku notifies customers via email about the deprecation process for their affected databases.
- Three months after the deprecation date, Heroku prevents provisioning new databases on the deprecated release.
  Creating forks and followers of existing databases is still allowed.
- Five months after the deprecation date, Heroku schedules forced upgrades for databases that still run a deprecated release.
- Six months after the deprecation date, the release becomes end-of-life.

Minor versions are released shortly after they’re available on Postgres.
Users can’t update the minor versions themselves.
If a new minor version is available and the database is on an older minor version, Heroku automatically updates the minor version after each database maintenance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Provisionable | Forced upgrades | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- |
| 18 | 2026-08-04 | No | No | <https://devcenter.heroku.com/changelog-items/3751> |  |
| 17 | 2025-05-28 | No | No | <https://devcenter.heroku.com/changelog-items/3236> | 730 |
| 16 | 2024-04-29 | No | No | <https://devcenter.heroku.com/changelog-items/2777> | 1095 |
| 15 | 2023-03-09 | 2026-11-11 | 2027-02-28 | <https://devcenter.heroku.com/changelog-items/2551> |  |
| 14 | 2022-03-23 | 2025-08-28 | 2025-11-28 | <https://devcenter.heroku.com/changelog-items/2372> |  |
| 13 | 2021-02-03 | 2024-07-29 | 2024-10-29 | <https://devcenter.heroku.com/changelog-items/2022> |  |
| 12 | 2020-02-04 | 2024-02-29 | 2024-05-30 | <https://www.heroku.com/blog/posgtresql-12/> |  |
| 11 | 2019-03-21 | 2023-11-10 | 2024-01-10 | <https://www.heroku.com/blog/postgresql-11-general-availability/> |  |

## Product details

- **addedAt**: 2026-08-30
- **category**: service
- **tags**: heroku database
- **permalink**: /heroku-postgres
- **iconSlug**: heroku
- **versionCommand**: heroku pg\:info
- **releasePolicyLink**: <https://devcenter.heroku.com/articles/heroku-postgres-version-support>
- **latestColumn**: false
- **eoasColumn**: Provisionable
- **eolColumn**: Forced upgrades

### Auto

- **methods**:
  - release_table: <https://devcenter.heroku.com/articles/heroku-postgres-version-support>
    - **fields**:
      - **releaseCycle**: Version
      - **eol**: End-Of-Life Date
