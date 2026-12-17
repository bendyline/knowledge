---
id: "eol-amazon-msk"
title: "Amazon MSK end-of-life and support dates"
aliases:
  - "Amazon MSK"
  - "amazon-msk"
  - "msk"
  - "managed-streaming-for-apache-kafka"
  - "aws-msk"
eol:
  product: "amazon-msk"
  category: "service"
---

# Amazon MSK end-of-life and support dates

> [Amazon Managed Streaming for Apache Kafka (Amazon MSK)](https://aws.amazon.com/msk/) is a streaming data service
> that manages Apache Kafka infrastructure and operations.

Amazon publishes a list of
[Supported Apache Kafka versions](https://docs.aws.amazon.com/msk/latest/developerguide/supported-kafka-versions.html)
with End-of-Support dates.

## [Upgrading](https://docs.aws.amazon.com/msk/latest/developerguide/version-upgrades.html)

A cluster using a Kafka version after its end of support date is auto-upgraded to the recommended Kafka version.
Automatic upgrades can happen at any time after the end of support date. No notifications
are sent before the upgrade.

Cluster creation for EOL versions is phased out gradually, but no timelines are provided. Patch releases are not
always documented by AWS, such as `3.5.2`. Clusters running 4.0 and above do not support Zookeeper.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 4.2 | 2026-07-15 | No | 4.2.x | 2026-07-15 |
| 4.1 | 2025-10-15 | No | 4.1.x | 2025-10-15 |
| 4.0 | 2025-05-16 | No | 4.0.x | 2025-05-16 |
| 3.9 | 2025-04-21 | No | 3.9.x | 2025-04-21 |
| 3.8 | 2025-02-20 | No | 3.8.x | 2025-02-20 |
| 3.7 | 2024-05-29 | 2026-09-01 | 3.7.x | 2024-05-29 |
| 3.6 | 2023-11-16 | 2026-06-01 | 3.6.0 | 2023-11-16 |
| 3.5 | 2023-09-26 | 2025-10-23 | 3.5.1 | 2023-09-26 |
| 3.4 | 2023-05-04 | 2025-08-04 | 3.4.0 | 2023-05-04 |
| 3.3 | 2022-10-26 | 2024-09-11 | 3.3.2 | 2023-03-02 |
| 3.2 | 2022-06-22 | 2024-09-11 | 3.2.0 | 2022-06-22 |
| 3.1 | 2022-06-22 | 2024-09-11 | 3.1.1 | 2022-06-22 |
| 2.8 | 2021-05-19 | 2025-01-14 | 2.8.2-tiered | 2022-10-28 |
| 2.7 | 2020-12-29 | 2024-09-11 | 2.7.2 | 2021-12-21 |
| 2.6 | 2020-10-21 | 2024-09-11 | 2.6.3 | 2021-12-21 |
| 2.5 | 2020-09-30 | 2024-06-08 | 2.5.1 | 2020-09-30 |
| 2.4 | 2019-12-19 | 2024-06-08 | 2.4.1.1 | 2020-09-09 |
| 2.3 | 2019-12-19 | 2024-06-08 | 2.3.1 | 2019-12-19 |
| 2.2 | 2019-07-31 | 2024-06-08 | 2.2.1 | 2019-07-31 |

Changelog link template: `https://docs.aws.amazon.com/msk/latest/developerguide/supported-kafka-versions.html#{{'__LATEST__' | replace:'.x',''}}`

## Product details

- **addedAt**: 2025-07-28
- **category**: service
- **tags**: amazon
- **iconSlug**: amazonaws
- **permalink**: /amazon-msk
- **releasePolicyLink**: <https://docs.aws.amazon.com/msk/latest/developerguide/version-support.html>
- **eolColumn**: Support
- **staleReleaseThresholdDays**: 1000

### Alternate urls

- /msk
- /managed-streaming-for-apache-kafka
- /aws-msk

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/msk/latest/developerguide/supported-kafka-versions.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Apache Kafka version
        - **regex**: `^(?P<value>\d+\.\d+)\.x.*$`
      - **releaseDate**: MSK release date
      - **eol**: End of support date
