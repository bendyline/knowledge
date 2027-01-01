---
id: "eol-ibm-db2"
title: "IBM Db2 end-of-life and support dates"
aliases:
  - "IBM Db2"
  - "ibm-db2"
eol:
  product: "ibm-db2"
  category: "database"
---

# IBM Db2 end-of-life and support dates

> [IBM Db2](https://www.ibm.com/products/db2) is a commercial database management system developed by IBM.
> It is designed to store, analyze, and retrieve data efficiently and is widely used in enterprise environments.
> It initially supported the relational model, but was extended to support object–relational features and non-relational structures like JSON and XML.

Db2 does not follow a fixed schedule or support policy.
Minor releases are supported with bug and security fixes.
[Extended Support](https://www.ibm.com/support/pages/node/7008589) is also available for an additional fee.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Extended support ends | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- |
| 12.1 | 2024-11-14 | No | No | <https://www.ibm.com/docs/en/db2/12.1.0> | 1095 |
| 11.5 | 2019-06-25 | 2027-04-30 | 2031-04-30 | <https://www.ibm.com/docs/en/db2/11.5.x> |  |
| 11.1 | 2016-06-15 | 2022-04-30 | 2026-04-30 | <https://www.ibm.com/docs/en/db2/11.1.0> |  |
| 10.5 | 2013-07-26 | 2020-04-30 | 2025-04-30 | <https://www.ibm.com/docs/en/db2/10.5.0> |  |
| 10.1 | 2012-06-11 | 2017-09-30 | 2025-04-30 | <https://www.ibm.com/docs/en/db2/10.1.0> |  |
| 9.7 | 2009-08-28 | 2017-09-30 | 2025-04-30 | <https://www.ibm.com/docs/en/db2/9.7.0> |  |
| 9.5 | 2007-12-14 | 2015-04-30 | 2018-04-30 | <https://www.ibm.com/support/pages/db2-version-95-linux-unix-and-windows-english-manuals> |  |
| 9.1 | 2006-09-22 | 2012-04-30 | 2015-04-30 | <https://www.ibm.com/support/pages/db2-version-91-linux-unix-and-windows-manuals> |  |

Changelog link template: `https://www.ibm.com/docs/en/db2/__RELEASE_CYCLE__.0`

## Product details

- **addedAt**: 2025-08-15
- **category**: database
- **tags**: ibm
- **iconSlug**: ibm
- **permalink**: /ibm-db2
- **versionCommand**: db2level
- **releasePolicyLink**: <https://www.ibm.com/support/pages/db2-distributed-end-support-eos-dates>
- **latestColumn**: false
- **eol**: Base Support
- **eoes**: Extended Support

### Identifiers

- **cpe**: `cpe:/a:ibm:db2`
- **cpe**: `cpe:2.3:a:ibm:db2`

### Auto

- **methods**:
  - **ibm-product-lifecycle**: <https://www.ibm.com/support/pages/space/product-lifecycle/ibm_product_lifecycle_list.csv>; product_selector: DB2 Enterprise Server Edition; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+).*$`
