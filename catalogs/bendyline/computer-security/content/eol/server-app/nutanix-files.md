---
id: "eol-nutanix-files"
title: "Nutanix Files end-of-life and support dates"
aliases:
  - "Nutanix Files"
  - "nutanix-files"
eol:
  product: "nutanix-files"
  category: "server-app"
---

# Nutanix Files end-of-life and support dates

> [Nutanix Files](https://www.nutanix.com/uk/products/files) is a simple, scalable and smart
> cloud-based file management platform.

Nutanix Files versions are designated using the following format: `X.Y.Z.n`, where `X` is the major version,
`Y` is the minor version, `Z` is the maintenance version, and `n` is the patch version.

Major or minor releases are typically made available every 6–9 months.
All releases are actively maintained with bug and security fixes until 3 months after the next major or minor release,
followed by an additional 9 months of troubleshooting with only security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of Maintenance | End of Support Life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 5.4 | 2026-08-10 | No | No | 5.4.0.2 | 2026-12-15 |
| 5.3 | 2026-01-30 | 2026-11-30 | 2027-08-31 | 5.3.0.4 | 2026-12-01 |
| 5.2 | 2025-07-30 | 2026-05-31 | 2027-01-30 | 5.2.1.2 | 2026-06-02 |
| 5.1 | 2024-12-16 | 2025-10-31 | 2026-07-31 | 5.1.1.3 | 2026-06-02 |
| 5.0 | 2024-05-15 | 2025-03-31 | 2025-12-31 | 5.0.0.3 | 2024-10-14 |
| 4.4 | 2023-09-13 | 2024-08-31 | 2025-05-31 | 4.4.0.3 | 2024-03-26 |
| 4.3 | 2023-04-24 | 2023-12-31 | 2024-09-30 | 4.3.0.1 | 2023-07-18 |
| 4.2 | 2022-09-28 | 2023-07-31 | 2024-04-30 | 4.2.1.1 | 2023-03-16 |
| 4.1 | 2022-04-13 | 2022-12-31 | 2023-09-30 | 4.1.0.3 | 2022-08-29 |
| 4.0 | 2021-10-04 | 2022-07-31 | 2023-04-30 | 4.0.4 | 2022-04-27 |
| 3.8 | 2021-01-25 | 2022-01-31 | 2022-10-31 | 3.8.1.3 | 2021-10-11 |
| 3.7 | 2020-07-22 | 2021-04-30 | 2022-01-31 | 3.7.3.1 | 2021-04-21 |
| 3.6 | 2019-10-17 | 2020-10-31 | 2021-07-31 | 3.6.5 | 2020-07-08 |
| 3.5 | 2019-03-21 | 2020-01-31 | 2020-10-31 | 3.5.6 | 2019-12-15 |

## Product details

- **addedAt**: 2022-10-17
- **category**: server-app
- **tags**: nutanix
- **iconSlug**: nutanix
- **permalink**: /nutanix-files
- **releasePolicyLink**: <https://www.nutanix.com/support-services/support-policies-and-faqs>
- **eoasColumn**: End of Maintenance
- **eolColumn**: End of Support Life

### Auto

- **methods**:
  - json_releases: <https://portal.nutanix.com/api/v1/eol/find?type=FILES>; **selector**: `$.contents[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.version`
        - **regex**: `^(?P<value>(pc\.)?[1-9]\d*\.\d+)$`
      - **releaseDate**: `$.GENERAL_AVAILABILITY`
      - **eoas**: `$.END_OF_MAINTENANCE`
      - **eol**: `$.END_OF_SUPPORT_LIFE`
  - json_versions: <https://portal.nutanix.com/api/v1/eol/find?type=FILES>; **selector**: `$.contents[*]`; **name**: `$.version`; **date**: `$.GENERAL_AVAILABILITY`
