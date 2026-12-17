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

Supported releases of Chef Infra Server are documented on the [Chef Documentation website](https://docs.chef.io/versions/#supported-commercial-distributions).
Looking at this document, it seems that Chef Infra Server follows an N-1 support strategy, with the
latest release supported with bug and security fixes, and the previous release marked "deprecated"
and only supported with security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 15 | 2022-06-13 | 2026-11-30 | 2026-11-30 | 15.10.125 | 2026-08-27 | <https://docs.chef.io/release_notes_server/#15.10.125> |
| 14 | 2020-06-08 | 2022-06-13 | 2025-12-31 | 14.16.19 | 2022-06-07 | <https://docs.chef.io/release_notes_server/#14.16.19> |
| 13 | 2019-05-31 | 2020-06-08 | 2021-06-30 | 13.2.0 | 2020-04-10 | <https://docs.chef.io/release_notes_server/#13.2.0> |
| 12 | 2014-11-25 | 2019-05-31 | 2020-12-31 | 12.19.31 | 2019-03-07 | <https://docs.chef.io/release_notes_server/#12.19.31> |
| 11 | 2013-02-04 | 2014-11-25 | 2018-12-31 | 11.1.7 | 2014-06-19 | <https://docs.chef.io/release_notes_server/#11.1.7> |

Changelog link template: `https://docs.chef.io/release_notes_server/#__LATEST__`

## Product details

- **addedAt**: 2024-03-11
- **category**: server-app
- **tags**: erlang-runtime progress ruby-runtime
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
