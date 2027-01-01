---
id: "eol-amazon-mq-activemq"
title: "Amazon MQ for ActiveMQ end-of-life and support dates"
aliases:
  - "Amazon MQ for ActiveMQ"
  - "amazon-mq-activemq"
eol:
  product: "amazon-mq-activemq"
  category: "service"
---

# Amazon MQ for ActiveMQ end-of-life and support dates

> [Amazon MQ for ActiveMQ](https://aws.amazon.com/amazon-mq/) is Amazon's managed broker service for running Apache ActiveMQ.

Amazon MQ for ActiveMQ uses Apache ActiveMQ version numbers in the form `X.Y.Z`. Amazon MQ treats a change in `X` as a major version upgrade, while changes in `Y` or `Z` are treated as minor version upgrades. When `autoMinorVersionUpgrade` is enabled, Amazon MQ upgrades brokers to the newest available patch version during the configured maintenance window.

The Amazon MQ version support calendar indicates when a broker engine version reaches end of support. After that date, Amazon MQ automatically upgrades brokers to the next supported version during a scheduled maintenance window, within 45 days of the end-of-support date. Amazon MQ provides at least 90 days notice before a version reaches end of support, and new brokers cannot be created on versions that are within 30 days of end of support.

Amazon MQ recommends using the latest supported ActiveMQ minor version. If no engine version is specified when creating a broker, Amazon MQ defaults to the latest supported version. For upgrade instructions, see [Upgrading an Amazon MQ broker engine version](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/upgrading-brokers.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life |
| --- | --- | --- |
| 5.19 | 2025-03-07 | No |
| 5.18 | 2023-03-18 | 2027-03-15 |
| 5.17 | 2022-03-09 | 2025-06-16 |
| 5.16 | 2020-06-25 | 2024-11-15 |
| 5.15 | 2017-06-27 | 2024-09-16 |

## Product details

- **addedAt**: 2026-08-12
- **category**: service
- **tags**: amazon
- **permalink**: /amazon-mq-activemq
- **releasePolicyLink**: <https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/activemq-version-management.html>
- **latestColumn**: false
- **staleReleaseThresholdDays**: 1460

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/activemq-version-management.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Apache ActiveMQ version
        - **regex**: ^ActiveMQ (?P\<value\>\\d+\\.\\d+).\*\$
      - **eol**: End of support on Amazon MQ
