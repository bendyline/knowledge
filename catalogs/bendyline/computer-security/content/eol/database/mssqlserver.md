---
id: "eol-mssqlserver"
title: "Microsoft SQL Server end-of-life and support dates"
aliases:
  - "Microsoft SQL Server"
  - "mssqlserver"
  - "mssql"
  - "microsoftsqlserver"
eol:
  product: "mssqlserver"
  category: "database"
---

# Microsoft SQL Server end-of-life and support dates

> [SQLServer](https://www.microsoft.com/sql-server/): Microsoft SQL Server is a relational database management system developed by Microsoft.

[Latest updates and version history](https://learn.microsoft.com/troubleshoot/sql/releases/download-and-install-latest-updates)

## [Servicing models](https://learn.microsoft.com/en-us/troubleshoot/sql/releases/servicing-models-sql-server)

- Cumulative Update (CU) contains all functional fixes and security updates for the given baseline.
- On-demand fixes (OD) can be requested by any customer and can contain one or more fixes.
- General Distribution Release (GDR) only contains security updates for the given baseline.
- Quick Fix Engineering (QFE) are used for the majority of fixes where the effects of the problem are not widespread
  or severe enough to warrant a GDR.

The 2016 version was the last to which Service Pack (SP) appeared.
As of 2017, only CU updates will be available.

## Extended Security Updates (ESU)

For some releases, customers also have the option to purchase [Extended Security Updates (ESU)](https://learn.microsoft.com/lifecycle/faq/extended-security-updates).
It includes Critical and/or Important security updates for a maximum of three years after the product's End of Extended Support date.
Customers can also get technical support for the ESU period as long as they also have an active support plan.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Codename | Released | Active support ends | End of life | Extended Security Updates | Latest version | Latest release date | Changelog | latestGdr | latestGdrLink |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17.0 | 2025 | SQL25 | 2025-11-18 | 2031-01-06 | 2036-01-06 |  | 17.0.5075.4 CU11+GDR | 2026-12-08 | <https://support.microsoft.com/help/5133577> | 17.0.1165.4 | <https://support.microsoft.com/help/5136058> |
| 16.0 | 2022 '\_\_CODENAME\_\_' | Dallas | 2022-11-16 | 2028-01-11 | 2033-01-11 |  | 16.0.4335.5 CU28+GDR | 2026-12-08 | <https://support.microsoft.com/help/5133578> | 16.0.1230.4 | <https://support.microsoft.com/help/5136059> |
| 13.0-sp3-acp | 2016 SP3 Azure Connect Pack | SQL16 | 2022-05-19 | 2026-07-14 | 2026-07-14 | 2029-07-17 | 13.0.7095.1 Azure Connect pack+GDR | 2026-07-14 | <https://support.microsoft.com/help/5102339> | 13.0.7095.1 | <https://support.microsoft.com/help/5102339> |
| 13.0-sp3 | 2016 SP3 | SQL16 | 2021-09-15 | 2026-07-14 | 2026-07-14 | 2029-07-17 | 13.0.6500.1 GDR | 2026-07-14 | <https://support.microsoft.com/help/5102340> | 13.0.6500.1 | <https://support.microsoft.com/help/5102340> |
| 15.0 | 2019 '\_\_CODENAME\_\_' | Aris/Seattle | 2019-11-04 | 2025-02-28 | 2030-01-08 |  | 15.0.4520.7 CU32+GDR | 2026-12-08 | <https://support.microsoft.com/help/5136060> | 15.0.2220.5 | <https://support.microsoft.com/help/5136061> |
| 12.0-sp3 | 2014 '\_\_CODENAME\_\_' SP3 | Hekaton | 2018-10-30 | 2019-07-09 | 2024-07-09 | 2027-07-12 | 12.0.6449.1 CU4+GDR | 2023-10-10 | <https://support.microsoft.com/help/5029185> | 12.0.6179.1 | <https://support.microsoft.com/help/5029184> |
| 13.0-sp2 | 2016 SP2 | SQL16 | 2018-04-24 | 2022-10-11 | 2022-10-11 |  | 13.0.5893.48 CU17+GDR | 2022-06-14 | <https://support.microsoft.com/help/5014351> | 13.0.5108.50 | <https://support.microsoft.com/help/5014365> |
| 11.0-sp4 | 2012 '\_\_CODENAME\_\_' SP4 | Denali | 2017-10-05 | 2022-07-12 | 2022-07-12 | 2025-07-08 | 11.0.7512.11 GDR | 2023-02-14 | <https://support.microsoft.com/help/5021123> | 11.0.7512.11 | <https://support.microsoft.com/help/5021123> |
| 14.0 | 2017 '\_\_CODENAME\_\_' | Helsinki | 2017-09-29 | 2022-10-11 | 2027-10-12 |  | 14.0.3580.5 CU31+GDR | 2026-12-08 | <https://support.microsoft.com/help/5136062> | 14.0.2160.6 | <https://support.microsoft.com/help/5136063> |
| 13.0-sp1 | 2016 SP1 | SQL16 | 2016-11-16 | 2019-07-09 | 2019-07-09 |  | 13.0.4604.0 CU15+GDR | 2019-07-09 | <https://support.microsoft.com/help/4505221> | 13.0.4259.0 | <https://support.microsoft.com/help/4505219> |
| 12.0-sp2 | 2014 '\_\_CODENAME\_\_' SP2 | Hekaton | 2016-07-14 | 2020-01-14 | 2020-01-14 |  | 12.0.5687.1 CU18 | 2019-07-29 | <https://support.microsoft.com/help/4500180> | 12.0.5223.6 | <https://support.microsoft.com/help/4505217> |
| 13.0 | 2016 | SQL16 | 2016-06-01 | 2018-01-09 | 2018-01-09 |  | 13.0.2218.0 CU9+GDR | 2018-01-06 | <https://support.microsoft.com/help/4058559> | 13.0.1745.2 | <https://support.microsoft.com/help/4058560> |
| 11.0-sp3 | 2012 '\_\_CODENAME\_\_' SP3 | Denali | 2015-12-01 | 2018-10-09 | 2018-10-09 |  | 11.0.6614.2 CU10+QFE | 2018-01-16 | <https://support.microsoft.com/help/4057121> | 11.0.6260.1 | <https://support.microsoft.com/help/4057115> |
| 12.0-sp1 | 2014 '\_\_CODENAME\_\_' SP1 | Hekaton | 2015-04-14 | 2017-10-10 | 2017-10-10 |  | 12.0.4522.0 CU13 | 2017-08-08 | <https://support.microsoft.com/help/4019099> | 12.0.4237.0 | <https://support.microsoft.com/help/4019091> |
| 10.50-sp3 | 2008 R2 '\_\_CODENAME\_\_' SP3 | Kilimanjaro | 2014-07-07 | 2014-07-08 | 2019-07-09 | 2022-07-12 | 10.50.6785.2 GDR | 2023-02-14 | <https://support.microsoft.com/help/5021112> | 10.50.6785.2 | <https://support.microsoft.com/help/5021112> |
| 10.0-sp4 | 2008 '\_\_CODENAME\_\_' SP4 | Katmai | 2014-07-07 | 2014-07-08 | 2019-07-09 | 2022-07-12 | 10.0.6814.4 CU17+GDR | 2023-02-14 | <https://support.microsoft.com/help/5020863> | 10.0.6814.4 | <https://support.microsoft.com/help/5020863> |
| 11.0-sp2 | 2012 '\_\_CODENAME\_\_' SP2 | Denali | 2014-06-10 | 2017-01-10 | 2017-01-10 |  | 11.0.5678.0 CU16 | 2016-11-17 | <https://support.microsoft.com/help/3205054> | 11.0.5388.0 | <https://support.microsoft.com/help/3194719> |
| 12.0 | 2014 '\_\_CODENAME\_\_' | Hekaton | 2014-06-05 | 2016-07-12 | 2016-07-12 |  | 12.0.2569.0 CU14 | 2016-06-20 | <https://support.microsoft.com/help/3158271> | 12.0.2269.0 | <https://support.microsoft.com/help/3045324> |
| 11.0-sp1 | 2012 '\_\_CODENAME\_\_' SP1 | Denali | 2012-11-07 | 2015-07-14 | 2015-07-14 |  | 11.0.3513.0 CU13+QFE | 2015-07-14 | <https://support.microsoft.com/help/3045317> | 11.0.3156.0 | <https://support.microsoft.com/help/3045318> |
| 10.50-sp2 | 2008 R2 '\_\_CODENAME\_\_' SP2 | Kilimanjaro | 2012-07-26 | 2015-10-13 | 2015-10-13 |  | 10.50.4339.0 CU13+QFE | 2015-07-14 | <https://support.microsoft.com/help/3045312> | 10.50.4042.0 | <https://support.microsoft.com/help/3045313> |
| 11.0 | 2012 '\_\_CODENAME\_\_' | Denali | 2012-05-20 | 2014-01-14 | 2014-01-14 |  | 11.0.2424.0 CU11 | 2012-12-16 | <https://support.microsoft.com/help/2908007> |  |  |
| 10.00-sp3 | 2008 '\_\_CODENAME\_\_' SP3 | Katmai | 2011-10-06 | 2015-10-13 | 2015-10-13 |  | 10.00.5861 CU16+QFE | 2015-07-14 | <https://support.microsoft.com/help/3045303> | 10.0.5500.0 | <https://support.microsoft.com/help/3045305> |
| 10.50-sp1 | 2008 R2 '\_\_CODENAME\_\_' SP1 | Kilimanjaro | 2011-07-12 | 2013-10-08 | 2013-10-08 |  | 10.50.2881.0 CU14 | 2013-08-08 | <https://support.microsoft.com/help/2868244> |  |  |
| 9.0-sp4 | 2005 '\_\_CODENAME\_\_' SP4 | Yukon | 2010-12-13 | 2011-04-12 | 2016-04-12 |  | 9.0.5324.0 QFE | 2012-10-09 | <https://support.microsoft.com/help/2716427> |  |  |
| 10.00-sp2 | 2008 '\_\_CODENAME\_\_' SP2 | Katmai | 2010-09-24 | 2012-10-09 | 2012-10-09 |  | 10.00.4371 CU10+QFE | 2012-10-09 | <https://support.microsoft.com/help/2716433> |  |  |
| 10.50-r2 | 2008 '\_\_CODENAME\_\_' R2 | Kilimanjaro | 2010-07-20 | 2012-07-10 | 2012-07-10 |  | 10.50.1815.0 CU13 | 2012-04-16 | <https://support.microsoft.com/help/2679366> |  |  |
| 10.00-sp1 | 2008 '\_\_CODENAME\_\_' SP1 | Katmai | 2009-03-31 | 2011-10-11 | 2011-10-11 |  | 10.00.2850 CU16 | 2011-09-19 | <https://support.microsoft.com/help/2582282> |  |  |
| 9.00-sp3 | 2005 '\_\_CODENAME\_\_' SP3 | Yukon | 2008-12-15 | 2012-01-10 | 2012-01-10 |  | 9.00.4309 CU11 | 2010-08-16 | <https://support.microsoft.com/help/2258854> |  |  |
| 10.00 | 2008 '\_\_CODENAME\_\_' | Katmai | 2008-11-06 | 2010-04-13 | 2010-04-13 |  | 10.00.1835 CU10 | 2010-03-15 | <https://support.microsoft.com/help/979064> |  |  |
| 9.00-sp2 | 2005 '\_\_CODENAME\_\_' SP2 | Yukon | 2007-02-19 | 2010-01-12 | 2010-01-12 |  | 9.00.3325 CU13 | 2009-04-20 | <https://support.microsoft.com/help/967908> |  |  |
| 9.0-sp1 | 2005 '\_\_CODENAME\_\_' SP1 | Yukon | 2006-04-18 | 2008-04-08 | 2008-04-08 |  | 9.0.2233 | 2007-05-16 | <https://www.betaarchive.com/wiki/index.php?title=Microsoft_KB_Archive/937545> |  |  |
| 9.0 | 2005 '\_\_CODENAME\_\_' | Yukon | 2006-01-14 | 2007-07-10 | 2007-07-10 |  | 9.0.1399 | 2006-01-14 | <https://learn.microsoft.com/lifecycle/products/microsoft-sql-server-2005> |  |  |
| 8.0-sp4 | 2000 '\_\_CODENAME\_\_' SP4 | Shiloh | 2005-05-06 | 2008-04-08 | 2013-04-09 |  | 8.0.2305 QFE | 2012-08-14 | <https://support.microsoft.com/help/983811> |  |  |
| 7.0-sp4 | 7.0 '\_\_CODENAME\_\_' SP4 | Sphinx | 2002-04-26 | 2005-12-31 | 2011-01-11 |  | 7.0.1152 | 2012-05-09 | <https://support.microsoft.com/help/941203> |  |  |
| 6.50-sp5a | 6.5 '\_\_CODENAME\_\_' SP5a | Hydra | 1998-12-24 | 2002-01-01 | 2002-01-01 |  | 6.50.480 | 2005-10-07 | <https://www.betaarchive.com/wiki/index.php?title=Microsoft_KB_Archive/238621> |  |  |
| 6.0-sp3 | 6.0 '\_\_CODENAME\_\_' SP3 | SQL95 | 1995-06-13 | 1999-03-31 | 1999-03-31 |  | 6.0.151 | 2000-12-22 | <https://www.betaarchive.com/wiki/index.php?title=Microsoft_KB_Archive/152616> |  |  |

## Product details

- **addedAt**: 2019-12-17
- **category**: database
- **tags**: microsoft
- **iconSlug**: microsoftsqlserver
- **permalink**: /mssqlserver
- **versionCommand**: select @@version
- **releasePolicyLink**: <https://learn.microsoft.com/lifecycle/products/?terms=SQL%20Server>
- **eoasColumn**: true
- **eoesColumn**: Extended Security Updates

### Alternate urls

- /mssql
- /microsoftsqlserver

### Custom fields

- **name**: latestGdr; **display**: api-only; **label**: Latest General Distribution Release
- **name**: latestGdrLink; **display**: api-only; **label**: Latest General Distribution Release link

### Identifiers

- **cpe**: `cpe:/a:microsoft:sql_server`
- **cpe**: `cpe:2.3:a:microsoft:sql_server`
