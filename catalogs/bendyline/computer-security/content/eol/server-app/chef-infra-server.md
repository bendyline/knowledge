---
id: "eol-chef-infra-server"
title: "Chef Infra Server end-of-life and support dates"
aliases:
  - "Chef Infra Server"
  - "chef-infra-server"
  - "chef-server"
eol:
  product: "chef-infra-server"
  category: "server-app"
---

# Chef Infra Server end-of-life and support dates

> [Chef Infra Server](https://docs.chef.io/server/) is an open-source platform that complements
> Chef Infra Client. It serves as a central hub for configuration data, providing scalable
> infrastructure management.

Chef Infra Server has reached end of life. Support for 14.x ended on December 31, 2025, and support
for 15.x, the last release line, ended on November 30, 2026. The [Chef supported versions page](https://docs.chef.io/versions/#end-of-life-eol-products)
lists [Chef 360 Platform](https://docs.chef.io/360/) as the replacement product.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 15 | 2022-06-13 | 2026-11-30 | 2026-11-30 | 15.10.136 | 2026-12-21 | <https://docs.chef.io/release_notes_server/#15.10.136> |
| 14 | 2020-06-08 | 2022-06-13 | 2025-12-31 | 14.16.19 | 2022-06-07 | <https://docs.chef.io/release_notes_server/#14.16.19> |
| 13 | 2019-05-31 | 2020-06-08 | 2021-06-30 | 13.2.0 | 2020-04-10 | <https://docs.chef.io/release_notes_server/#13.2.0> |
| 12 | 2014-11-25 | 2019-05-31 | 2020-12-31 | 12.19.31 | 2019-03-07 | <https://docs.chef.io/release_notes_server/#12.19.31> |
| 11 | 2013-02-04 | 2014-11-25 | 2018-12-31 | 11.1.7 | 2014-06-19 | <https://docs.chef.io/release_notes_server/#11.1.7> |

Changelog link template: `https://docs.chef.io/release_notes_server/#__LATEST__`

## Product details

- **addedAt**: 2024-03-11
- **category**: server-app
- **tags**: discontinued erlang-runtime progress ruby-runtime
- **iconSlug**: chef
- **permalink**: /chef-infra-server
- **versionCommand**: chef-server-ctl version
- **releasePolicyLink**: <https://docs.chef.io/versions/>
- **eoasColumn**: true

### Alternate urls

- /chef-server

### Identifiers

- **repology**: chef-server
- **cpe**: `cpe:2.3:a:progress:chef_infra_server`

### Auto

- **methods**:
  - **chef-versions**: <https://docs.chef.io/release_notes/server/>; **regex**: ^Chef Infra Server (?P\<value\>.+)\$; **template**: `{{value}}`; **repository**: <https://github.com/chef/chef-server.git>
