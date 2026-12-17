---
id: "eol-amazon-rds-postgresql"
title: "Amazon RDS for PostgreSQL end-of-life and support dates"
aliases:
  - "Amazon RDS for PostgreSQL"
  - "amazon-rds-postgresql"
eol:
  product: "amazon-rds-postgresql"
  category: "service"
---

# Amazon RDS for PostgreSQL end-of-life and support dates

> [Amazon RDS for PostgreSQL](https://aws.amazon.com/rds/postgresql) is a PaaS offering from Amazon
> for creating managed PostgreSQL databases. RDS makes it easier to set up, operate, and scale
> PostgreSQL deployments on AWS cloud.

Version numbers on Amazon RDS for PostgreSQL are identical to those of [PostgreSQL](/postgresql).
As general guidance, new versions of the PostgreSQL engine become available on Amazon RDS within 5
months of their general availability.

Major versions (`x` in Amazon RDS terminology for versions >= 10) are supported
[until the PostgreSQL end of life](/postgresql), with a minimum of 3 years from their release date
on Amazon RDS. Minor versions (`x.y` in Amazon RDS terminology for versions >= 10) are supported at
least for 1 year after their release date on Amazon RDS. Note that in some cases Amazon may
deprecate specific major or minor versions sooner, such as when there are security issues.

Depending on the configuration, the kind of version (major or minor) and their deprecation status,
[upgrades can be manual, automatic, or forced](https://aws.amazon.com/rds/faqs/#How_do_I_control_if_and_when_the_engine_version_of_my_DB_instance_is_upgraded_to_new_supported_versions.3F).
When a minor release is deprecated, users are expected to upgrade within a 3-month period. This
period is increased to 6 months for major releases. Upgrades are performed during the configured
scheduled maintenance windows. These windows are initially automatically set by AWS but can be
overridden in the AWS console.

For the most up-to-date information about the Amazon RDS deprecation policy for PostgreSQL, see
[Amazon RDS FAQs](http://aws.amazon.com/rds/faqs/).

On the RDS end of standard support date, Amazon RDS automatically enrolls your databases in RDS Extended Support.
RDS Extended Support is a paid offering available for up to 3 years past the RDS end of standard support date for a major engine version, see
[Using Amazon RDS Extended Support](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Extended Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 18 | 2025-11-14 | 2031-02-28 | 2034-02-28 | 18.7 | 2026-11-26 |
| 17 | 2024-11-14 | 2030-02-28 | 2033-02-28 | 17.12 | 2026-11-26 |
| 16 | 2023-11-17 | 2029-02-28 | 2032-02-29 | 16.16 | 2026-11-26 |
| 15 | 2023-02-27 | 2028-02-29 | 2031-02-28 | 15.20 | 2026-11-26 |
| 14 | 2022-02-03 | 2027-02-28 | 2030-02-28 | 14.25 | 2026-11-26 |
| 13 | 2021-02-24 | 2026-02-28 | 2029-02-28 | 13.23 | 2025-11-13 |
| 12 | 2020-03-31 | 2025-02-28 | 2028-02-29 | 12.22 | 2024-11-21 |
| 11 | 2019-03-13 | 2024-02-29 | 2027-03-31 | 11.22 | 2023-11-17 |
| 10 | 2018-02-27 | 2023-04-30 | Yes | 10.23 | 2023-01-24 |
| 9.6 | 2016-11-11 | 2022-04-30 | Yes | 9.6.24 | 2022-01-24 |

## Product details

- **addedAt**: 2023-03-30
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazonrds
- **permalink**: /amazon-rds-postgresql
- **releasePolicyLink**: <https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html>
- **eoesColumn**: Extended Support

### Auto

- **methods**:
  - version_table: <https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html>; name_column: PostgreSQL minor engine version; date_column: RDS release date; **regex**: `(?P<version>\d+(\.\d+)*)`; **template**: `{{version}}`
  - release_table: <https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: PostgreSQL major version
        - **regex**: `^PostgreSQL\s+(?P<value>\d+(\.\d+)?).*$`
      - **eol**: RDS end of standard support date
      - **eoes**: RDS end of Extended Support date
