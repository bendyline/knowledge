---
id: "eol-msexchange"
title: "Microsoft Exchange end-of-life and support dates"
aliases:
  - "Microsoft Exchange"
  - "msexchange"
eol:
  product: "msexchange"
  category: "server-app"
---

# Microsoft Exchange end-of-life and support dates

> [Microsoft Exchange Server](https://en.wikipedia.org/wiki/Microsoft_Exchange_Server) is a mail
> server and calendaring server developed by Microsoft.

[Exchange Server build numbers and release dates](https://learn.microsoft.com/exchange/new-features/build-numbers-and-release-dates)

CU: Cumulative Update
SU: Security Update
HU: Hotfix Update
UR: Update Rollup

The 2013 version was the last to which Service Pack (SP) appeared. As of 2016 onwards, only CU and
SU updates will be available.

## Extended Security Updates (ESU)

For some releases, customers also have the option to purchase [Extended Security Updates (ESU)](https://techcommunity.microsoft.com/blog/exchange/announcing-exchange-2016--2019-extended-security-update-program/4433495).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support ends | End of life | Extended Security Updates | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| subscription | Subscription Edition CU1 SU2 | 2025-07-01 | No | No |  | 15.02.2956.6 | 2026-12-10 | <https://support.microsoft.com/help/5133456> |
| 2019 | 2019 CU15 SU5 | 2018-10-22 | 2024-01-09 | 2025-10-14 | 2026-11-01 | 15.2.1544.36 | 2025-10-14 | <https://support.microsoft.com/help/5066367> |
| 2016 | 2016 CU23 SU19 | 2015-10-01 | 2020-10-13 | 2025-10-14 | 2026-11-01 | 15.1.2507.61 | 2025-10-14 | <https://support.microsoft.com/help/5066369> |
| 2013 | 2013 CU23 SU21 | 2013-01-09 | 2018-04-10 | 2023-04-11 |  | 15.0.1497.48 | 2023-03-14 | <https://support.microsoft.com/help/5024296> |
| 2010 | 2010 SP3 UR32 | 2009-11-09 | 2015-01-13 | 2020-10-13 |  | 14.3.513.0 | 2021-03-02 |  |
| 2007 | 2007 SP3 UR23 | 2007-03-08 | 2012-04-10 | 2017-04-11 |  | 8.3.517.0 | 2017-03-21 |  |
| 2003 | 2003 SP2 | 2003-09-28 | 2009-04-14 | 2014-04-08 |  | 6.5.7654.4 | 2008-08-01 |  |
| 2000 | 2000 SP3 | 2000-11-29 | 2005-12-31 | 2011-01-11 |  | 6.0.6620.7 | 2008-08-01 |  |
| 5.5 | 5.5 SP4 | 1998-02-03 | 2003-12-31 | 2006-01-10 |  | 5.5.2653 | 2000-11-01 |  |
| 5.0 | 5.0 SP2 | 1997-05-23 | 2003-12-31 | 2006-01-10 |  | 5.0.1460 | 1998-02-19 |  |
| 4.0 | 4.0 SP5 | 1996-06-11 | Yes | Yes |  | 4.0.996 | 1998-05-05 |  |

## Product details

- **addedAt**: 2021-12-03
- **category**: server-app
- **tags**: microsoft
- **permalink**: /msexchange
- **versionCommand**: Get-ExchangeServer \| Format-List Name,Edition,AdminDisplayVersion
- **releasePolicyLink**: <https://learn.microsoft.com/lifecycle/products/?terms=Exchange%20Server>
- **eoasColumn**: true
- **eoesColumn**: Extended Security Updates

### Identifiers

- **cpe**: `cpe:/a:microsoft:exchange_server`
- **cpe**: `cpe:2.3:a:microsoft:exchange_server`

### Auto

- **methods**:
  - spreadsheet_releases: <https://download.microsoft.com/download/a0c60d25-38e1-4d44-91e3-76c6d4c71275/product-lifecycle-data-new.xlsx>
    - **fields**:
      - **releaseCycle**:
        - **selector**: Product Listing Name
        - **regex**: ^Exchange Server (?P\<value\>20\\d\{2\})\$
        - **template**: `{{value}}`
      - **releaseDate**: Start Date
      - **eoas**: Mainstream End Date
      - **eol**: Extended End Date
