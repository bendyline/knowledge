---
id: "eol-amazon-rds-mariadb"
title: "Amazon RDS for MariaDB end-of-life and support dates"
aliases:
  - "Amazon RDS for MariaDB"
  - "amazon-rds-mariadb"
eol:
  product: "amazon-rds-mariadb"
  category: "service"
---

# Amazon RDS for MariaDB end-of-life and support dates

> [Amazon RDS for MariaDB](https://aws.amazon.com/rds/mariadb) is a PaaS offering from Amazon for
> creating managed MariaDB databases. RDS makes it easier to set up, operate, and
> scale MariaDB deployments on AWS cloud.

Version numbers on Amazon RDS for MariaDB are identical to those of [MariaDB](/mariadb). As general
guidance, new versions of the MariaDB engine become available on Amazon RDS within 5 months of their
general availability.

Major versions (`x.y` in Amazon RDS terminology) are supported [until the MariaDB Community
Edition end of life](/mariadb), with a minimum of 3 years from their release date on Amazon RDS.
Minor versions (`x.y.z` in Amazon RDS terminology) are supported at least for 1 year after their
release date on Amazon RDS. Note that in some cases Amazon may deprecate specific major or minor
versions sooner, such as when there are security issues.

Depending on the configuration, the kind of version (major or minor) and their deprecation status,
[upgrades can be manual, automatic, or forced](https://aws.amazon.com/rds/faqs/#How_do_I_control_if_and_when_the_engine_version_of_my_DB_instance_is_upgraded_to_new_supported_versions.3F).
When a minor release is deprecated, users are expected to upgrade within a 3-month period. This
period is increased to 6 months for major releases. Upgrades are performed during the configured
scheduled maintenance windows. These windows are initially automatically set by AWS but can be
overridden in the AWS console.

For the most up-to-date information about the Amazon RDS deprecation policy for MariaDB, see [Amazon
RDS FAQs](http://aws.amazon.com/rds/faqs/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 12.3 | 2026-08-07 | 2029-06-30 | 12.3.4 | 2026-12-16 |
| 11.8 | 2025-08-25 | 2028-06-30 | 11.8.10 | 2026-12-16 |
| 11.4 | 2024-10-15 | 2029-05-31 | 11.4.14 | 2026-12-16 |
| 10.11 | 2023-08-21 | 2028-02-29 | 10.11.20 | 2026-12-16 |
| 10.6 | 2022-02-03 | 2026-12-31 | 10.6.28 | 2026-09-04 |
| 10.5 | 2021-01-21 | 2026-08-31 | 10.5.29 | 2025-05-20 |
| 10.4 | 2020-04-06 | 2025-02-28 | 10.4.34 | 2024-06-14 |
| 10.3 | 2018-10-23 | 2023-10-23 | 10.3.39 | 2023-06-15 |

## Product details

- **addedAt**: 2024-08-01
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazonrds
- **permalink**: /amazon-rds-mariadb
- **releasePolicyLink**: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MariaDB.Concepts.VersionMgmt.html>

### Auto

- **methods**:
  - version_table: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MariaDB.Concepts.VersionMgmt.html>; name_column: MariaDB engine version; date_column: RDS release date; **regex**: `(?P<version>\d+(\.\d+)*)`; **template**: `{{version}}`
  - release_table: <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MariaDB.Concepts.VersionMgmt.html>; **selector**: #rds-mariadb-version-release-calendar table
    - **fields**:
      - **releaseCycle**:
        - **column**: MariaDB major version
        - **regex**: `^MariaDB\s+(?P<value>\d+\.\d+).*$`
      - **eol**: RDS end of standard support date
