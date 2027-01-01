---
id: "eol-mattermost"
title: "Mattermost end-of-life and support dates"
aliases:
  - "Mattermost"
  - "mattermost"
eol:
  product: "mattermost"
  category: "server-app"
---

# Mattermost end-of-life and support dates

> [Mattermost](https://mattermost.com/) is an [open-core](https://isitreallyfoss.com/projects/mattermost/), self-hostable online chat service with
> file sharing, search, and integrations. It is designed as an internal chat for organizations and
> companies.

Mattermost backports high-severity or high-impact security fixes to the previous three monthly
releases and to supported [extended support releases (ESR)](https://docs.mattermost.com/upgrade/extended-support-release).
A new ESR release is made when a significant number of new features and improvements have been added
to the product and have had enough time to stabilize. A new ESR is released twice a year in
February and August. ESR releases are supported for nine months.

Mattermost's self-hosted offering is distributed in the following [editions](https://docs.mattermost.com/product-overview/editions-and-offerings):

1. **Enterprise** is the primary commercial offering. It comes with 24x7 support.
1. **Enterprise Advanced** is same as the Enterprise Edition, but with a few extra compliance features.
1. **Entry** is the limited free but commercial offering. It is Community supported.
1. **Professional** is similar to Enterprise, but with a lower tier of support. It doesn't have features targeted at large(>250 user) organizations,
   such as high-scalability, air-gapped deployments, Kanban, and Microsoft Teams integration.
1. **Team** is the limited open-source offering: The AGPL source code is built and distributed as MIT licensed binaries.
   This is also offered via GitLab in the GitLab Omnibus package.

This page tracks only the self-hosted offerings as listed above. Mattermost Cloud has different [security guarantees](https://docs.mattermost.com/product-overview/cloud-subscriptions#who-is-responsible-for-server-maintenance-and-upgrades) and is not tracked here.

{: .warning }
> Mattermost announced [Major Changes in Free Offerings](https://forum.mattermost.com/t/mattermost-v11-changes-in-free-offerings/25126) from v11
> 
> - Entry edition (earlier Free) now supports a maximum of 50 users, and a 10000 message history.
> - Team Edition is now limited to a maximum of 250 users.
> - GitLab SSO is removed from the Team edition.
> - GitLab Mattermost, which relied on GitLab SSO+Team edition is getting deprecated. Mattermost v10.11 ESR will continue to receive security and maintenance updates
> in the [Gitlab Omnibus from Mattermost through August 2026](https://forum.mattermost.com/t/how-long-will-mattermost-be-bundled-in-omnibus-gitlab/25298/2).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 12.2 | 2026-12-16 |  | 2027-03-15 | 12.2.1 | 2026-12-16 | <https://docs.mattermost.com/upgrade/version-archive> |
| 12.1 | 2026-11-16 |  | 2027-02-15 | 12.1.2 | 2026-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |
| 12.0 | 2026-10-16 |  | 2027-01-15 | 12.0.4 | 2026-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.11 | 2026-09-16 |  | 2026-12-15 | 11.11.6 | 2026-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.10 | 2026-08-14 |  | 2026-11-15 | 11.10.5 | 2026-11-05 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.9 | 2026-07-16 |  | 2026-10-15 | 11.9.2 | 2026-09-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.8 | 2026-06-16 |  | 2026-09-15 | 11.8.5 | 2026-08-13 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.7 | 2026-05-15 |  | 2027-05-15 | 11.7.18 | 2026-12-24 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.6 | 2026-04-16 |  | 2026-07-15 | 11.6.6 | 2026-06-26 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.5 | 2026-03-16 |  | 2026-06-15 | 11.5.7 | 2026-05-27 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.4 | 2026-02-16 |  | 2026-05-15 | 11.4.5 | 2026-04-22 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.3 | 2026-01-16 |  | 2026-04-15 | 11.3.3 | 2026-03-16 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.2 | 2025-12-16 |  | 2026-03-15 | 11.2.4 | 2026-02-20 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.1 | 2025-11-14 |  | 2026-02-15 | 11.1.3 | 2026-01-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 11.0 | 2025-10-16 |  | 2026-01-15 | 11.0.7 | 2025-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.12 | 2025-09-16 |  | 2025-12-15 | 10.12.4 | 2025-11-21 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.11 | 2025-08-15 |  | 2026-08-15 | 10.11.27 | 2026-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.10 | 2025-07-16 |  | 2025-10-15 | 10.10.3 | 2025-09-16 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.9 | 2025-06-16 |  | 2025-09-15 | 10.9.5 | 2025-08-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.8 | 2025-05-16 |  | 2025-08-15 | 10.8.4 | 2025-07-22 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.7 | 2025-04-16 |  | 2025-07-15 | 10.7.4 | 2025-06-18 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.6 | 2025-03-16 |  | 2025-06-15 | 10.6.6 | 2025-05-21 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.5 | 2025-02-16 | Yes | 2025-11-15 | 10.5.14 | 2025-10-30 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.4 | 2025-01-16 |  | 2025-04-15 | 10.4.5 | 2025-04-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.3 | 2024-12-16 |  | 2025-03-15 | 10.3.4 | 2025-02-19 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.2 | 2024-11-15 |  | 2025-02-15 | 10.2.3 | 2025-01-22 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.1 | 2024-10-16 |  | 2025-01-15 | 10.1.7 | 2025-01-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 10.0 | 2024-09-16 |  | 2024-12-15 | 10.0.4 | 2024-12-10 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.11 | 2024-08-02 | Yes | 2025-05-15 | 9.11.18 | 2025-07-22 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.10 | 2024-06-28 |  | 2024-10-15 | 9.10.3 | 2024-09-26 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.9 | 2024-05-31 |  | 2024-09-15 | 9.9.3 | 2024-08-27 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.8 | 2024-05-03 |  | 2024-08-15 | 9.8.3 | 2024-07-22 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.7 | 2024-04-03 |  | 2024-07-15 | 9.7.6 | 2024-07-02 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.6 | 2024-03-01 |  | 2024-06-15 | 9.6.3 | 2024-06-03 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.5 | 2024-02-02 |  | 2024-11-15 | 9.5.14 | 2025-05-09 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.4 | 2024-01-08 |  | 2024-04-15 | 9.4.5 | 2024-03-26 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.3 | 2023-12-05 |  | 2024-03-15 | 9.3.3 | 2024-03-06 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.2 | 2023-11-06 |  | 2024-02-15 | 9.2.6 | 2024-02-14 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.1 | 2023-10-13 |  | 2024-01-15 | 9.1.5 | 2024-01-09 | <https://docs.mattermost.com/upgrade/version-archive> |
| 9.0 | 2023-09-14 |  | 2023-12-15 | 9.0.5 | 2023-11-29 | <https://docs.mattermost.com/upgrade/version-archive> |
| 8.1 | 2023-08-10 | Yes | 2024-05-15 | 8.1.13 | 2024-04-25 | <https://docs.mattermost.com/upgrade/version-archive> |
| 8.0 | 2023-07-09 |  | 2023-10-15 | 8.0.4 | 2023-10-06 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.10 | 2023-04-12 |  | 2023-08-15 | 7.10.5 | 2023-07-26 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.9 | 2023-03-14 |  | 2023-07-15 | 7.9.6 | 2023-07-12 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.8 | 2023-02-14 | Yes | 2023-11-15 | 7.8.15 | 2023-11-13 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.7 | 2023-01-13 |  | 2023-04-15 | 7.7.4 | 2023-04-12 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.5 | 2022-11-09 | Yes | 2023-02-15 | 7.5.2 | 2022-12-21 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.4 | 2022-10-12 |  | 2023-01-15 | 7.4.1 | 2022-12-21 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.3 | 2022-09-14 |  | 2022-12-15 | 7.3.1 | 2022-10-14 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.2 | 2022-08-11 |  | 2022-11-15 | 7.2.1 | 2022-10-13 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.1 | 2022-07-13 | Yes | 2023-05-15 | 7.1.9 | 2023-04-27 | <https://docs.mattermost.com/upgrade/version-archive> |
| 7.0 | 2022-06-13 |  | 2022-09-15 | 7.0.2 | 2022-08-23 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.7 | 2022-05-11 |  | 2022-08-15 | 6.7.2 | 2022-06-15 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.6 | 2022-04-07 |  | 2022-07-15 | 6.6.2 | 2022-06-13 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.5 | 2022-03-11 |  | 2022-06-15 | 6.5.2 | 2022-06-13 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.4 | 2022-02-15 |  | 2022-05-15 | 6.4.3 | 2022-04-28 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.3 | 2022-01-13 | Yes | 2022-10-15 | 6.3.10 | 2022-08-23 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.2 | 2021-12-13 |  | 2022-03-15 | 6.2.5 | 2022-03-10 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.1 | 2021-11-11 |  | 2022-02-15 | 6.1.3 | 2022-02-03 | <https://docs.mattermost.com/upgrade/version-archive> |
| 6.0 | 2021-10-08 |  | 2022-01-15 | 6.0.4 | 2021-12-17 | <https://docs.mattermost.com/upgrade/version-archive> |

Changelog link template: `https://docs.mattermost.com/upgrade/version-archive`

## Product details

- **addedAt**: 2022-10-22
- **category**: server-app
- **iconSlug**: mattermost
- **permalink**: /mattermost
- **versionCommand**: sudo -u mattermost /opt/mattermost/bin/mattermost version
- **releasePolicyLink**: <https://docs.mattermost.com/about/release-policy>
- **LTSLabel**: \<abbr title='Extended Support Release'\>ESR\</abbr\>

### Auto

- **methods**:
  - github_releases: mattermost/mattermost-server
  - release_table: <https://docs.mattermost.com/about/mattermost-server-releases.html>; render_javascript: true; render_javascript_wait_for: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^v(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Released on
      - **eol**:
        - **column**: Support ends
        - **regex**: `^(?P<value>\d+\-\d+-\d+).*$`

### Identifiers

- **purl**: `pkg:github/mattermost/mattermost-server`
- **repology**: mattermost
- **cpe**: `cpe:2.3:a:mattermost:mattermost_server`
