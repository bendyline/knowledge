---
id: "eol-chef-workstation"
title: "Chef Workstation end-of-life and support dates"
aliases:
  - "Chef Workstation"
  - "chef-workstation"
eol:
  product: "chef-workstation"
  category: "app"
---

# Chef Workstation end-of-life and support dates

> [Chef Workstation](https://docs.chef.io/workstation/) provides a single installation that includes tools for
> writing, testing, and managing infrastructure code with the Chef Infra suite.

Chef Workstation major versions are named after the year they were first released. The latest major
version is Generally Available and receives bug and security fixes. The previous major version is
deprecated: it no longer gets scheduled releases, but Chef may still ship a release for a critical
defect or security vulnerability until its end-of-life date.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 26 | 2026 | 2026-04-13 | No | No | 26.2.0 | 2026-11-19 | <https://docs.chef.io/release_notes_workstation/#26.2.0> |
| 25 | 2025 | 2025-02-03 | 2026-04-13 | 2027-08-31 | 25.14.2 | 2026-05-18 | <https://docs.chef.io/release_notes_workstation/#25.14.2> |
| 24 | 2024 | 2024-02-07 | 2026-04-30 | 2026-04-30 | 24.12.1073 | 2024-12-16 | <https://docs.chef.io/release_notes_workstation/#24.12.1073> |
| 23 | 2023 | 2023-02-09 | 2024-12-31 | 2024-12-31 | 23.12.1055 | 2023-12-04 | <https://docs.chef.io/release_notes_workstation/#23.12.1055> |
| 22 | 2022 | 2022-01-06 | 2024-12-31 | 2024-12-31 | 22.12.1024 | 2022-12-20 | <https://docs.chef.io/release_notes_workstation/#22.12.1024> |
| 21 | 2021 | 2021-01-05 | 2024-12-31 | 2024-12-31 | 21.12.720 | 2021-12-17 | <https://docs.chef.io/release_notes_workstation/#21.12.720> |
| 20 | 2020 | 2020-06-02 | 2024-12-31 | 2024-12-31 | 20.12.205 | 2020-12-14 | <https://docs.chef.io/release_notes_workstation/#20.12.205> |

Changelog link template: `https://docs.chef.io/release_notes_workstation/#__LATEST__`

## Product details

- **addedAt**: 2025-08-09
- **category**: app
- **tags**: progress ruby-runtime
- **iconSlug**: chef
- **permalink**: /chef-workstation
- **versionCommand**: chef --version
- **releasePolicyLink**: <https://docs.chef.io/versions/>
- **eoasColumn**: true

### Identifiers

- **repology**: chef-workstation

### Auto

- **methods**:
  - **chef-versions**: <https://docs.chef.io/release_notes/workstation/>; **regex**: ^Chef Workstation (?P\<value\>.+)\$; **template**: `{{value}}`; **repository**: <https://github.com/chef/chef-workstation.git>
