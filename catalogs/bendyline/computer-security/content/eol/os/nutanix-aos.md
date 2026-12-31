---
id: "eol-nutanix-aos"
title: "Nutanix AOS end-of-life and support dates"
aliases:
  - "Nutanix AOS"
  - "nutanix-aos"
eol:
  product: "nutanix-aos"
  category: "os"
---

# Nutanix AOS end-of-life and support dates

> [Nutanix AOS](https://www.nutanixbible.com/4a-book-of-aos-architecture.html) is an operating system
> that provides the core functionality leveraged by workloads and services running on the Nutanix platform.

Nutanix AOS versions are designated using the following format: `X.Y.Z.n`,
where `X` is the major version, `Y` is the minor version, `Z` is the maintenance version, and `n` is the patch version.

Since AOS 7.0, Nutanix [transitioned](https://portal.nutanix.com/page/documents/kbs/details?targetId=kA00e000000LIi9CAG)
from the LTS/STS/eSTS release model to a Unified 'NCI Release Model'.
Under this model, major or minor releases are typically made available every 6–9 months.
All releases are actively maintained with bug and security fixes for 15 months,
followed by an additional 9 months of troubleshooting with only security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of Maintenance | End of Support Life | Latest version | Latest release date | outOfOrder |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7.6 | 2026-07-27 |  | 2027-10-31 | 2028-07-31 | 7.6.1 | 2026-12-08 |  |
| 7.5 | 2025-12-08 |  | 2027-09-30 | 2028-06-30 | 7.5.2.6 | 2026-11-30 |  |
| 7.3 | 2025-06-24 |  | 2026-09-30 | 2027-06-30 | 7.3.1.18 | 2026-10-06 |  |
| 7.0 | 2024-12-04 |  | 2026-03-31 | 2026-12-31 | 7.0.1.15 | 2026-03-24 |  |
| 6.10 | 2024-10-07 | Yes | 2026-01-31 | 2026-10-31 | 6.10.1.14 | 2026-02-11 |  |
| 6.8 | 2024-05-15 |  | 2025-05-31 | 2025-08-31 | 6.8.1.9 | 2025-06-30 |  |
| 6.7 | 2023-08-28 |  | 2024-05-31 | 2024-08-31 | 6.7.1.8 | 2024-05-14 |  |
| 6.6 | 2023-01-23 |  | 2023-08-31 | 2023-11-30 | 6.6.2.8 | 2023-08-01 |  |
| 6.5 | 2022-07-25 | Yes | 2024-10-31 | 2025-06-30 | 6.5.6.7 | 2024-12-12 |  |
| 6.1 | 2022-02-24 |  | 2022-07-31 | 2022-10-31 | 6.1.1.5 | 2022-06-28 |  |
| 6.0 | 2021-06-14 |  | 2022-02-28 | 2022-05-31 | 6.0.2.6 | 2022-04-19 |  |
| 5.20 | 2021-05-17 | Yes | 2022-10-31 | 2023-07-31 | 5.20.5.1 | 2023-08-02 |  |
| 5.19 | 2020-12-16 |  | 2021-05-30 | 2021-08-31 | 5.19.2 | 2021-04-27 |  |
| 5.18 | 2020-08-25 |  | 2020-12-31 | 2021-03-31 | 5.18.1.2 | 2020-11-23 |  |
| 5.17 | 2020-05-01 |  | 2020-08-31 | 2020-11-30 | 5.17.1.5 | 2020-08-10 |  |
| 5.16 | 2020-01-06 |  | 2020-05-31 | 2020-08-31 | 5.16.1.3 | 2020-05-18 |  |
| 5.15 | 2020-03-31 | Yes | 2021-08-31 | 2022-05-31 | 5.15.7 | 2021-09-21 | Yes |
| 5.12 | 2019-08-09 |  | 2020-01-31 | 2020-04-30 | 5.12 | 2019-08-09 |  |
| 5.11 | 2019-08-05 |  | 2020-01-31 | 2020-04-30 | 5.11.2.3 | 2020-02-06 |  |
| 5.10 | 2018-11-26 | Yes | 2020-06-30 | 2021-04-30 | 5.10.11.1 | 2020-07-23 |  |
| 5.9 | 2018-10-04 |  | 2019-01-31 | 2019-04-30 | 5.9.2.4 | 2019-02-06 |  |
| 5.8 | 2018-07-03 |  | 2018-10-31 | 2019-01-31 | 5.8.2 | 2018-09-05 |  |
| 5.6 | 2018-04-16 |  | 2018-07-31 | 2018-10-30 | 5.6.2 | 2018-07-18 |  |
| 5.5 | 2017-12-06 | Yes | 2019-10-31 | 2020-09-30 | 5.5.9.5 | 2019-08-08 |  |

## Product details

- **addedAt**: 2022-10-17
- **category**: os
- **tags**: nutanix
- **iconSlug**: nutanix
- **permalink**: /nutanix-aos
- **versionCommand**: ncli cluster version
- **releasePolicyLink**: <https://www.nutanix.com/support-services/support-policies-and-faqs>
- **eoasColumn**: End of Maintenance
- **eolColumn**: End of Support Life

### Auto

- **methods**:
  - json_releases: <https://portal.nutanix.com/api/v1/eol/find?type=NOS>; **selector**: `$.contents[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.version`
        - **regex**: `^(?P<value>(pc\.)?[1-9]\d*\.\d+)$`
      - **releaseDate**: `$.GENERAL_AVAILABILITY`
      - **eoas**: `$.END_OF_MAINTENANCE`
      - **eol**: `$.END_OF_SUPPORT_LIFE`
  - json_versions: <https://portal.nutanix.com/api/v1/eol/find?type=NOS>; **selector**: `$.contents[*]`; **name**: `$.version`; **date**: `$.GENERAL_AVAILABILITY`
