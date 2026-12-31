---
id: "eol-netbackup-appliance-os"
title: "NetBackup Appliance OS end-of-life and support dates"
aliases:
  - "NetBackup Appliance OS"
  - "netbackup-appliance-os"
eol:
  product: "netbackup-appliance-os"
  category: "os"
---

# NetBackup Appliance OS end-of-life and support dates

> [Veritas NetBackup Appliance OS](https://www.cohesity.com/platform/netbackup/) is an operating system designed by Veritas Technologies
> specifically for their NetBackup Appliance hardware.

{: .note }

The table above only documents the Primary phase because there is no new bug fixes in the Extended and Sustaining phases.

Veritas NetBackup Appliance OS support is split into three phases, each with different support levels and durations:
Primary, Extended, and Sustaining.

The Primary Phase begins with the general availability of a release and typically lasts for a period of 2 to 3 years.
During this phase releases are supported with bug fixes,
as well as patches for the software to establish or restore substantial conformity with the software’s documentation

The Extended Phase starts after the Primary Phase and lasts for 1 to 2 years.
During this phase no new bug fixes are provided, but customers can still access existing patches and receive technical support.

The Sustaining Phase follows the Extended Phase and can last from 1 to 6 years.
It is similar to the Extended Phase, but with a focus on addressing severe service restoration or data retrieval issues.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Primary Support | Latest version | Latest release date | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- |
| 6.1 | 2026-01-14 | No | 6.1.0.2 MR1 | 2026-08-31 |  |
| 5.5 | 2025-07-31 | No | 5.5.0.1 MR2 | 2026-06-08 |  |
| 5.3 | 2023-11-27 | No | 5.3.0.1 MR5 | 2025-12-05 | 730 |
| 5.1 | 2023-02-08 | 2025-09-08 | 5.1.1 MR5 | 2024-08-28 |  |
| 5.0 | 2022-04-25 | 2025-03-28 | 5.0.0.1 MR5 | 2023-11-08 |  |
| 4.1 | 2021-07-19 | 2024-06-07 | 4.1.0.1 MR5 | 2023-02-14 |  |
| 4.0 | 2021-03-01 | 2024-01-01 | 4.0.0.1 MR4 | 2022-06-13 |  |
| 3.3 | 2020-10-05 | 2024-07-29 | 3.3.0.2 MR2 | 2021-11-12 |  |
| 3.2 | 2019-11-04 | 2023-06-28 | 3.2 | 2019-11-04 |  |
| 3.1 | 2017-09-26 | 2022-06-28 | 3.1.2 | 2018-09-21 |  |
| 3.0 | 2016-12-04 | 2020-10-01 | 3.0 | 2016-12-04 |  |
| 2.7 | 2015-12-06 | 2020-10-01 | 2.7.3 | 2016-06-05 |  |

## Product details

- **addedAt**: 2025-08-18
- **category**: os
- **tags**: veritas
- **iconSlug**: veritas
- **permalink**: /netbackup-appliance-os
- **releasePolicyLink**: <https://sort.veritas.com/eosl>
- **eolColumn**: Primary Support

### Auto

- **methods**:
  - version_table: <https://sort.veritas.com/eosl?prod=58991>; render_javascript: true; user_agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:153.0) Gecko/20100101 Firefox/153.0; render_javascript_wait_for: #eosl_tbl tbody tr; name_column: Version; date_column: Release Date(GA); **regex**: ^(?P\<value\>\\d+(?:\\.\\d+)\{1,3\}(?: MR\\d+)?)\$; **template**: `{{value}}`
  - release_table: <https://sort.veritas.com/eosl?prod=58991>; render_javascript: true; user_agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:153.0) Gecko/20100101 Firefox/153.0; render_javascript_wait_for: #eosl_tbl tbody tr; **selector**: #eosl_tbl
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<major>\d+)(?:\.(?P<minor>\d+))?.*$`
        - **template**: \{\{major\}\}\{% if minor %\}.\{\{minor\}\}\{% endif %\}
      - **eol**: Extended Support Starts
