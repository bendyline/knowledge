---
id: "eol-nomad"
title: "Nomad end-of-life and support dates"
aliases:
  - "Nomad"
  - "nomad"
eol:
  product: "nomad"
  category: "server-app"
---

# Nomad end-of-life and support dates

> [Hashicorp Nomad](https://developer.hashicorp.com/nomad) is a simple and flexible workload orchestrator to
> deploy and manage containers and non-containerized applications across on-prem and clouds at scale.

Starting with 2.0, [Nomad Community Edition](https://developer.hashicorp.com/nomad/docs/ce-license-support)
receives important security and bug-fix backports during a two-year base support period. The April
version starts the support period. The October modification and monthly fixes share that lifecycle.
Enterprise customers can purchase additional support after the base period ends.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 | 2026-10-27 |  | 2028-04-30 | 2.1.1 | 2026-10-29 | <https://github.com/hashicorp/nomad/blob/v2.1.1/CHANGELOG.md> |
| 2.0 | 2026-04-21 |  | 2028-04-30 | 2.0.7 | 2026-09-17 | <https://github.com/hashicorp/nomad/blob/v2.0.7/CHANGELOG.md> |
| 1.11 | 2025-11-11 |  | 2026-10-31 | 1.11.3 | 2026-03-11 | <https://github.com/hashicorp/nomad/blob/v1.11.3/CHANGELOG.md> |
| 1.10 | 2025-04-09 | Yes | 2027-04-30 | 1.10.5 | 2025-09-09 | <https://github.com/hashicorp/nomad/blob/v1.10.5/CHANGELOG.md> |
| 1.9 | 2024-10-10 |  | 2026-04-21 | 1.9.7 | 2025-03-11 | <https://github.com/hashicorp/nomad/blob/v1.9.7/CHANGELOG.md> |
| 1.8 | 2024-05-28 | Yes | 2026-04-30 | 1.8.4 | 2024-09-17 | <https://github.com/hashicorp/nomad/blob/v1.8.4/CHANGELOG.md> |
| 1.7 | 2023-12-07 |  | 2025-04-09 | 1.7.7 | 2024-04-16 | <https://github.com/hashicorp/nomad/blob/v1.7.7/CHANGELOG.md> |
| 1.6 | 2023-07-18 |  | 2024-10-10 | 1.6.10 | 2024-04-16 | <https://github.com/hashicorp/nomad/blob/v1.6.10/CHANGELOG.md> |
| 1.5 | 2023-03-01 |  | 2024-05-28 | 1.5.17 | 2024-04-16 | <https://github.com/hashicorp/nomad/blob/v1.5.17/CHANGELOG.md> |
| 1.4 | 2022-10-04 |  | 2023-12-07 | 1.4.14 | 2023-10-30 | <https://github.com/hashicorp/nomad/blob/v1.4.14/CHANGELOG.md> |
| 1.3 | 2022-05-11 |  | 2023-07-18 | 1.3.16 | 2023-08-18 | <https://github.com/hashicorp/nomad/blob/v1.3.16/CHANGELOG.md> |
| 1.2 | 2021-11-15 |  | 2023-03-01 | 1.2.16 | 2023-02-14 | <https://github.com/hashicorp/nomad/blob/v1.2.16/CHANGELOG.md> |
| 1.1 | 2021-05-17 |  | 2022-10-04 | 1.1.18 | 2022-08-31 | <https://github.com/hashicorp/nomad/blob/v1.1.18/CHANGELOG.md> |
| 1.0 | 2020-12-08 |  | 2022-05-11 | 1.0.18 | 2022-02-10 | <https://github.com/hashicorp/nomad/blob/v1.0.18/CHANGELOG.md> |
| 0.12 | 2020-07-09 |  | 2021-11-15 | 0.12.12 | 2021-05-11 | <https://github.com/hashicorp/nomad/blob/v0.12.12/CHANGELOG.md> |

Changelog link template: `https://github.com/hashicorp/nomad/blob/v__LATEST__/CHANGELOG.md`

## Product details

- **addedAt**: 2021-10-20
- **category**: server-app
- **tags**: hashicorp
- **iconSlug**: nomad
- **permalink**: /nomad
- **versionCommand**: nomad --version
- **releasePolicyLink**: <https://developer.hashicorp.com/nomad/docs/ce-license-support>

### Identifiers

- **purl**: `pkg:github/hashicorp/nomad`
- **repology**: nomad-scheduler
- **cpe**: `cpe:/a:hashicorp:nomad`
- **cpe**: `cpe:2.3:a:hashicorp:nomad`

### Auto

- **methods**:
  - **git**: <https://github.com/hashicorp/nomad.git>
  - release_table: <https://developer.hashicorp.com/nomad/docs/ce-license-support>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>\d+\.\d+)\.x.*$`
      - **eol**: Base Support End
