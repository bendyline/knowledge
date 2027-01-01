---
id: "eol-nextcloud"
title: "Nextcloud end-of-life and support dates"
aliases:
  - "Nextcloud"
  - "nextcloud"
eol:
  product: "nextcloud"
  category: "server-app"
---

# Nextcloud end-of-life and support dates

> [Nextcloud](https://nextcloud.com/) is a suite of client-server software for creating and using file hosting services.
> It is enterprise-ready with comprehensive support options.
> It is licensed with Affero General Public License v3.0 (AGPL-v3.0).

## [Release Channels][channels]

| Channel | Use case |
| --- | --- |
| Production | Only available to [Nextcloud Enterprise][enterprise] customers |
| [Stable][stable] | Latest feature releases ready for most users at minimal risk. Rollouts are staged, making releases incrementally available to all users over time |
| [Beta][beta] | A short-term-stable point to report bugs against. Around big releases the Beta channel delivers the new major version. |
| Daily | Daily builds are meant to reproduce bugs as well as to enable testers to follow the development of the next major version. |

## Upgrades

Skipping major versions when upgrading and downgrading to older versions is not supported.
If you went via ‘beta’ to 14.0.0rc4 and stable is on 13.0.5,
you have to wait until 14.0.0 or later is in stable until a new update will become available.

The safest way to upgrade is to always update to the latest minor release before upgrading to a new version.
The Nextcloud updater does this automatically whenever possible.

## Cadence

Nextcloud makes new versions incrementally available to user installations in the Stable channel.
When a major new version comes out, the project waits for one week,
and only when no problems are found the roll-out is started in steps of about 20% of the user base per week.
If you maintain several servers, this means some get it sooner than others.

If an issue is found that was not caught during pre-release testing, the roll-out might be delayed.
As a result, new releases are typically only available in the stable channel after the first minor release.
Users can always upgrade sooner by choosing the beta channel, which typically tracks stable releases immediately after publishing.

[stable]: https://nextcloud.com/install/
[enterprise]: https://nextcloud.com/enterprise/ "Nextcloud Enterprise"
[beta]: https://download.nextcloud.com/server/prereleases/ "Beta releases"
[channels]: https://nextcloud.com/blog/nextcloud-release-channels-and-how-to-track-them/

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 35 | 2026-09-16 | 2027-09-30 | 35.0.4 | 2026-12-10 | <https://nextcloud.com/changelog/#latest35> |
| 34 | 2026-06-09 | 2027-06-30 | 34.0.7 | 2026-12-10 | <https://nextcloud.com/changelog/#latest34> |
| 33 | 2026-02-18 | 2027-02-28 | 33.0.12 | 2026-12-10 | <https://nextcloud.com/changelog/#latest33> |
| 32 | 2025-09-27 | 2026-09-30 | 32.0.15 | 2026-09-10 | <https://nextcloud.com/changelog/#latest32> |
| 31 | 2025-02-25 | 2026-02-28 | 31.0.14 | 2026-02-12 | <https://nextcloud.com/changelog/#latest31> |
| 30 | 2024-09-11 | 2025-10-31 | 30.0.17 | 2025-10-23 | <https://nextcloud.com/changelog/#latest30> |
| 29 | 2024-04-24 | 2025-04-30 | 29.0.16 | 2025-04-17 | <https://nextcloud.com/changelog/#latest29> |
| 28 | 2023-12-12 | 2024-12-31 | 28.0.14 | 2024-12-12 | <https://nextcloud.com/changelog/#latest28> |
| 27 | 2023-06-13 | 2024-06-30 | 27.1.11 | 2024-06-25 | <https://nextcloud.com/changelog/#latest27> |
| 26 | 2023-03-21 | 2024-03-31 | 26.0.13 | 2024-03-28 | <https://nextcloud.com/changelog/#latest26> |
| 25 | 2022-10-19 | 2023-10-31 | 25.0.13 | 2023-10-26 | <https://nextcloud.com/changelog/#latest25> |
| 24 | 2022-05-03 | 2023-04-30 | 24.0.12 | 2023-04-19 | <https://nextcloud.com/changelog/#latest24> |
| 23 | 2021-11-30 | 2022-12-31 | 23.0.12 | 2022-12-08 | <https://nextcloud.com/changelog/#latest23> |
| 22 | 2021-07-06 | 2022-07-31 | 22.2.10 | 2022-07-18 | <https://nextcloud.com/changelog/#latest22> |
| 21 | 2021-02-22 | 2022-02-28 | 21.0.9 | 2022-02-15 | <https://nextcloud.com/changelog/#latest21> |
| 20 | 2020-10-03 | 2021-11-30 | 20.0.14 | 2021-11-11 | <https://nextcloud.com/changelog/#latest20> |
| 19 | 2020-06-03 | 2021-06-30 | 19.0.13 | 2021-07-01 | <https://nextcloud.com/changelog/#latest19> |
| 18 | 2020-01-16 | 2021-01-31 | 18.0.14 | 2021-01-25 | <https://nextcloud.com/changelog/#latest18> |
| 17 | 2019-09-30 | 2020-10-31 | 17.0.10 | 2020-10-08 | <https://nextcloud.com/changelog/#latest17> |
| 16 | 2019-04-25 | 2020-06-30 | 16.0.11 | 2020-06-04 | <https://nextcloud.com/changelog/#latest16> |
| 15 | 2018-12-10 | 2019-12-31 | 15.0.14 | 2019-12-19 | <https://nextcloud.com/changelog/#latest15> |
| 14 | 2018-09-10 | 2019-09-30 | 14.0.14 | 2019-08-14 | <https://nextcloud.com/changelog/#latest14> |
| 13 | 2018-02-06 | 2019-02-28 | 13.0.12 | 2019-02-27 | <https://nextcloud.com/changelog/#latest13> |
| 12 | 2017-05-22 | 2018-11-30 | 12.0.13 | 2018-11-22 | <https://nextcloud.com/changelog/#latest12> |
| 11 | 2016-12-13 | 2018-03-31 | 11.0.8 | 2018-03-13 | <https://nextcloud.com/changelog/#latest11> |
| 10 | 2016-08-25 | 2017-08-31 | 10.0.6 | 2017-08-06 | <https://nextcloud.com/changelog/#latest10> |
| 9 | 2016-08-03 | 2017-08-31 | 9.1.3 | 2016-12-12 | <https://nextcloud.com/changelog/#latest9> |

Changelog link template: `https://nextcloud.com/changelog/#latest__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2022-07-27
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: nextcloud
- **permalink**: /nextcloud
- **versionCommand**: su -m www -c 'php \$WEBROOT/occ config\:system\:get version'
- **releasePolicyLink**: <https://github.com/nextcloud/server/wiki/Maintenance-and-Release-Schedule>

### Identifiers

- **purl**: `pkg:github/nextcloud/server`
- **cpe**: `cpe:2.3:a:nextcloud:nextcloud_server`

### Auto

- **methods**:
  - **git**: <https://github.com/nextcloud/server.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
  - release_table: <https://github.com/nextcloud/server/wiki/Maintenance-and-Release-Schedule>
    - **fields**:
      - **releaseCycle**: Version code
      - **releaseDate**: Release date
      - **eol**: End of life
