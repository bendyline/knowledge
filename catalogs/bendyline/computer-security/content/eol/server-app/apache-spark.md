---
id: "eol-apache-spark"
title: "Apache Spark end-of-life and support dates"
aliases:
  - "Apache Spark"
  - "apache-spark"
  - "spark"
eol:
  product: "apache-spark"
  category: "server-app"
---

# Apache Spark end-of-life and support dates

> [Apache Spark](https://spark.apache.org/) is a multi-language engine for executing data
> engineering, data science, and machine learning on single-node machines or clusters.

Apache Spark follows [semantic versioning](https://semver.org). Up to 4.2, minor releases happened
roughly every 6 months and were maintained with bug and security fixes for a period of 18 months.
The last minor release within a major release was typically maintained for longer as an LTS release.
For example, 2.4 was released on November 2nd 2018 and has been maintained for 31 months.

Starting with 4.3, feature releases ship quarterly and a new major release ships every year. Major
and feature releases are maintained for 6 months. The last feature release of each major line is
the LTS release and is maintained for 18 months. For 4.x, the LTS release is 4.5 rather than 4.3.

As an exception, 3.5.x has an extended LTS period (security fixes only) ending November 2027 to
allow time for migrations. This extension does not apply to Spark sub-projects with separate
repositories (Spark Connect for Swift/Rust/Go, Spark Kubernetes Operator).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 4.3 | 2026-10-30 |  | 2027-04-30 | 4.3.0 | 2026-10-27 |  |
| 4.2 | 2026-07-14 |  | 2028-01-14 | 4.2.1 | 2026-10-21 |  |
| 4.1 | 2025-12-11 |  | 2027-06-11 | 4.1.4 | 2026-10-21 | <https://spark.apache.org/downloads.html> |
| 4.0 | 2025-05-19 |  | 2026-11-23 | 4.0.5 | 2026-10-21 |  |
| 3.5 | 2023-09-09 | Yes | 2027-11-30 | 3.5.10 | 2026-11-13 |  |
| 3.4 | 2023-04-07 |  | 2024-10-21 | 3.4.4 | 2024-10-21 |  |
| 3.3 | 2022-06-09 |  | 2023-12-09 | 3.3.4 | 2023-12-08 |  |
| 3.2 | 2021-10-06 |  | 2023-04-09 | 3.2.4 | 2023-04-09 |  |
| 3.1 | 2021-02-22 |  | 2022-08-22 | 3.1.3 | 2022-02-06 |  |
| 3.0 | 2020-06-06 |  | 2021-12-06 | 3.0.3 | 2021-06-15 |  |
| 2.4 | 2018-10-29 | Yes | 2021-05-09 | 2.4.8 | 2021-05-09 |  |
| 2.3 | 2018-02-22 |  | 2019-08-25 | 2.3.4 | 2019-08-25 |  |
| 2.2 | 2017-06-30 |  | 2019-01-30 | 2.2.3 | 2019-01-07 |  |
| 2.1 | 2016-12-15 |  | 2018-06-26 | 2.1.3 | 2018-06-26 |  |
| 2.0 | 2016-07-19 |  | 2016-12-15 | 2.0.2 | 2016-11-07 |  |
| 1.6 | 2015-12-21 |  | 2016-07-19 | 1.6.3 | 2016-11-02 |  |
| 1.5 | 2015-09-08 |  | 2015-12-21 | 1.5.2 | 2015-11-09 |  |
| 1.4 | 2015-06-02 |  | 2015-09-08 | 1.4.1 | 2015-07-08 |  |
| 1.3 | 2015-03-05 |  | 2015-06-02 | 1.3.1 | 2015-04-11 |  |
| 1.2 | 2014-12-10 |  | 2015-04-05 | 1.2.2 | 2015-04-05 |  |
| 1.1 | 2014-09-03 |  | 2014-12-10 | 1.1.1 | 2014-11-19 |  |
| 1.0 | 2014-05-26 |  | 2014-09-03 | 1.0.2 | 2014-07-25 |  |

Changelog link template: `https://spark.apache.org/releases/spark-release-{{'__LATEST__'|replace:'.','-'}}.html`

## Product details

- **addedAt**: 2023-09-24
- **category**: server-app
- **tags**: apache java-runtime
- **iconSlug**: apachespark
- **permalink**: /apache-spark
- **releasePolicyLink**: <https://spark.apache.org/versioning-policy.html>
- **eolColumn**: Support
- **versionCommand**: spark-shell --version

### Alternate urls

- /spark

### Identifiers

- **repology**: apache-spark
- **cpe**: `cpe:/a:apache:spark`
- **cpe**: `cpe:2.3:a:apache:spark`
- **purl**: `pkg:github/apache/spark`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/spark.git>
