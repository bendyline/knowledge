---
id: "eol-oracle-apex"
title: "Oracle APEX end-of-life and support dates"
aliases:
  - "Oracle APEX"
  - "oracle-apex"
  - "orclapex"
eol:
  product: "oracle-apex"
  category: "framework"
---

# Oracle APEX end-of-life and support dates

> Oracle Application Express (also known as APEX) is an enterprise low-code application
> development platform from Oracle Corporation. APEX is used for developing and deploying cloud,
> mobile and desktop applications. The platform is a web-based integrated development
> environment (IDE) with a range of features including wizards, drag-and-drop layout and property
> editors to simplify the process of building applications and pages.

Oracle APEX is a no-cost option for Oracle Database and has two major releases each year covered under
the Oracle Database maintenance agreement. Each release receives 1.5 years of support. Instead
of individual patch releases, Oracle provides cumulative
[Patch Set Bundles](https://www.oracle.com/tools/downloads/apex-downloads/), which require a "My
Oracle Support" account for download. The latest patches can be re-applied to the current
installation, and announcements for new patches are made on
[APEX's X account](https://twitter.com/OracleAPEX). For details on bug fixes for the current
release, visit the [Known Issues](http://apex.oracle.com/known-issues) page.

Support timeframes for versions < 19.1 are available in the [Lifetime Support Policy: Oracle
Technology Products (PDF)](https://www.oracle.com/support/lifetime-support/#resources).
The [Roadmap](https://apex.oracle.com/sod) reveals planned features and explains release plans and
naming convention.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Changelog |
| --- | --- | --- | --- |
| 26.1 | 2026-05-14 | 2027-11-30 | <https://docs.oracle.com/en/database/oracle/apex/26.1/htmrn/about-release-notes.html> |
| 24.2 | 2025-01-15 | 2027-07-31 |  |
| 24.1 | 2024-06-17 | 2026-12-31 |  |
| 23.2 | 2023-11-14 | 2026-05-31 |  |
| 23.1 | 2023-05-17 | 2024-12-31 |  |
| 22.2 | 2022-11-10 | 2024-12-31 |  |
| 22.1 | 2022-05-03 | 2024-12-31 |  |
| 21.2 | 2021-11-04 | 2024-11-30 |  |
| 21.1 | 2021-05-12 | 2024-05-31 |  |
| 20.2 | 2020-10-21 | 2024-12-31 |  |
| 20.1 | 2020-04-23 | 2024-12-31 |  |
| 19.2 | 2019-11-01 | 2024-11-30 |  |
| 19.1 | 2019-03-29 | 2024-03-31 |  |
| 18.2 | 2018-09-28 | 2023-09-01 | <https://blogs.oracle.com/apex/post/announcing-oracle-apex-182> |
| 18.1 | 2018-05-24 | 2023-05-01 | <https://docs.oracle.com/database/apex-18.1/HTMRN/toc.htm#HTMRN-GUID-540B73CB-08A7-4422-B6BF-CC785EC47694> |
| 5.1 | 2016-12-21 | 2021-12-01 | <https://blogs.oracle.com/apex/post/oracle-announces-oracle-application-express-51> |

Changelog link template: `https://apex.oracle.com/en/platform/features/whats-new-{{"__RELEASE_CYCLE__" | replace:".",""}}/`

## Product details

- **addedAt**: 2024-01-05
- **category**: framework
- **tags**: oracle
- **iconSlug**: oracle
- **permalink**: /oracle-apex
- **versionCommand**: SELECT VERSION_NO FROM APEX_RELEASE;
- **releasePolicyLink**: <https://www.oracle.com/database/technologies/appdev/apex/collateral/#assistance>
- **latestColumn**: false

### Alternate urls

- /orclapex

### Auto

- **methods**:
  - release_table: <https://www.oracle.com/database/technologies/appdev/apex/collateral/>; render_javascript: true
    - **fields**:
      - **releaseCycle**: Release
      - **eol**: Support Ends
