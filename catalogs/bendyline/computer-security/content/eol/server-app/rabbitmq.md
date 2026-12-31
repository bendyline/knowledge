---
id: "eol-rabbitmq"
title: "RabbitMQ end-of-life and support dates"
aliases:
  - "RabbitMQ"
  - "rabbitmq"
eol:
  product: "rabbitmq"
  category: "server-app"
---

# RabbitMQ end-of-life and support dates

> [RabbitMQ](https://www.rabbitmq.com/) is an open source message broker written in Erlang that
> supports multiple messaging protocols.

- **Community Support**: includes regular patch releases. Was earlier called "General Support", but
  renamed to avoid confusion with [VMware terminology](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/release-announcements/CA-Support-Policies/6933)
  related to support lifecycle policy.
- **[Extended Commercial Support](https://www.vmware.com/products/app-platform/tanzu-data-intelligence/rabbitmq)**: is available from VMWare. It includes
  security patches, and fixes for high-severity issues reported by users with a commercial license.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Community Support | Extended Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 4.4 | 2026-10-20 | 2027-07-31 | 2028-10-31 | 4.4.2 | 2026-12-07 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.4.2> |
| 4.3 | 2026-04-23 | 2027-01-31 | 2028-04-30 | 4.3.9 | 2026-12-07 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.3.9> |
| 4.2 | 2025-10-27 | 2026-07-31 | 2030-06-30 | 4.2.9 | 2026-07-19 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.2.9> |
| 4.1 | 2025-04-15 | 2026-01-30 | 2027-04-30 | 4.1.8 | 2026-01-21 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.1.8> |
| 4.0 | 2024-09-18 | 2025-04-30 | 2026-09-29 | 4.0.9 | 2025-04-14 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.0.9> |
| 3.13 | 2024-02-22 | 2024-09-30 | 2029-12-31 | 3.13.7 | 2024-08-26 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.13.7> |
| 3.12 | 2023-06-01 | 2024-02-29 | 2025-06-30 | 3.12.14 | 2024-05-05 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.12.14> |
| 3.11 | 2022-09-26 | 2023-06-01 | 2024-06-29 | 3.11.28 | 2023-12-21 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.11.28> |
| 3.10 | 2022-05-03 | 2022-09-28 | 2023-12-31 | 3.10.25 | 2023-07-18 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.10.25> |
| 3.9 | 2021-07-23 | 2023-01-31 | 2023-07-31 | 3.9.29 | 2023-03-09 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.9.29> |
| 3.8 | 2019-10-01 | 2022-07-31 | 2022-07-31 | 3.8.35 | 2022-07-09 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.8.35> |
| 3.7 | 2017-11-28 | 2020-09-30 | 2020-09-30 | 3.7.28 | 2020-08-17 | <https://github.com/rabbitmq/rabbitmq-server/releases/tag/v3.7.28> |
| 3.6 | 2015-12-22 | 2018-05-31 | 2018-05-31 | 3.6.16 | 2018-06-13 |  |
| 3.5 | 2015-03-11 | 2016-10-31 | 2016-10-31 | 3.5.8 | 2016-11-03 |  |
| 3.4 | 2014-10-21 | 2015-10-31 | 2015-10-31 | 3.4.4 | 2015-02-11 |  |
| 3.3 | 2014-04-02 | 2015-03-31 | 2015-03-31 | 3.3.5 | 2014-08-11 |  |
| 3.2 | 2013-10-23 | 2014-10-31 | 2014-10-31 | 3.2.4 | 2014-03-04 |  |
| 3.1 | 2013-05-01 | 2014-04-30 | 2014-04-30 | 3.1.5 | 2013-08-15 |  |
| 3.0 | 2012-11-19 | 2013-11-30 | 2013-11-30 | 3.0.4 | 2013-03-06 |  |

Changelog link templates (evaluated by endoflife.date):

- 3.6: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.5: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.4: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.3: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.2: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.1: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`
- 3.0: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/rabbitmq_v{{'__LATEST__'|replace:'.','_'}}`

Changelog link template: `https://github.com/rabbitmq/rabbitmq-server/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2021-04-21
- **category**: server-app
- **tags**: erlang-runtime
- **iconSlug**: rabbitmq
- **permalink**: /rabbitmq
- **versionCommand**: rabbitmqctl --version
- **releasePolicyLink**: <https://www.rabbitmq.com/release-information>
- **eolColumn**: Community Support
- **eoesColumn**: Extended Commercial Support

### Identifiers

- **purl**: `pkg:github/rabbitmq/rabbitmq-server`
- **repology**: rabbitmq-server
- **cpe**: `cpe:/a:pivotal_software:rabbitmq`
- **cpe**: `cpe:2.3:a:pivotal_software:rabbitmq`
- **cpe**: `cpe:/a:vmware:rabbitmq`
- **cpe**: `cpe:2.3:a:vmware:rabbitmq`

### Auto

- **methods**:
  - **git**: <https://github.com/rabbitmq/rabbitmq-server.git>
    - **regex**:
      - `^v(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
      - `^rabbitmq_v(?P<major>[1-9]\d*)_(?P<minor>\d+)_(?P<patch>\d+)$`
