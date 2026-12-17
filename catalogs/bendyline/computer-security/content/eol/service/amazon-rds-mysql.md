---
id: "eol-amazon-rds-mysql"
title: "Amazon RDS for MySQL end-of-life and support dates"
aliases:
  - "Amazon RDS for MySQL"
  - "amazon-rds-mysql"
eol:
  product: "amazon-rds-mysql"
  category: "service"
---

# Amazon RDS for MySQL end-of-life and support dates

> [Amazon RDS for MySQL](https://aws.amazon.com/rds/mysql) is a PaaS offering from Amazon for
> creating managed MySQL Community Edition databases. RDS makes it easier to set up, operate, and
> scale MySQL deployments on AWS cloud.

Version numbers on Amazon RDS for MySQL are identical to those of [MySQL](/mysql). As general
guidance, new versions of the MySQL engine become available on Amazon RDS within 5 months of their
general availability by Oracle.

Major versions (`x.y` in Amazon RDS terminology) are supported [until the MySQL Community
Edition end of life](/mysql), with a minimum of 3 years from their release date on Amazon RDS.
Minor versions (`x.y.z` in Amazon RDS terminology) are supported at least for 1 year after their
release date on Amazon RDS. Note that in some cases Amazon may deprecate specific major or minor
versions sooner, such as when there are security issues.

Depending on the configuration, the kind of version (major or minor) and their deprecation status,
[upgrades can be manual, automatic, or forced](https://aws.amazon.com/rds/faqs/#How_do_I_control_if_and_when_the_engine_version_of_my_DB_instance_is_upgraded_to_new_supported_versions.3F).
When a minor release is deprecated, users are expected to upgrade within a 3-month period. This
period is increased to 6 months for major releases. Upgrades are performed during the configured
scheduled maintenance windows. These windows are initially automatically set by AWS but can be
overridden in the AWS console.

For the most up-to-date information about the Amazon RDS deprecation policy for MySQL, see [Amazon
RDS FAQs](http://aws.amazon.com/rds/faqs/).

On the RDS end of standard support date, Amazon RDS automatically enrolls your databases in RDS Extended Support.
RDS Extended Support is a paid offering available for up to 3 years past the RDS end of standard support date for a major engine version, see
[Using Amazon RDS Extended Support](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Minor Standard Support | End of life | Extended Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 9.7 | 2026-11-18 | 2031-07-31 | 2031-07-31 | 2034-07-31 | 9.7.4 | 2026-11-18 |
| 8.4.9 | 2026-04-21 | 2027-05-08 | 2029-07-31 | 2032-07-31 | 8.4.9 | 2026-05-08 |
| 8.0.46 | 2026-04-21 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.46 | 2026-07-15 |
| 8.4.8 | 2026-01-20 | 2027-02-03 | 2029-07-31 | 2032-07-31 | 8.4.8 | 2026-02-03 |
| 8.0.45 | 2026-01-20 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.45 | 2026-02-03 |
| 8.4.7 | 2025-10-21 | 2026-11-30 | 2029-07-31 | 2032-07-31 | 8.4.7 | 2025-11-13 |
| 8.0.44 | 2025-10-21 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.44 | 2025-11-13 |
| 8.4.6 | 2025-07-22 | 2026-09-30 | 2029-07-31 | 2032-07-31 | 8.4.6 | 2025-08-01 |
| 8.0.43 | 2025-07-22 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.43 | 2025-08-01 |
| 8.4.5 | 2025-04-15 | 2026-09-30 | 2029-07-31 | 2032-07-31 | 8.4.5 | 2025-04-29 |
| 8.0.42 | 2025-04-15 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.42 | 2025-04-29 |
| 8.4.4 | 2025-01-21 | 2026-05-31 | 2029-07-31 | 2032-07-31 | 8.4.4 | 2025-02-19 |
| 8.0.41 | 2025-01-21 | 2026-05-31 | 2026-07-31 | 2029-07-31 | 8.0.41 | 2025-02-19 |
| 8.4 | 2024-11-21 | 2029-07-31 | 2029-07-31 | 2032-07-31 | 8.4.13 | 2026-11-17 |
| 8.4.3 | 2024-10-15 | 2026-05-31 | 2029-07-31 | 2032-07-31 | 8.4.3 | 2024-11-21 |
| 8.0.40 | 2024-10-15 | 2026-05-31 | 2026-07-31 | 2029-07-31 | 8.0.40 | 2024-11-13 |
| 8.0 | 2018-10-23 | 2026-07-31 | 2026-07-31 | 2029-07-31 | 8.0.46 | 2026-07-15 |
| 5.7 | 2016-02-22 | 2024-02-29 | 2024-02-29 | 2029-06-30 | 5.7.44 | 2025-03-12 |
| 5.6 | 2013-07-01 | 2022-03-01 | 2022-03-01 | Yes | 5.6 | 2013-07-01 |

## Product details

- **addedAt**: 2023-03-08
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazonrds
- **permalink**: /amazon-rds-mysql
- **releasePolicyLink**: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html>
- **eoasColumn**: Minor Standard Support
- **eoesColumn**: Extended Support

### Auto

- **methods**:
  - version_table: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html>; name_column: MySQL engine version; date_column: RDS release date; **regex**: `(?P<version>\d+(\.\d+)*)`; **template**: `{{version}}`
  - release_table: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html>; **selector**: #rds-mysql-version-release-calendar table
    - **fields**:
      - **releaseCycle**:
        - **column**: MySQL major version
        - **regex**: `^MySQL\s+(?P<value>\d+\.\d+).*$`
      - **eol**: RDS end of standard support date
      - **eoes**: RDS end of Extended Support date
