---
id: "eol-sles"
title: "SUSE Linux Enterprise Server end-of-life and support dates"
aliases:
  - "SUSE Linux Enterprise Server"
  - "sles"
  - "suseenterpriseserver"
  - "suseserver"
  - "suselinuxenterpriseserver"
eol:
  product: "sles"
  category: "os"
---

# SUSE Linux Enterprise Server end-of-life and support dates

> [Suse Linux Enterprise Server](https://www.suse.com/products/server/) is a modular linux
> distribution for both multimodal and traditional IT.

SLES has a thirteen-year product lifecycle for major versions. The current support model consists
of 10 years of general support, followed by up to 3 years of paid Long-Term Service Pack Support
(LTSS). Major versions are released at an interval of 3–4 years, while minor versions (called
"Service Packs") are released about every 12 months. SLES receives more intense testing than the
upstream openSUSE community product.

SLES 13 and SLES 14 version numbers were skipped. Advisories are published at <https://www.suse.com/support/update/>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | General Support | Long Term Service Pack Support | Changelog |
| --- | --- | --- | --- | --- |
| 16.1 | 2026-11-10 | 2028-11-30 | 2031-11-30 |  |
| 16.0 | 2025-11-04 | 2027-11-30 | 2030-11-30 |  |
| 15.7 | 2025-06-17 | 2031-07-31 | 2034-07-31 |  |
| 15.6 | 2024-06-26 | 2025-12-31 | 2028-12-31 |  |
| 15.5 | 2023-06-20 | 2024-12-31 | 2027-12-31 |  |
| 15.4 | 2022-06-21 | 2023-12-31 | 2026-12-31 |  |
| 15.3 | 2021-06-22 | 2022-12-31 | 2025-12-31 |  |
| 15.2 | 2020-07-21 | 2021-12-31 | 2024-12-31 |  |
| 12.5 | 2019-12-09 | 2024-10-31 | 2027-10-31 |  |
| 15.1 | 2019-06-24 | 2021-01-31 | 2024-01-31 |  |
| 12.4 | 2018-12-12 | 2020-06-30 | 2023-06-30 |  |
| 15.0 | 2018-07-16 | 2019-12-31 | 2022-12-31 |  |
| 12.3 | 2017-09-07 | 2019-06-30 | 2022-06-30 |  |
| 12.2 | 2016-11-08 | 2018-03-31 | 2021-03-31 |  |
| 12.1 | 2015-12-15 | 2017-05-31 | 2020-05-31 |  |
| 11.4 | 2015-07-15 | 2019-03-31 | 2022-03-31 |  |
| 12.0 | 2014-10-27 | 2016-06-30 | 2019-07-01 |  |
| 11.3 | 2013-07-01 | 2016-01-31 | 2019-01-30 |  |
| 11.2 | 2012-02-29 | 2014-01-31 | 2017-01-30 |  |
| 10.4 | 2011-04-12 | 2013-07-31 | 2016-07-30 |  |
| 11.1 | 2010-06-02 | 2012-08-31 | 2015-08-30 |  |
| 10.3 | 2009-10-12 | 2011-10-11 | 2014-10-31 |  |
| 11.0 | 2009-03-24 | 2010-12-31 | 2010-12-31 |  |
| 10.2 | 2008-05-19 | 2010-04-11 | 2013-04-10 |  |
| 10.1 | 2007-06-18 | 2008-11-30 | 2010-12-31 |  |
| 10.0 | 2006-07-17 | 2007-12-31 | 2007-12-31 | None |

Changelog link template: `https://{% assign MajorReleaseCycle = "__RELEASE_CYCLE__" | split:"." |first| plus:0 %}{% if MajorReleaseCycle < 16 %}www.suse.com/releasenotes/x86_64/SUSE-SLES/{{"__RELEASE_CYCLE__"|replace:".","-SP"|replace:"-SP0",""}}/{%else%}documentation.suse.com/releasenotes/sles/__RELEASE_CYCLE__/{%endif%}`

## Product details

- **addedAt**: 2021-07-18
- **category**: os
- **tags**: linux-distribution suse
- **iconSlug**: suse
- **permalink**: /sles
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://www.suse.com/lifecycle>
- **latestColumn**: false
- **eolColumn**: General Support
- **eoesColumn**: Long Term Service Pack Support

### Alternate urls

- /suseenterpriseserver
- /suseserver
- /suselinuxenterpriseserver

### Identifiers

- **cpe**: `cpe:/o:suse:sles`
- **cpe**: `cpe:2.3:o:suse:sles`

### Auto

- **methods**:
  - release_table: <https://www.suse.com/lifecycle/#1>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Service Pack Release
        - **regex**: SUSE Linux Enterprise Server (?P\<major\>\\d+)(\\s+SP(?P\<minor\>\\d+))?
        - **template**: \{\{major\}\}.\{% if minor %\}\{\{minor\}\}\{% else %\}0\{% endif %\}
      - **releaseDate**: FCS Date
      - **eol**: General Ends
      - **eoes**: LTSS Ends
  - release_table: <https://www.suse.com/lifecycle/#2>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Releases
        - **regex**: SUSE Linux Enterprise Server (?P\<major\>\\d+)(.(?P\<minor\>\\d+))?
        - **template**: \{\{major\}\}.\{% if minor %\}\{\{minor\}\}\{% else %\}0\{% endif %\}
      - **releaseDate**: FCS Date
      - **eol**: General Ends
      - **eoes**: LTS Ends
