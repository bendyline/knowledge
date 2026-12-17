---
id: "eol-chef-supermarket"
title: "Chef Supermarket end-of-life and support dates"
aliases:
  - "Chef Supermarket"
  - "chef-supermarket"
eol:
  product: "chef-supermarket"
  category: "server-app"
---

# Chef Supermarket end-of-life and support dates

> [Chef Supermarket](https://docs.chef.io/supermarket/) is a self-hosted artifact store that lets you store,
> manage, and share cookbooks, tools, and other Chef artifacts internally within an organization.
> It allows sourcing both internal and community cookbooks during Policyfile and Berkshelf depsolving without
> reliance on the Public Chef Supermarket site.

The [Chef Supported versions page](https://docs.chef.io/versions/) only lists the latest release as supported.
Chef historically has not supported earlier major versions of Supermarket, opting instead to apply all bug
and security fixes to the latest release. While there is no formal end-of-life announcement for older
versions, the absence of backported fixes indicates they are no longer supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 5 | 2022-02-28 | 2027-05-31 | 5.3.7 | 2026-07-28 | <https://docs.chef.io/release_notes_supermarket/#5.3.7> |
| 4 | 2021-09-23 | 2022-03-03 | 4.2.89 | 2022-01-04 | <https://docs.chef.io/release_notes_supermarket/#4.2.89> |
| 3 | 2017-04-07 | 2021-09-23 | 3.4.8 | 2021-03-05 | <https://docs.chef.io/release_notes_supermarket/#3.4.8> |
| 2 | 2015-08-13 | 2017-04-10 | 2.9.30 | 2017-04-04 | <https://docs.chef.io/release_notes_supermarket/#2.9.30> |

Changelog link template: `https://docs.chef.io/release_notes_supermarket/#__LATEST__`

## Product details

- **addedAt**: 2025-07-14
- **category**: server-app
- **tags**: progress ruby-runtime
- **iconSlug**: chef
- **permalink**: /chef-supermarket
- **versionCommand**: supermarket-ctl version
- **releasePolicyLink**: <https://docs.chef.io/versions/>

### Auto

- **methods**:
  - **chef-versions**: <https://docs.chef.io/release_notes/supermarket/>; **regex**: ^Chef Supermarket (?P\<value\>.+)\$; **template**: `{{value}}`; **repository**: <https://github.com/chef/supermarket.git>
