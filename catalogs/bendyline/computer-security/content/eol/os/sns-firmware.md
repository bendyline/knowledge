---
id: "eol-sns-firmware"
title: "Stormshield Firmware end-of-life and support dates"
aliases:
  - "Stormshield Firmware"
  - "sns-firmware"
eol:
  product: "sns-firmware"
  category: "os"
---

# Stormshield Firmware end-of-life and support dates

> [Stormshield Network Security firmware](https://www.stormshield.com/products-services/products/network-security/firmware-sns-4x/)
> are certified (ANSSI, CCN) firmwares that run
> on [Stormshield firewalls](https://www.stormshield.com/products-services/products/network-security/product-range-sns/).

Maintenance is guaranteed on release branches with an LTSB label for at least 12 months after they are designated as such. LTSB branches receive
only functional or security patches. A minimum 6-month overlap is expected between each LTSB release branch,
to allow clients to migrate their installations to the next LTSB branch.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Maintenance Support | Lifecycle Support |
| --- | --- | --- | --- | --- |
| 5.1 | 2026-08-13 |  | No | No |
| 5.0 | 2025-09-24 |  | 2026-12-08 | 2027-03-08 |
| 4.8 | 2024-07-02 | Yes | 2029-12-31 | 2030-03-31 |
| 4.7 | 2023-10-31 |  | 2024-11-12 | 2025-02-12 |
| 4.6 | 2022-11-24 |  | 2024-02-22 | 2024-05-22 |
| 4.5 | 2022-07-05 |  | 2022-11-24 | 2022-11-24 |
| 4.4 | 2022-05-12 |  | 2022-06-30 | 2022-06-30 |
| 4.3 | 2022-01-12 | Yes | 2025-12-31 | 2026-03-31 |
| 4.2 | 2021-04-06 |  | 2022-07-21 | 2022-07-21 |
| 4.1 | 2020-09-24 |  | 2021-04-06 | 2021-04-06 |
| 3.11 | 2020-09-24 | Yes | 2024-06-30 | 2024-06-30 |
| 4.0 | 2020-01-07 |  | 2020-09-24 | 2020-09-24 |
| 3.7 | 2018-09-29 | Yes | 2024-06-30 | 2024-06-30 |
| 3 | 2016-11-21 |  | 2020-09-24 | 2020-09-24 |
| 2 | 2015-03-31 |  | 2021-09-13 | 2021-09-13 |
| 1 | 2014-06-03 |  | 2015-04-24 | 2015-04-24 |

## Product details

- **addedAt**: 2025-08-27
- **category**: os
- **tags**: stormshield
- **permalink**: /sns-firmware
- **versionCommand**: getversion
- **latestColumn**: false
- **eoasColumn**: Maintenance Support
- **eolColumn**: Lifecycle Support
- **staleReleaseThresholdDays**: 1825
- **releasePolicyLink**: <https://documentation.stormshield.eu/PLC/SNS/en/Content/SNS_Product_Life_Cycle/Matrices_firmwares.htm>
- **LTSLabel**: \<abbr title='Long Term Support Branch'\>LTSB\</abbr\>

### Auto

- **methods**:
  - release_table: <https://documentation.stormshield.eu/PLC/SNS/en/Content/SNS_Product_Life_Cycle/Matrices_firmwares.htm>; render_javascript: true; ignore_empty_releases: true
    - **fields**:
      - **releaseCycle**:
        - **column**: SNS version
        - **regex**: `^(?P<value>\d+(?:\.\d+)?)(?:\.?x|\s+(?:LTSB|QS)\*)?$`
      - **eol**:
        - **column**: End of Life
        - **regex**: ^.\*(?P\<value\>(\\d\{2\}/\\d\{2\}/\\d\{4\}\|\\w+ \\d+)).\*\$
      - **releaseDate**:
        - **column**: Available as of
        - **regex**: `^.*(?P<value>(\d{2}/\d{2}/\d{4}|\d{4}-\d{2}-\d{2})).*$`
      - **eoas**: End of Maintenance
