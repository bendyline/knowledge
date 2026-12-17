---
id: "eol-fortios"
title: "FortiOS end-of-life and support dates"
aliases:
  - "FortiOS"
  - "fortios"
eol:
  product: "fortios"
  category: "os"
---

# FortiOS end-of-life and support dates

> [FortiOS][fortios] is Fortinet's operating system used in their hardware, such as the FortiGate firewall and switches.
> It is based on Linux.

Fortinet offers the following major lifecycle milestones:

1. **End of Order** (`EOO`): is last date on which a product may be ordered.
2. **Last Service Extension Date** (`LSED`): The last date at which a service extension is accepted for an existing contract,
   for a hardware or software product.
   This is 12 months before the EOS date for most products, and 90 days after the End-of-life notification for stand-alone services.
3. **End of Engineering Support for Software** (`EOES`): The date beyond which Fortinet no longer commits to provide engineering support for software.
   After this date the software enters a **must-fix** support phase,
   during which maintenance builds will only be produced for industry-wide critical issues and PSIRT vulnerabilities.
   The EOES date is generally 36 months after the GA date.
4. **End of Support Date** (`EOS`): Fortinet will not sell, manufacture or improve the product after this date
   and is under no obligation to provide support services.
   In general the EOS takes place as follows:
   - Hardware — 60 months after the EOO Date
   - Software — 54 months after the GA date
   - Stand-alone Services — on the service contract termination date

This page tracks the End of Engineering Support and End of Support dates for FortiOS.
The support website for Fortinet requires a free FortiCloud account, which can be created [here][signup].

- [End-of-life notices](https://support.fortinet.com/Information/ProductLifeCycle.aspx)
- [Lifecycle Policy](https://support.fortinet.com/Download/Fortinet_Life_Cycle_Policy.pdf)

[fortios]: https://www.fortinet.com/products/fortigate/fortios
[signup]: https://support.fortinet.com/cred/#/sign-up

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of Engineering Support | End of Support | Changelog |
| --- | --- | --- | --- | --- |
| 8.0 | 2026-04-21 | 2029-04-21 | 2030-10-21 | <https://docs.fortinet.com/product/fortigate/8.0> |
| 7.6 | 2024-07-25 | 2028-07-25 | 2030-01-25 | <https://docs.fortinet.com/product/fortigate/7.6> |
| 7.4 | 2023-05-11 | 2027-05-11 | 2028-11-11 | <https://docs.fortinet.com/product/fortigate/7.4> |
| 7.2 | 2022-03-31 | 2025-03-31 | 2026-09-30 | <https://docs.fortinet.com/product/fortigate/7.2> |
| 7.0 | 2021-03-30 | 2024-03-30 | 2025-09-30 | <https://docs.fortinet.com/product/fortigate/7.0> |
| 6.4 | 2020-03-31 | 2023-03-31 | 2024-09-30 | <https://docs.fortinet.com/product/fortigate/6.4> |
| 6.2 | 2019-03-28 | 2022-03-28 | 2023-09-28 | <https://docs.fortinet.com/product/fortigate/6.2> |
| 6.0 | 2018-03-29 | 2021-03-29 | 2022-09-29 | <https://docs.fortinet.com/product/fortigate/6.0> |

Changelog link template: `https://docs.fortinet.com/product/fortigate/__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2022-08-26
- **category**: os
- **tags**: fortinet
- **iconSlug**: fortinet
- **permalink**: /fortios
- **versionCommand**: get system status
- **latestColumn**: false
- **eolColumn**: End of Support
- **eoasColumn**: End of Engineering Support

### Identifiers

- **cpe**: `cpe:2.3:o:fortinet:fortios`
