---
id: "eol-amazon-mq-rabbitmq"
title: "Amazon MQ for RabbitMQ end-of-life and support dates"
aliases:
  - "Amazon MQ for RabbitMQ"
  - "amazon-mq-rabbitmq"
eol:
  product: "amazon-mq-rabbitmq"
  category: "service"
---

# Amazon MQ for RabbitMQ end-of-life and support dates

> [Amazon MQ for RabbitMQ](https://aws.amazon.com/amazon-mq/) is Amazon's managed broker service for running RabbitMQ.

The Amazon MQ version support calendar indicates when a broker engine version reaches end of support.
After that date, Amazon MQ automatically upgrades brokers to the next supported version during a scheduled maintenance window, within 45 days of the end-of-support date.
Amazon MQ provides at least 90 days notice before a version reaches end of support, and new brokers cannot be created on versions that are within 30 days of end of support.

Amazon MQ currently supports RabbitMQ 3 and RabbitMQ 4 release series.
In-place upgrades from RabbitMQ 3 to RabbitMQ 4 are supported.

RabbitMQ 4 is supported only on the `mq.m7g` instance type.
RabbitMQ 3 is supported on `mq.t3`, `mq.m5`, and `mq.m7g` instance types.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Changelog |
| --- | --- | --- | --- |
| 4.3 | 2026-09-09 | No | <https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-mq-rabbitmq-43/> |
| 4.2 | 2025-11-20 | No | <https://aws.amazon.com/about-aws/whats-new/2025/11/amazon-mq-rabbitmq-42/> |
| 3.13 | 2024-07-02 | 2027-06-15 |  |
| 3.12 | 2023-05-09 | 2025-03-17 |  |

## Product details

- **addedAt**: 2026-08-12
- **category**: service
- **tags**: amazon
- **permalink**: /amazon-mq-rabbitmq
- **releasePolicyLink**: <https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-version-support.html>
- **latestColumn**: false
- **staleReleaseThresholdDays**: 1095

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-version-support.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: RabbitMQ version
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **eol**: End of support on Amazon MQ
