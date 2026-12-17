---
id: "eol-ibm-aix"
title: "IBM AIX end-of-life and support dates"
aliases:
  - "IBM AIX"
  - "ibm-aix"
  - "aix"
eol:
  product: "ibm-aix"
  category: "os"
---

# IBM AIX end-of-life and support dates

> [IBM AIX](https://www.ibm.com/products/aix) is a Unix-based operating system created by IBM, used
> mainly in mainframes and working on POWER-based architectures.

Find more information about Technology Levels (TL) and Service Packs (SP) and their support dates
on [the AIX support lifecycle information page](https://www.ibm.com/support/pages/aix-support-lifecycle-information).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of Service Pack Support (\<abbr title="End of Service Pack Support"\>EoSPS\</abbr\>) | Latest version | Latest release date | Changelog | staleReleaseThresholdDays | outOfOrder |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7.3.5 | 2026-12-04 | 2029-12-31 | 7.3.5 | 2026-12-04 |  |  |  |
| 7.3.4 | 2025-12-06 | 2028-12-31 | 7.3.4 | 2025-12-31 |  |  |  |
| 7.3.3 | 2024-12-06 | 2027-12-31 | 7.3.3 | 2024-12-31 |  |  |  |
| 7.3.2 | 2023-11-30 | 2026-11-30 | 7.3.2 | 2023-11-30 |  |  |  |
| 7.3.1 | 2022-12-31 | 2025-12-31 | 7.3.1 | 2022-12-31 |  |  |  |
| 7.3.0 | 2021-12-31 | 2024-12-31 | 7.3.0 | 2021-12-31 | <https://www.ibm.com/docs/aix/7.3?topic=notes-aix-73-release> |  |  |
| 7.2.5 | 2020-11-30 | No | 7.2.5 | 2020-11-30 |  | 2365 |  |
| 7.2.4 | 2019-11-30 | 2022-11-30 | 7.2.4 | 2019-11-30 |  |  |  |
| 7.2.3 | 2018-09-30 | 2021-09-30 | 7.2.3 | 2018-09-30 |  |  |  |
| 7.2.2 | 2017-10-31 | 2020-10-31 | 7.2.2 | 2017-10-31 |  |  |  |
| 7.2.1 | 2016-11-30 | 2019-11-30 | 7.2.1 | 2016-11-30 |  |  |  |
| 7.2.0 | 2015-12-31 | 2018-12-31 | 7.2.0 | 2015-12-31 |  |  |  |
| 7.1.5 | 2017-10-31 | 2023-04-30 | 7.1.5 | 2017-10-31 |  |  | Yes |
| 6.1.9 | 2013-11-30 | 2017-04-30 | 6.1.9 | 2013-11-30 | <https://www.ibm.com/docs/aix/6.1?topic=aix-older-versions> |  |  |

Changelog link template: `https://www.ibm.com/docs/aix/{{'__RELEASE_CYCLE__'|split:'.'|pop|join:'.'}}?topic=notes-aix-{{'__RELEASE_CYCLE__'|replace:'.',''}}-release`

## Product details

- **addedAt**: 2023-06-14
- **category**: os
- **tags**: ibm unix-distribution
- **iconSlug**: ibm
- **permalink**: /ibm-aix
- **versionCommand**: oslevel -s
- **releasePolicyLink**: <https://www.ibm.com/support/pages/aix-support-lifecycle-information>
- **releaseLabel**: \{\{'\_\_RELEASE_CYCLE\_\_'\|split:'.'\|pop\|join:'.'\}\} TL\{\{'\_\_RELEASE_CYCLE\_\_'\|split:'.'\|last\}\}
- **eolColumn**: End of Service Pack Support (\<abbr title="End of Service Pack Support"\>EoSPS\</abbr\>)

### Alternate urls

- /aix

### Identifiers

- **cpe**: `cpe:/o:ibm:aix`
- **cpe**: `cpe:2.3:o:ibm:aix`

### Auto

- **methods**:
  - version_table: <https://www.ibm.com/support/pages/aix-support-lifecycle-information>; header_selector: tbody tr\:nth-of-type(1); name_column: TL; date_column: Release date; render_javascript: true; render_javascript_wait_for: table; **regex**: AIX (?P\<major\>\\d+)\\.(?P\<minor\>\\d+) TL(?P\<patch\>\\d+); **template**: `{{major}}.{{minor}}.{{patch}}`
  - release_table: <https://www.ibm.com/support/pages/aix-support-lifecycle-information>; header_selector: tbody tr\:nth-of-type(1)
    - **fields**:
      - **releaseCycle**:
        - **column**: TL
        - **regex**: AIX (?P\<major\>\\d+).(?P\<minor\>\\d+) TL(?P\<patch\>\\d+)
        - **template**: `{{major}}.{{minor}}.{{patch}}`
      - **eol**:
        - **column**: End of Fix Support
        - **regex**: (?P\<value\>\\d+ \\w+ \\d+).\*
