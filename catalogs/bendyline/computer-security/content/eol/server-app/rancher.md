---
id: "eol-rancher"
title: "Rancher end-of-life and support dates"
aliases:
  - "Rancher"
  - "rancher"
  - "suse-rancher"
eol:
  product: "rancher"
  category: "server-app"
---

# Rancher end-of-life and support dates

> [Rancher](https://www.rancher.com/) is a complete software stack for teams adopting containers.
> It addresses the operational and security challenges of managing multiple Kubernetes clusters,
> while providing DevOps teams with integrated tools for running containerized workloads.

Rancher does not have a fixed release and support policy, but End Of Maintenance (EOM) and End of
Life (EOL) dates for each release are well-documented [on their website](https://www.suse.com/lifecycle#suse-rancher-prime).

Looking at the latest releases, it seems that all releases are fully supported for at least 1 year
with bug and security fixes, followed by at least 6 months of limited support with critical
security fixes only.

Compatibility with various Kubernetes distributions can be found on [the rancher support matrix](https://www.suse.com/suse-rancher/support-matrix/all-supported-versions/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | General Availability | Full Support | Limited Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.16 | 2026-11-30 | No | No | 2.16.0 | 2026-11-30 | <https://github.com/rancher/rancher/releases/tag/v2.16.0> |
| 2.15 | 2026-08-27 | 2027-02-27 | 2028-02-27 | 2.15.5 | 2026-12-16 | <https://github.com/rancher/rancher/releases/tag/v2.15.5> |
| 2.14 | 2026-04-30 | 2026-10-30 | 2027-10-10 | 2.14.9 | 2026-12-16 | <https://github.com/rancher/rancher/releases/tag/v2.14.9> |
| 2.13 | 2025-12-17 | 2026-06-17 | 2027-06-17 | 2.13.13 | 2026-12-16 | <https://github.com/rancher/rancher/releases/tag/v2.13.13> |
| 2.12 | 2025-08-29 | 2026-02-28 | 2027-02-28 | 2.12.17 | 2026-12-16 | <https://github.com/rancher/rancher/releases/tag/v2.12.17> |
| 2.11 | 2025-04-24 | 2025-10-24 | 2026-10-24 | 2.11.19 | 2026-10-28 | <https://github.com/rancher/rancher/releases/tag/v2.11.19> |
| 2.10 | 2024-12-19 | 2025-06-19 | 2026-06-19 | 2.10.12 | 2026-05-27 | <https://github.com/rancher/rancher/releases/tag/v2.10.12> |
| 2.9 | 2024-08-26 | 2025-02-26 | 2026-02-26 | 2.9.12 | 2025-09-24 | <https://github.com/rancher/rancher/releases/tag/v2.9.12> |
| 2.8 | 2023-12-05 | 2024-09-22 | 2025-07-22 | 2.8.15 | 2025-04-24 | <https://github.com/rancher/rancher/releases/tag/v2.8.15> |
| 2.7 | 2022-11-16 | 2024-05-15 | 2024-11-18 | 2.7.18 | 2024-11-08 | <https://github.com/rancher/rancher/releases/tag/v2.7.18> |
| 2.6 | 2021-08-30 | 2023-03-01 | 2024-04-30 | 2.6.14 | 2024-02-06 | <https://github.com/rancher/rancher/releases/tag/v2.6.14> |
| 2.5 | 2020-10-05 | 2022-01-05 | 2023-01-31 | 2.5.17 | 2023-01-23 | <https://github.com/rancher/rancher/releases/tag/v2.5.17> |
| 2.4 | 2020-03-30 | 2021-07-30 | 2022-03-31 | 2.4.18 | 2022-03-31 | <https://github.com/rancher/rancher/releases/tag/v2.4.18> |
| 2.3 | 2019-10-07 | 2020-10-07 | 2021-04-07 | 2.3.11 | 2021-03-02 | <https://github.com/rancher/rancher/releases/tag/v2.3.11> |
| 2.2 | 2019-03-25 | 2020-04-15 | 2020-10-15 | 2.2.13 | 2020-06-01 | <https://github.com/rancher/rancher/releases/tag/v2.2.13> |
| 2.1 | 2018-10-05 | 2019-10-19 | 2020-04-19 | 2.1.14 | 2020-01-03 | <https://github.com/rancher/rancher/releases/tag/v2.1.14> |
| 2.0 | 2018-04-30 | 2019-05-01 | 2019-11-01 | 2.0.16 | 2019-07-03 | <https://github.com/rancher/rancher/releases/tag/v2.0.16> |
| 1.6 | 2017-05-04 | 2019-12-31 | 2020-06-30 | 1.6.30 | 2020-05-04 | <https://github.com/rancher/rancher/releases/tag/v1.6.30> |

Changelog link template: `https://github.com/rancher/rancher/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-11-28
- **category**: server-app
- **tags**: suse
- **iconSlug**: rancher
- **permalink**: /rancher
- **releasePolicyLink**: <https://www.suse.com/support/kb/doc/?id=000020432>
- **releaseDateColumn**: General Availability
- **eoasColumn**: Full Support
- **eolColumn**: Limited Support

### Alternate urls

- /suse-rancher

### Identifiers

- **purl**: `pkg:docker/rancher/rancher`
- **purl**: `pkg:github/rancher/rancher`
- **repology**: rancher
- **cpe**: `cpe:2.3:a:suse:rancher`

### Auto

- **methods**:
  - **git**: <https://github.com/rancher/rancher.git>
  - release_table: <https://www.suse.com/lifecycle#suse-rancher-prime>; render_javascript: false; **selector**: tr\[data-url="suse-rancher-prime"\]+tr table\:nth-of-type(1)
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>2\.\d+)\.x$`
      - **releaseDate**: GA
      - **eoas**: EOM
      - **eol**: EOL
