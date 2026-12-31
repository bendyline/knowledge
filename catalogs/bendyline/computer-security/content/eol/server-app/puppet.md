---
id: "eol-puppet"
title: "Puppet end-of-life and support dates"
aliases:
  - "Puppet"
  - "puppet"
  - "puppet-osp"
  - "puppet-agent"
eol:
  product: "puppet"
  category: "server-app"
---

# Puppet end-of-life and support dates

> [Puppet](https://www.puppet.com/) is a tool that helps you manage and automate the configuration
> of servers. Its primary product, Puppet Enterprise, is a proprietary and closed-source version of
> its open-source Puppet software.

This page tracks the Open Source Puppet (OSP) and not Puppet Enterprise (PE). Version numbers are
for puppet-agent, and corresponding version numbers of other components are published [on the
platform lifecycle documentation](https://help.puppet.com/core/8/Content/PuppetCore/platform_lifecycle.htm#puppetagentcomponentversionnumbers).

Puppet OSP has an Update Track: Puppet versions that are not associated with any PE version get
updated minor (or "y") releases about once a month. Releases in this track include fixes and new
features, but typically do not get patch (or "z") releases. Developmental releases ('latest') are
superseded by new versions about once a month. Open source releases that are associated with PE
versions have projected End of Life (EOL) dates.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 8 | 2023-04-21 | No | 8.18.0 | 2026-04-10 | <https://help.puppet.com/core/8/Content/PuppetCore/PuppetReleaseNotes/release_notes_puppet_x-8-18-0.htm> |
| 7 | 2020-11-13 | 2025-04-30 | 7.35.0 | 2025-02-28 | <https://www.puppet.com/docs/puppet/7/release_notes_puppet#release_notes_puppet> |
| 6 | 2018-09-18 | 2023-02-01 | 6.29.0 | 2023-01-24 | <https://www.puppet.com/docs/puppet/6/release_notes_puppet.html#release_notes_puppet> |
| 5 | 2017-06-27 | 2021-01-01 | 5.5.22 | 2020-10-09 | <https://www.puppet.com/docs/puppet/5.5/release_notes.html> |
| 4 | 2015-04-08 | 2018-10-01 | 4.10.13 | 2018-12-19 | <https://github.com/puppetlabs/docs-archive/blob/main/puppet/4.10/release_notes.markdown> |
| 3 | 2012-09-28 | 2017-01-01 | 3.8.7 | 2016-04-25 | <https://github.com/puppetlabs/docs-archive/blob/main/puppet/3.8/release_notes.markdown> |

## Product details

- **addedAt**: 2023-07-09
- **category**: server-app
- **iconSlug**: puppet
- **permalink**: /puppet
- **versionCommand**: puppet --version
- **releasePolicyLink**: <https://help.puppet.com/core/8/Content/PuppetCore/platform_lifecycle.htm#PuppetCorelifecycle>
- **eolColumn**: Supported

### Alternate urls

- /puppet-osp
- /puppet-agent

### Identifiers

- **purl**: `pkg:github/puppetlabs/puppet`
- **repology**: puppet
- **cpe**: `cpe:/a:puppet:puppet`
- **cpe**: `cpe:2.3:a:puppet:puppet`

### Auto

- **methods**:
  - **git**: <https://github.com/puppetlabs/puppet.git>
