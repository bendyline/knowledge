---
id: "eol-ubuntu"
title: "Ubuntu end-of-life and support dates"
aliases:
  - "Ubuntu"
  - "ubuntu"
  - "ubuntu-linux"
eol:
  product: "ubuntu"
  category: "os"
---

# Ubuntu end-of-life and support dates

> [Ubuntu](https://ubuntu.com) is a free and open-source Linux distribution based on Debian.
> Ubuntu is officially released in three editions: Desktop, Server, and Core (for IoT devices and robots).

## Release Cadence

Releases of Ubuntu get a development codename ("Breezy Badger") and are versioned by the year and month of delivery —
for example, Ubuntu 17.10 was released in October 2017.
LTS or "Long-Term Support" releases are published every two years in April.
Every six months between LTS versions, Canonical publishes an interim release of Ubuntu.
See [this link](https://ubuntu.com/about/release-cycle) for more details on the Ubuntu Release Cycle.

## Support Lifecycle

LTS releases are in "General Support" for 5 years and "Expanded Security Maintenance" (see below) for an additional 5 years.
Ubuntu breaks General Support into "Hardware and Maintenance updates" (2 years) followed by "Maintenance Updates" for another 3 years[^5].
Interim releases (non-LTS) are supported for 9 months.
Packages in `main` and `restricted` are supported for 5 years in long-term support (LTS) releases.
Ubuntu [Flavors](https://ubuntu.com/desktop/flavors) generally support their packages for 3 years in LTS releases but there are exceptions.

During the lifetime of an Ubuntu release, Canonical provides security maintenance.
Basic Security Maintenance covers binary packages that reside in the `main` and `restricted` components of the Ubuntu archive,
typically for a period of 5 years from LTS release.

Packages in `universe` are expected to be community-supported on a best-effort basis during the LTS phase,
but in practice, security-updates are only released to pro subscriptions.

Expanded Security Maintenance (ESM) provides security updates on Ubuntu LTS releases for an additional 5 years.
It is available with the [Ubuntu Pro](https://ubuntu.com/pro) subscription
or a [Free subscription for personal use](https://ubuntu.com/blog/ubuntu-pro-beta-release)[^4].

Ubuntu Pro offers security fixes for critical, high, and selected medium CVEs in the `main` and `universe` repositories.
Ubuntu Pro (Infra-only)[^1] only guarantees security fixes for packages in the `main` repository.

Canonical also offers [Ubuntu Legacy Support](https://ubuntu.com/blog/canonical-expands-total-coverage-for-ubuntu-lts-releases-to-15-years-with-legacy-add-on),
to extend the support of Ubuntu LTS releases from 14.04 by another 5 years beyond Expanded Security Maintenance (ESM),
for a total of 15 years.
This offer is only available for Ubuntu Pro paying customers.

## Support Comparison

| Feature/Plan | Ubuntu LTS | Ubuntu Pro (Infra-Only) [^1] | Ubuntu Pro | Legacy Support |
| --- | --- | --- | --- | --- |
| Main repository | 5 years | 10 years | 10 years | 15 years |
| Restricted repository | 5 years | 10 years[^2] | 10 years [^2] | 15 years[^7] |
| Universe repository | Best Effort[^6] | Best Effort | 10 years | 15 years[^7] |
| Phone/Ticket Support | No | Yes | Yes | Yes |
| Kernel Live Patching | No | Yes | Yes | Yes |
| [Security Certifications and Hardening](https://ubuntu.com/security/security-standards)[^3] | No | Yes | Yes | Yes |
| [Ubuntu Landscape](https://ubuntu.com/landscape) | No | Yes | Yes | No[^8] |

For package-specific support details, the following commands are available:

- `ubuntu-security-status` command (`ubuntu-support-status` on versions before `20.04`) for non-ESM.
- [`pro security-status`](https://manpages.ubuntu.com/manpages/resolute/man1/ubuntu-advantage.1.html) for ESM.

---

[^1]: Previously known as Ubuntu Advantage.

[^2]: The restricted repository isn't explicitly listed in the Ubuntu Pro list of supported repositories, but it is likely supported.

[^3]: This includes NIST-certified FIPS crypto-modules, USG hardening with CIS and DISA-STIG profiles, and Common Criteria EAL2.

[^4]: Anyone can use Ubuntu Pro for free on up to 5 machines, or 50 if you are an official Ubuntu Community member.

[^5]: The difference between these two is unclear, and not explained.

[^6]: While promised, Canonical doesn't seem to be backporting any security-fixes in the universe repository to users without a Pro subscription.

[^7]: The announcement for Legacy Support does not clarify which repositories are supported, so this is an estimate.

[^8]: [Ubuntu Landscape](https://ubuntu.com/landscape/docs/explanation/landscape/self-hosted-landscape/) can manage all versions of Ubuntu above 16.04, and Legacy Support currently covers 14.04 and 16.04.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | LTS | Hardware & Maintenance | Maintenance & Security Support | Expanded Security Maintenance | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 26.10 | Stonking Stingray | 2026-10-15 |  | 2027-07-15 | 2027-07-15 |  | 26.10 | 2026-10-15 |  |
| 26.04 | Resolute Raccoon | 2026-04-23 | Yes | 2031-05-29 | 2031-05-29 | 2036-04-23 | 26.04.1 | 2026-08-31 |  |
| 25.10 | Questing Quokka | 2025-10-09 |  | 2026-07-09 | 2026-07-09 |  | 25.10 | 2025-10-09 |  |
| 25.04 | Plucky Puffin | 2025-04-17 |  | 2026-01-15 | 2026-01-15 |  | 25.04 | 2025-04-17 |  |
| 24.10 | Oracular Oriole | 2024-10-10 |  | 2025-07-10 | 2025-07-10 |  | 24.10 | 2024-10-10 |  |
| 24.04 | Noble Numbat | 2024-04-25 | Yes | 2029-05-31 | 2029-05-31 | 2034-04-25 | 24.04.5 | 2026-09-30 |  |
| 23.10 | Mantic Minotaur | 2023-10-12 |  | 2024-07-12 | 2024-07-12 |  | 23.10 | 2023-10-12 |  |
| 23.04 | Lunar Lobster | 2023-04-20 |  | 2024-01-20 | 2024-01-20 |  | 23.04 | 2023-04-20 |  |
| 22.10 | Kinetic Kudu | 2022-10-20 |  | 2023-07-20 | 2023-07-20 |  | 22.10 | 2022-10-20 |  |
| 22.04 | Jammy Jellyfish | 2022-04-21 | Yes | 2024-09-30 | 2027-06-01 | 2032-04-21 | 22.04.5 | 2024-09-12 |  |
| 21.10 | Impish Indri | 2021-10-14 |  | 2022-07-14 | 2022-07-14 |  | 21.10 | 2021-10-14 |  |
| 21.04 | Hirsute Hippo | 2021-04-22 |  | 2022-01-20 | 2022-01-20 |  | 21.04 | 2021-04-22 |  |
| 20.10 | Groovy Gorilla | 2020-10-22 |  | 2021-07-22 | 2021-07-22 |  | 20.10 | 2020-10-22 |  |
| 20.04 | Focal Fossa | 2020-04-23 | Yes | 2022-10-01 | 2025-05-31 | 2030-04-23 | 20.04.6 | 2023-03-23 |  |
| 19.10 | Eoan Ermine | 2019-10-17 |  | 2020-07-06 | 2020-07-06 |  | 19.10 | 2019-10-17 |  |
| 19.04 | Disco Dingo | 2019-04-18 |  | 2020-01-23 | 2020-01-23 |  | 19.04 | 2019-04-18 |  |
| 18.10 | Cosmic Cuttlefish | 2018-10-18 |  | 2019-07-18 | 2019-07-18 |  | 18.10 | 2018-10-18 |  |
| 18.04 | Bionic Beaver | 2018-04-26 | Yes | 2023-05-31 | 2023-05-31 | 2028-04-26 | 18.04.6 | 2021-09-17 |  |
| 17.10 | Artful Aardvark | 2017-10-19 |  | 2018-07-19 | 2018-07-19 |  | 17.10 | 2017-10-19 |  |
| 17.04 | Zesty Zapus | 2017-04-13 |  | 2018-01-13 | 2018-01-13 |  | 17.04 | 2017-04-13 |  |
| 16.10 | Yakkety Yak | 2016-10-13 |  | 2017-07-20 | 2017-07-20 |  | 16.10 | 2016-10-13 |  |
| 16.04 | Xenial Xerus | 2016-04-21 | Yes | 2021-04-02 | 2021-04-02 | 2026-04-02 | 16.04.7 | 2020-08-13 |  |
| 15.10 | Wily Werewolf | 2015-10-22 |  | 2016-07-28 | 2016-07-28 |  | 15.10 | 2015-10-22 |  |
| 15.04 | Vivid Vervet | 2015-04-23 |  | 2016-02-04 | 2016-02-04 |  | 15.04 | 2015-04-23 |  |
| 14.10 | Utopic Unicorn | 2014-10-23 |  | 2015-07-23 | 2015-07-23 |  | 14.10 | 2014-10-23 |  |
| 14.04 | Trusty Tahr | 2014-04-17 | Yes | 2019-04-02 | 2019-04-02 | 2024-04-02 | 14.04.6 | 2019-03-07 |  |
| 13.10 | Saucy Salamander | 2013-10-17 |  | 2014-07-17 | 2014-07-17 |  | 13.10 | 2013-10-17 |  |
| 13.04 | Raring Ringtail | 2013-04-25 |  | 2014-01-27 | 2014-01-27 |  | 13.04 | 2013-04-25 |  |
| 12.10 | Quantal Quetzal | 2012-10-18 |  | 2014-05-16 | 2014-05-16 |  | 12.10 | 2012-10-18 |  |
| 12.04 | Precise Pangolin | 2012-04-26 | Yes | 2017-04-28 | 2017-04-28 | 2019-04-26 | 12.04.5 | 2014-08-07 |  |
| 11.10 | Oneiric Ocelot | 2011-10-13 |  | 2013-05-09 | 2013-05-09 |  | 11.10 | 2011-10-13 |  |
| 11.04 | Natty Narwhal | 2011-04-28 |  | 2012-10-28 | 2012-10-28 |  | 11.04 | 2011-04-28 |  |
| 10.10 | Maverick Meerkat | 2010-10-10 |  | 2012-04-10 | 2012-04-10 |  | 10.10 | 2010-10-10 |  |
| 10.04 | Lucid Lynx | 2010-04-29 | Yes | 2013-05-09 | 2013-05-09 |  | 10.04.4 | 2012-02-16 |  |
| 9.10 | Karmic Koala | 2009-10-29 |  | 2011-04-30 | 2011-04-30 |  | 9.10 | 2009-10-29 |  |
| 9.04 | Jaunty Jackalope | 2009-04-23 |  | 2010-10-23 | 2010-10-23 |  | 9.04 | 2009-04-23 |  |
| 8.10 | Intrepid Ibex | 2008-10-30 |  | 2010-04-30 | 2010-04-30 |  | 8.10 | 2008-10-30 | None |
| 8.04 | Hardy Heron | 2008-04-24 | Yes | 2013-05-09 | 2013-05-09 |  | 8.04.4 | 2010-01-28 | None |
| 7.10 | Gutsy Gibbon | 2007-10-18 |  | 2009-04-18 | 2009-04-18 |  | 7.10 | 2007-10-18 |  |
| 7.04 | Feisty Fawn | 2007-04-19 |  | 2008-10-19 | 2008-10-19 |  | 7.04 | 2007-04-19 | None |
| 6.10 | Edgy Eft | 2006-10-26 |  | 2006-10-26 | 2008-04-26 |  | 6.10 | 2006-10-26 | None |
| 6.06 | Dapper Drake | 2006-06-01 | Yes | 2011-06-01 | 2011-06-01 |  | 6.06.2 | 2008-01-21 | None |
| 5.10 | Breezy Badger | 2005-10-12 |  | 2007-04-13 | 2007-04-13 |  | 5.10 | 2005-10-12 | None |
| 5.04 | Hoary Hedgehog | 2005-04-08 |  | 2006-10-31 | 2006-10-31 |  | 5.04 | 2005-04-08 | None |
| 4.10 | Warty Warthog | 2004-10-26 |  | 2004-10-26 | 2006-04-30 |  | 4.10 | 2004-10-26 | None |

Changelog link template: `https://wiki.ubuntu.com/{{"__CODENAME__"|replace:' ',''}}/ReleaseNotes/`

## Product details

- **addedAt**: 2019-05-27
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: ubuntu
- **permalink**: /ubuntu
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://ubuntu.com/project/docs/release-team/list-of-releases/>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ '\_\_CODENAME\_\_'
- **eoasColumn**: Hardware & Maintenance
- **eolColumn**: Maintenance & Security Support
- **eoesColumn**: Expanded Security Maintenance

### Alternate urls

- /ubuntu-linux

### Auto

- **methods**:
  - version_table: <https://ubuntu.com/project/docs/release-team/list-of-releases/>; name_column: Version; date_column: Release; **regex**: ^Ubuntu (?P\<version\>\\d+\\.\\d+(?:\\.\\d+)?)(?: LTS)?\$; **template**: `{{version}}`
  - release_table: <https://ubuntu.com/project/docs/release-team/list-of-releases/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^Ubuntu (?P\<value\>\\d+\\.\\d+)(?: LTS)?\$
      - **codename**:
        - **column**: Code name
        - **regex**: ^(?P\<value\>\\w+\\ \\w+).\*\$
      - **releaseDate**: Release
  - **declare**: null
    - **releases**:
      - **name**: 10.04; **releaseDate**: 2010-04-29

### Identifiers

- **cpe**: `cpe:2.3:o:canonical:ubuntu_linux`
- **cpe**: `cpe:/o:canonical:ubuntu_linux`
