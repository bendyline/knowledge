---
id: "eol-chef-inspec"
title: "Chef InSpec end-of-life and support dates"
aliases:
  - "Chef InSpec"
  - "chef-inspec"
eol:
  product: "chef-inspec"
  category: "app"
---

# Chef InSpec end-of-life and support dates

> [Chef InSpec](https://docs.chef.io/inspec/) is an open-source framework for
> testing and auditing applications and infrastructure.

{: .warning }

> Supported commercial releases of Chef InSpec are documented on the [Chef Documentation website](https://docs.chef.io/versions/#supported-commercial-distributions).

Looking at the published list of supported releases, it seems that Chef InSpec follows an N-1 support strategy, with the
latest release supported with bug and security fixes, and the previous release marked "deprecated"
and only supported with security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | 2025-10-16 | No | No | 7.3.4 | 2026-10-09 |  | <https://docs.chef.io/release_notes_inspec/#7.3.4> |
| 6 | 2023-11-14 | 2025-10-16 | 2027-08-31 | 6.8.24 | 2025-01-23 | 730 | <https://docs.chef.io/release_notes_inspec/#6.8.24> |
| 5 | 2022-03-17 | 2023-11-14 | 2027-08-31 | 5.24.24 | 2026-06-24 |  | <https://docs.chef.io/release_notes_inspec/#5.24.24> |
| 4 | 2019-04-30 | 2022-03-17 | 2026-07-31 | 4.56.58 | 2023-10-24 |  | <https://docs.chef.io/release_notes_inspec/#4.56.58> |
| 3 | 2018-10-15 | 2019-04-30 | 2020-04-30 | 3.9.3 | 2019-04-11 |  | <https://docs.chef.io/release_notes_inspec/#3.9.3> |
| 2 | 2018-02-20 | 2018-10-15 | 2019-12-31 | 2.3.28 | 2019-02-08 |  | <https://docs.chef.io/release_notes_inspec/#2.3.28> |
| 1 | 2016-09-26 | 2018-02-20 | 2019-12-31 | 1.51.31 | 2019-03-06 |  | <https://docs.chef.io/release_notes_inspec/#1.51.31> |

Changelog link template: `https://docs.chef.io/release_notes_inspec/#__LATEST__`

## Product details

- **addedAt**: 2024-08-14
- **category**: app
- **tags**: progress ruby-runtime
- **iconSlug**: chef
- **permalink**: /chef-inspec
- **versionCommand**: inspec version
- **releasePolicyLink**: <https://docs.chef.io/versions/>
- **eoasColumn**: true

### Identifiers

- **repology**: inspec
- **cpe**: `cpe:2.3:a:chef:inspec`

### Auto

- **methods**:
  - **chef-versions**: <https://docs.chef.io/release_notes/inspec/>; **regex**: ^Chef InSpec (?P\<value\>.+)\$; **template**: `{{value}}`; **repository**: <https://github.com/inspec/inspec.git>
