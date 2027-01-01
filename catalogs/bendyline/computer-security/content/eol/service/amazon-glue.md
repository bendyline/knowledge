---
id: "eol-amazon-glue"
title: "Amazon Glue end-of-life and support dates"
aliases:
  - "Amazon Glue"
  - "amazon-glue"
eol:
  product: "amazon-glue"
  category: "service"
---

# Amazon Glue end-of-life and support dates

> [Amazon Glue](https://aws.amazon.com/glue/) is a serverless data integration service that makes
> it easier to discover, prepare, move, and integrate data from multiple sources for analytics,
> machine learning (ML), and application development.

The AWS Glue version determines the runtime versions of Apache Spark and Python. New versions of
Glue generally include major version upgrades for Apache Spark and Python, so be sure to refer to
Spark and Python migration guides when upgrading to a newer version of Glue.

Jobs running on deprecated versions of AWS Glue are not eligible for technical support, security
patches, or any other updates. AWS Glue will also not honor SLAs when jobs are run on deprecated
versions.

## [Compatibility Matrix](https://docs.aws.amazon.com/glue/latest/dg/release-notes.html)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | End of life | Changelog | sparkVersion | pythonVersion | javaVersion |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.1 |  | 2026-11-29 | No | <https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-61-lower-costs-lineage-iceberg/> | 4.1.3 | 3.14 | 17 |
| 6.0 |  | 2026-08-21 | No | <https://aws.amazon.com/about-aws/whats-new/2026/08/aws-glue-6-0-price-reduction-iceberg-v3/> | 4.1.1 | 3.13 | 17 |
| 5.1 |  | 2025-11-26 | No | <https://aws.amazon.com/about-aws/whats-new/2025/11/aws-glue-5-1/> | 3.5.6 | 3.11 | 17 |
| 5.0 |  | 2024-12-03 | No | <https://aws.amazon.com/about-aws/whats-new/2024/12/aws-glue-5-0/> | 3.5.4 | 3.11 | 17 |
| 4.0 |  | 2022-11-28 | No | <https://aws.amazon.com/about-aws/whats-new/2022/11/introducing-aws-glue-4-0/> | 3.3.0 | 3.10 | 8 |
| 3.0 |  | 2021-08-19 | No | <https://aws.amazon.com/blogs/big-data/introducing-aws-glue-3-0-with-optimized-apache-spark-3-1-runtime-for-faster-data-integration/> | 3.1.1 | 3.7 | 8 |
| 2.0 |  | 2020-08-10 | 2026-04-01 | <https://aws.amazon.com/blogs/aws/aws-glue-version-2-0-featuring-10x-faster-job-start-times-and-1-minute-minimum-billing-duration/> | 2.4.3 | 3.7 | N/A |
| 1.0 | 1.0 (Python 3) | 2019-07-25 | 2026-04-01 | <https://docs.aws.amazon.com/glue/latest/dg/glue-version-support-policy.html> | 2.4.3 | 3.6 | N/A |
| 1.0-python-2 | 1.0 (Python 2) | 2019-07-25 | 2026-04-01 | <https://docs.aws.amazon.com/glue/latest/dg/glue-version-support-policy.html> | 2.4 | 2.7 | N/A |
| 0.9 |  | 2019-07-25 | 2026-04-01 | <https://docs.aws.amazon.com/glue/latest/dg/glue-version-support-policy.html> | 2.2.1 | 2.7 | N/A |

## Product details

- **addedAt**: 2023-09-24
- **category**: service
- **tags**: amazon
- **iconSlug**: amazonaws
- **permalink**: /amazon-glue
- **releasePolicyLink**: <https://docs.aws.amazon.com/glue/latest/dg/glue-version-support-policy.html>
- **latestColumn**: false
- **staleReleaseThresholdDays**: 2000

### Custom fields

- **name**: pythonVersion; **display**: api-only; **label**: Python; **description**: Python version; **link**: <https://docs.aws.amazon.com/glue/latest/dg/release-notes.html>
- **name**: sparkVersion; **display**: api-only; **label**: Spark; **description**: Spark version; **link**: <https://docs.aws.amazon.com/glue/latest/dg/release-notes.html>
- **name**: javaVersion; **display**: api-only; **label**: Java; **description**: Supported Java version; **link**: <https://docs.aws.amazon.com/glue/latest/dg/release-notes.html>

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/glue/latest/dg/release-notes.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: AWS Glue version
        - **regex**: ^AWS Glue (?P\<value\>\\d+\\.\\d+).\*\$
      - **eol**:
        - **column**: AWS Glue version
        - **regex**: `^.+\(end\s+of\s+life\s+on\s+(?P<value>.+)\).*$`
      - **pythonVersion**:
        - **column**: Supported runtime environment versions
        - **regex**: `(?s).*Python\s+(?P<value>\d+\.\d+).*`
      - **sparkVersion**:
        - **column**: Supported runtime environment versions
        - **regex**: `(?s).*Spark\s+(?P<value>\d+\.\d+\.\d+).*`
      - **javaVersion**:
        - **column**: Supported Java version
        - **regex**: `^(?:Java\s+(?P<value>\d+)|N/A)$`
        - **template**: \{% if value %\}\{\{value\}\}\{% else %\}N/A\{% endif %\}
