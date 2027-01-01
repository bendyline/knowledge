---
id: "eol-chef-infra-client"
title: "Chef Infra Client end-of-life and support dates"
aliases:
  - "Chef Infra Client"
  - "chef-infra-client"
  - "chef-client"
eol:
  product: "chef-infra-client"
  category: "app"
---

# Chef Infra Client end-of-life and support dates

> [Chef Infra Client](https://docs.chef.io/client/) is an open-source software provisioning, configuration
> management and application-deployment tool enabling infrastructure as code.

Chef Infra Client follows a [Long-Term Support (LTS) model](https://www.chef.io/blog/long-term-support-progress-chef-providing-stability).
The current LTS major version is Generally Available and receives bug and security fixes. The
previous major version is deprecated: it no longer gets scheduled releases, but Chef may still ship
a release for a critical defect or security vulnerability until its end-of-life date.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 19 | 2026-02-05 | No | No | 19.4.46 | 2026-10-14 | <https://docs.chef.io/release_notes_client/#19.4.46> |
| 18 | 2022-09-28 | 2026-02-05 | 2027-08-31 | 18.12.1 | 2026-12-18 | <https://docs.chef.io/release_notes_client/#18.12.1> |
| 17 | 2021-04-27 | 2022-01-10 | 2026-02-05 | 17.10.163 | 2024-08-14 | <https://docs.chef.io/release_notes_client/#17.10.163> |
| 16 | 2020-04-27 | 2020-12-19 | 2022-11-30 | 16.18.30 | 2023-02-14 | <https://docs.chef.io/release_notes_client/#16.18.30> |
| 15 | 2018-10-26 | 2020-01-21 | 2020-12-19 | 15.17.4 | 2021-04-16 | <https://docs.chef.io/release_notes_client/#15.17.4> |
| 14 | 2018-01-22 | 2018-10-26 | 2020-01-21 | 14.15.6 | 2020-04-07 | <https://docs.chef.io/release_notes_client/#14.15.6> |
| 13 | 2017-03-01 | 2018-01-22 | 2018-10-26 | 13.12.14 | 2019-03-07 | <https://docs.chef.io/release_notes_client/#13.12.14> |
| 12 | 2014-11-25 | 2017-03-01 | 2018-01-22 | 12.22.5 | 2018-05-17 | <https://docs.chef.io/release_notes_client/#12.22.5> |
| 11 | 2013-02-01 | 2014-12-03 | 2017-03-01 | 11.18.12 | 2015-04-30 | <https://docs.chef.io/release_notes_client/#11.18.12> |
| 10 | 2012-06-18 | 2013-02-01 | 2014-12-03 | 10.34.6 | 2014-11-10 | <https://docs.chef.io/release_notes_client/#10.34.6> |

Changelog link template: `https://docs.chef.io/release_notes_client/#__LATEST__`

## Product details

- **addedAt**: 2024-07-19
- **category**: app
- **tags**: progress ruby-runtime
- **iconSlug**: chef
- **permalink**: /chef-infra-client
- **versionCommand**: chef-client -v
- **releasePolicyLink**: <https://docs.chef.io/versions/>
- **eoasColumn**: true

### Alternate urls

- /chef-client

### Identifiers

- **repology**: chef-client
- **repology**: chef-infra
- **cpe**: `cpe:2.3:a:chef:chef`

### Auto

- **methods**:
  - **chef-versions**: <https://docs.chef.io/release_notes/client/>; **regex**: ^Chef Infra Client (?P\<value\>.+)\$; **template**: `{{value}}`; **repository**: <https://github.com/chef/chef.git>
