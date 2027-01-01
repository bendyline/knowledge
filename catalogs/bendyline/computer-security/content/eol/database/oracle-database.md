---
id: "eol-oracle-database"
title: "Oracle Database end-of-life and support dates"
aliases:
  - "Oracle Database"
  - "oracle-database"
eol:
  product: "oracle-database"
  category: "database"
---

# Oracle Database end-of-life and support dates

> Oracle Database is a commercial relational database management system (RDBMS) developed by Oracle
> Corporation. It uses the Structured Query Language (SQL) for data manipulation and management, and
> it provides features such as robust security, transactional consistency, and high availability.

{: .note}

> Because of the importance of the breakthrough AI technology in the 23 release, it was renamed from `23c` to `23ai`.
> Moreover the [`23ai` release was later replaced by `26ai`](https://mikedietrichde.com/2025/10/14/oracle-ai-database-26ai-replaces-oracle-database-23ai/),
> but `26ai` kept `23` for the first number of the release.

Oracle Database is distributed in various flavors (multiple cloud and on-premises offers) and has
[various support stages](https://www.oracle.com/support/lifetime-support/#software "Lifetime Support for Oracle software")
(such as Premier, Extended, Sustaining, or Custom Market Driven). Depending on these, release dates
may vary. This page documents Premier and Extended support dates for Oracle Database On-Premises
Server Releases for Linux x86-64.

According to the [Release Schedule of Current Database Releases](https://support.oracle.com/knowledgefs?docId=742060)
there are two types of Oracle Database releases:

- Long-Term Releases (LTR), which are supported for 5 years with Premier Support, followed by 3 years
  with Extended Support. Note that Oracle Corporation may offer, for some LTR, one year of free
  Extended Support.
- Innovation Releases, which are supported for at least 2 years with Premier Support and have no
  Extended Support.

The version and patch policy is also complex and changing, but some guidance can be found on:

- [Oracle Database - Wikipedia](https://wikipedia.org/wiki/Oracle_Database#Patch_updates_and_security_alerts),
- [Introducing Monthly Recommended Patches (MRPs) and FAQ (Doc ID 2898740.1) — support.oracle.com](https://web.archive.org/web/20230326170525/https://support.oracle.com/knowledge/Oracle%20Cloud/2898740_1.html),
- [Oracle Database (RDBMS) Releases Support Status Summary (Doc ID 161818.1)](https://support.oracle.com/knowledgefs?docId=161818)
  (requires an Oracle account with appropriate permissions).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | Premier Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23 | 26ai | 2023-09-19 | Yes | 2031-12-31 | No | 23.26.4 | 2026-10-20 | <https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/ru23_26_4.html> |
| 21 | 21c | 2021-08-13 |  | 2027-07-31 |  | 21.24 | 2026-10-20 | <https://docs.oracle.com/en/database/oracle/oracle-database/21/newft/new-features-21c-release-updates.html> |
| 19 | 19c | 2019-04-25 | Yes | 2029-12-31 | 2032-12-31 | 19.33 | 2026-10-20 | <https://docs.oracle.com/en/database/oracle/oracle-database/19/newft/ru-19-33.html> |
| 18 | 18c | 2018-07-23 |  | 2021-06-30 |  | 18.14 | 2021-04-20 | <https://docs.oracle.com/en/database/oracle/oracle-database/18/whats-new.html> |
| 12.2 | 12c Release 2 | 2017-03-01 |  | 2022-03-31 |  | 12.2.0.1 | 2017-03-01 | <https://docs.oracle.com/en/database/oracle/oracle-database/12.2/whats-new.html> |
| 12.1 | 12c Release 1 | 2013-06-25 | Yes | 2018-07-31 | 2022-07-31 | 12.1.0.2 | 2014-07-22 | <https://docs.oracle.com/database/121/index.htm> |
| 11.2 | 11g Release 2 | 2009-09-01 | Yes | 2015-01-31 | 2020-12-31 | 11.2.0.4 | 2013-08-27 | <https://docs.oracle.com/cd/E11882_01/index.htm> |
| 11.1 | 11g Release 1 | 2007-08-09 | Yes | 2012-08-31 | 2015-08-31 | 11.1.0.7 | 2008-09-18 | <https://docs.oracle.com/cd/B28359_01/index.htm> |
| 10.2 | 10g Release 2 | 2005-07-11 | Yes | 2010-07-31 | 2015-07-31 | 10.2.0.5 | 2010-04-29 | <https://docs.oracle.com/cd/B19306_01/nav/portal_1.htm> |
| 10.1 | 10g Release 1 | 2003-09-08 | Yes | 2009-01-31 | 2012-01-01 | 10.1.0.5 | 2006-02-24 | <https://www.oracle.com/database/technologies/database10g-doc.html> |
| 9.2 | 9i Release 2 | 2002-05-01 | Yes | 2007-07-31 | 2010-07-31 | 9.2.0.8 | 2006-08-22 | <https://web.archive.org/web/20230921152724/https://www.oracle.com/database/technologies/oracle9i.html> |
| 9.0 | 9i Release 1 | 2001-06-01 |  | 2003-12-31 |  | 9.0.1.4 | 2002-11-01 |  |

## Product details

- **addedAt**: 2023-03-11
- **category**: database
- **tags**: oracle
- **iconSlug**: oracle
- **permalink**: /oracle-database
- **versionCommand**: SELECT BANNER_FULL FROM V\$VERSION;
- **releasePolicyLink**: <https://support.oracle.com/knowledgefs?docId=742060>
- **LTSLabel**: \<abbr title="Long Term Release"\>LTR\</abbr\>
- **eolColumn**: Premier Support
- **eoesColumn**: Extended Support

### Auto

- **disabled**: true
- **methods**:
  - release_table: <https://support.oracle.com/knowledgefs?docId=742060>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+)[a-z].*`
      - **eol**:
        - **column**: Patching End Date
        - **regex**: ^(?P\<value\>\\w+( \\d+,)? \\d+).\*
