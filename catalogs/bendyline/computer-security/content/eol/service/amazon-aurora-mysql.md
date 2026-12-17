---
id: "eol-amazon-aurora-mysql"
title: "Amazon Aurora MySQL end-of-life and support dates"
aliases:
  - "Amazon Aurora MySQL"
  - "amazon-aurora-mysql"
eol:
  product: "amazon-aurora-mysql"
  category: "service"
---

# Amazon Aurora MySQL end-of-life and support dates

> [Amazon Aurora MySQL](https://aws.amazon.com/rds/aurora/) is a MySQL-compatible edition of Amazon
> Aurora, a PaaS offering from Amazon for creating serverless, managed MySQL databases. Aurora makes
> it easier to set up, operate, and scale MySQL deployments on AWS cloud.

Aurora MySQL version lines correspond to MySQL community versions: version 2 is MySQL 5.7-compatible
and version 3 is MySQL 8.0-compatible. Version 1 (MySQL 5.6-compatible) is deprecated.
As general guidance, new versions of the MySQL engine become available on Amazon Aurora within a few
months of their general availability. In general, Aurora minor versions are released quarterly.

Major versions (`x` in Amazon Aurora terminology) are supported at least
[until the MySQL community end of life](/mysql). Certain minor versions (`x.y` in Amazon Aurora
terminology) are supported at least for 1 year after their release date on Amazon Aurora. Note that
in some cases Amazon may deprecate specific major or minor versions sooner, such as when there are
security issues.

Depending on the configuration, the kind of version (major or minor) and their deprecation status,
[upgrades can be manual, automatic, or forced](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#Aurora.Maintenance.AMVU).
When a minor release is deprecated, users are expected to upgrade within a 3-month period. This
period is increased to 6 months for major releases. Upgrades are performed during the configured
scheduled maintenance windows. These windows are initially automatically set by AWS but can be
overridden in the AWS console.

For the most up-to-date information about the Amazon Aurora deprecation policy for MySQL, see
[Amazon Aurora FAQs](https://aws.amazon.com/rds/aurora/faqs/).

On the Aurora end of standard support date, Amazon Aurora automatically enrolls your databases in RDS Extended Support.
RDS Extended Support is a paid offering available for up to 3 years past the Aurora end of standard support date for a major engine version, see
[Using Amazon RDS Extended Support with Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/extended-support.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | End of life | Extended Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 8.4 |  | 2026-05-21 | 2032-04-30 | No | 8.4.12 | 2026-11-20 |
| 3 | 3 (MySQL 8.0) | 2021-11-23 | 2028-04-30 | 2029-07-31 | 3.14 | 2026-10-26 |
| 2 | 2 (MySQL 5.7) | 2018-02-06 | 2024-10-31 | 2029-06-30 | 2.12 | 2023-07-25 |
| 1 | 1 (MySQL 5.6) | 2015-07-27 | 2023-02-28 | Yes | 1.23.4 | 2022-08-11 |

## Product details

- **addedAt**: 2026-08-23
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazonrds
- **permalink**: /amazon-aurora-mysql
- **releasePolicyLink**: <https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.release-calendars.html>
- **eoesColumn**: Extended Support

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.release-calendars.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Aurora major version
        - **regex**: ^Aurora MySQL version (?P\<value\>\\d+(\\.\\d+)?).\*\$
      - **eol**: Aurora end of standard support date
      - **eoes**: RDS end of Extended Support date
  - version_table: <https://docs.aws.amazon.com/AmazonRDS/latest/AuroraMySQLReleaseNotes/AuroraMySQL.release-calendars.html>; name_column: Aurora MySQL version; **regex**: `^(?P<major>\d+)\.(?P<minor>\d{1,2})(\.(?P<patch>\d+))?.*$`; date_column: Aurora MySQL release date
