---
id: "eol-ibm-mq"
title: "IBM MQ end-of-life and support dates"
aliases:
  - "IBM MQ"
  - "ibm-mq"
eol:
  product: "ibm-mq"
  category: "server-app"
---

# IBM MQ end-of-life and support dates

> [IBM MQ](https://www.ibm.com/products/mq) is a commercial messaging middleware that allows the exchange of information
> between applications, systems, services and files by sending and receiving message data via messaging queues.

{: .note }

> Starting with IBM MQ 9.0, IBM MQ follows a continuous delivery model with regular update packages.
> Each update incrementally delivers new capability and defect fixes.
> Long Term Support (LTS) packages just receive security and defect fixes through fix packs and individual fixes with no incremental functional enhancements.
> This page is focused on Long Term Support (LTS) packages.

There is a new LTS releases approximately every two years.
Each LTS release is supported for 5 years with bug and security fixes.

[Extended Support](https://www.ibm.com/support/pages/node/7008589) for up to 4 years is available for an additional fee.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Support | Extended Support | Changelog |
| --- | --- | --- | --- | --- | --- |
| 10.0 | IBM MQ 10.0 LTS | 2026-06-16 | No | No | <https://www.ibm.com/docs/en/ibm-mq/10.0.x> |
| 9.4 | IBM MQ 9.4 LTS | 2024-06-18 | No | No | <https://www.ibm.com/docs/en/ibm-mq/9.4.x> |
| 9.3 | IBM MQ 9.3 LTS | 2022-06-23 | 2027-09-30 | 2031-09-30 | <https://www.ibm.com/docs/en/ibm-mq/9.3.x> |
| 9.2 | IBM MQ 9.2 LTS | 2020-07-23 | 2025-09-30 | 2029-09-30 | <https://www.ibm.com/docs/en/ibm-mq/9.2.x> |
| 9.1 | IBM MQ 9.1 LTS | 2018-07-23 | 2023-09-30 | 2027-09-30 | <https://www.ibm.com/docs/en/ibm-mq/9.1.x> |
| 9.0 | IBM MQ 9.0 LTS | 2016-06-02 | 2021-09-30 | 2025-09-30 | <https://www.ibm.com/docs/en/ibm-mq/9.0.x> |
| 8.0 | IBM MQ 8.0 | 2014-06-13 | 2020-04-30 | 2023-04-30 | <https://www.ibm.com/docs/en/ibm-mq/8.0.0> |
| 7.5 | WebSphere MQ 7.5 | 2012-06-15 | 2018-04-30 |  | <https://www.ibm.com/docs/en/ibm-mq/7.5.0> |
| 7.1 | WebSphere MQ 7.1 | 2011-11-01 | 2017-04-30 |  | <https://public.dhe.ibm.com/software/integration/wmq/docs/V7.1/> |
| 7.0 | WebSphere MQ 7.0 | 2008-05-01 | 2015-09-30 |  | <https://public.dhe.ibm.com/software/integration/wmq/docs/V7.0/> |
| 6.0 | WebSphere MQ 6.X | 2005-05-01 | 2012-09-30 |  | <https://public.dhe.ibm.com/software/integration/wmq/docs/V6.0/> |
| 5.3 | WebSphere MQ 5.3 | 2002-06-01 | 2007-09-28 |  | <https://public.dhe.ibm.com/software/integration/wmq/docs/V5.3/> |
| 5.2 | MQ Series 5.2 | 2000-12-01 | 2003-12-31 |  | <https://public.dhe.ibm.com/software/integration/wmq/docs/V5.2/> |

Changelog link template: `https://www.ibm.com/docs/en/ibm-mq/__RELEASE_CYCLE__.x`

## Product details

- **addedAt**: 2025-08-15
- **category**: server-app
- **tags**: ibm
- **iconSlug**: ibm
- **permalink**: /ibm-mq
- **versionCommand**: dspmqver
- **releasePolicyLink**: <https://www.ibm.com/support/pages/ibm-mq-faq-long-term-support-and-continuous-delivery-releases>
- **latestColumn**: false
- **eolColumn**: Support
- **eoesColumn**: Extended Support
- **staleReleaseThresholdDays**: 1500

### Identifiers

- **cpe**: `cpe:/a:ibm:mq`
- **cpe**: `cpe:2.3:a:ibm:mq`

### Auto

- **methods**:
  - **ibm-product-lifecycle**: <https://www.ibm.com/support/pages/space/product-lifecycle/ibm_product_lifecycle_list.csv>; product_selector: IBM MQ; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+).*$`
