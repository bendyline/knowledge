---
id: "eol-sns-smc"
title: "Stormshield Management Center end-of-life and support dates"
aliases:
  - "Stormshield Management Center"
  - "sns-smc"
eol:
  product: "sns-smc"
  category: "os"
---

# Stormshield Management Center end-of-life and support dates

> [Stormshield Management Center (SMC)](https://www.stormshield.com/products-services/products/network-security/administration-tools-sns-firewalls/smc/)
> provides centralized and secure administration of Stormshield Network Security firewalls.
> It is compatible with hypervisors such as VMware ESXi, Microsoft Hyper-V or KVM,
> as well as with cloud environments like Amazon Web Services (AWS) or 3DS OUTSCALE or Microsoft Azure.

Supported releases of Stormshield Management Center (SMC) are documented
in [Stormshield technical documentation](https://documentation.stormshield.eu/PLC/SNS/en/Content/SNS_Product_Life_Cycle/Matrices_SMC.htm).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Maintenance Support | Lifecycle Support | lowestSNSVersion | highestSNSVersion |
| --- | --- | --- | --- | --- | --- |
| 3.9 | 2026-04-22 | No | No | 4.3 | 5.1 |
| 3.8 | 2025-06-10 | 2026-08-24 | 2026-11-23 | 4.3 | 5.0 |
| 3.7 | 2024-12-17 | 2025-09-10 | 2025-12-10 | 4.3 | 4.8 |
| 3.6 | 2024-07-30 | 2025-03-18 | 2025-06-18 | 4.3 | 4.8 |
| 3.5 | 2023-11-08 | 2024-07-30 | 2024-10-30 | 3.7.0 | 4.7 |
| 3.4 | 2023-04-11 | 2023-11-08 | 2023-11-08 | 3.7.0 | 4.7 |
| 3.3 | 2022-08-30 | 2023-04-11 | 2023-04-11 | 3.7.0 | 4.7 |
| 3.2 | 2022-05-24 | 2022-08-30 | 2022-08-30 | 3.7.0 | 4.7 |
| 3.1 | 2021-12-03 | 2022-05-24 | 2022-05-24 | 2.5.0 | 4.7 |
| 3.0 | 2021-06-17 | 2021-12-03 | 2021-12-03 | 2.5.0 | 4.7 |
| 2 | 2017-03-31 | 2021-06-17 | 2021-06-17 | 2.5.0 | 4.7 |
| 1 | 2015-12-16 | 2017-03-31 | 2017-03-31 | 2.5.0 | 4.7 |

## Product details

- **addedAt**: 2025-09-09
- **category**: os
- **tags**: stormshield
- **permalink**: /sns-smc
- **latestColumn**: false
- **eoasColumn**: Maintenance Support
- **eolColumn**: Lifecycle Support

### Custom fields

- **name**: lowestSNSVersion; **display**: after-release-column; **label**: Lowest SNS supported versions
- **name**: highestSNSVersion; **display**: after-release-column; **label**: Highest SNS supported versions

### Auto

- **methods**:
  - release_table: <https://documentation.stormshield.eu/PLC/SNS/en/Content/SNS_Product_Life_Cycle/Matrices_SMC.htm>; render_javascript: true; ignore_empty_releases: true
    - **fields**:
      - **releaseCycle**:
        - **column**: SMC version
        - **regex**: `^(?P<value>\d+(\.\d+)?).*$`
      - **releaseDate**: Available as of
      - **eoas**: End of Maintenance
      - **eol**: End of Life
      - **lowestSNSVersion**: Lowest SNS version (\*)
      - **highestSNSVersion**: Highest SNS version
  - **declare**: sns-smc
    - **releases**:
      - **name**: 3.0; **eoas**: 2021-12-03; **eol**: 2021-12-03
