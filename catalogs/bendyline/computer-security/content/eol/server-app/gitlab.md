---
id: "eol-gitlab"
title: "GitLab end-of-life and support dates"
aliases:
  - "GitLab"
  - "gitlab"
eol:
  product: "gitlab"
  category: "server-app"
---

# GitLab end-of-life and support dates

> [GitLab](https://about.gitlab.com/) is a web-based DevOps lifecycle tool that provides a Git
> repository manager providing wiki, issue-tracking and continuous integration and deployment
> pipeline features, using an open-source license, developed by GitLab Inc.

GitLab has a [well-defined versioning policy](https://docs.gitlab.com/policy/maintenance/) based on Semantic Versioning.
New releases are made monthly on the [third Thursday][release-day]
and are announced on the [blog](https://about.gitlab.com/blog/).
You can subscribe to an [RSS Feed](https://about.gitlab.com/atom.xml) as well.
A [tool is available](https://gitlab-com.gitlab.io/cs-tools/gitlab-cs-tools/what-is-new-since/) to track new features since a given version.

GitLab is distributed as [two distinct flavors](https://about.gitlab.com/install/)
public Docker images on [DockerHub](https://hub.docker.com/u/gitlab) :

- [Community Edition (`CE`)](https://gitlab.com/gitlab-org/gitlab-foss) : [`gitlab/gitlab-ce`](https://hub.docker.com/r/gitlab/gitlab-ce/)
- [Enterprise Edition (`EE`)](https://about.gitlab.com/enterprise/) : [`gitlab/gitlab-ee`](https://hub.docker.com/r/gitlab/gitlab-ee/)

**Only the latest release is actively maintained.**
The previous two minor (monthly) releases get security fixes.
Critical bug fixes can rarely be backported based on [a set of criteria](https://docs.gitlab.com/policy/maintenance/#backporting-to-older-releases).

| Version Type | Description | Cadence |
| :--- | :--- | :--- |
| Major | For significant changes, or when any backward-incompatible changes are introduced to the public API. | Yearly. Subsequent major releases will be scheduled for [third Thursday][release-day] of May each year, by default. |
| Minor | For when new backward-compatible functionality is introduced to the public API, a minor feature is introduced, or when a set of smaller features is rolled out. | Monthly on [third Thursday][release-day]. Upcoming release dates can be seen [on this page](https://handbook.gitlab.com/handbook/engineering/releases/monthly-releases/#monthly-release-schedule). |
| Patch | For backward-compatible bug fixes that fix incorrect behavior. See GitLab's [Patch release](https://docs.gitlab.com/policy/maintenance/#patch-releases) definition. | Twice monthly, scheduled for the Wednesday the week before and the Wednesday the week after the monthly minor release. |


[release-day]: https://about.gitlab.com/blog/gitlab-release-date-change/ "Release Date Change"

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Maintenance Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 19.7 | 2026-12-17 | 2027-01-21 | 2027-03-18 | 19.7.0 | 2026-12-16 |  |
| 19.6 | 2026-11-19 | 2026-12-17 | 2027-02-18 | 19.6.4 | 2026-12-14 |  |
| 19.5 | 2026-10-15 | 2026-11-19 | 2027-01-21 | 19.5.11 | 2026-12-14 |  |
| 19.4 | 2026-09-17 | 2026-10-15 | 2026-12-17 | 19.4.13 | 2026-12-14 |  |
| 19.3 | 2026-08-20 | 2026-09-17 | 2026-11-19 | 19.3.10 | 2026-11-24 |  |
| 19.2 | 2026-07-16 | 2026-08-20 | 2026-10-15 | 19.2.11 | 2026-11-24 |  |
| 19.1 | 2026-06-18 | 2026-07-16 | 2026-09-17 | 19.1.11 | 2026-11-24 |  |
| 19.0 | 2026-05-21 | 2026-06-18 | 2026-08-20 | 19.0.12 | 2026-11-24 |  |
| 18.11 | 2026-04-16 | 2026-05-21 | 2026-07-16 | 18.11.15 | 2026-11-24 |  |
| 18.10 | 2026-03-19 | 2026-04-16 | 2026-06-18 | 18.10.8 | 2026-06-10 |  |
| 18.9 | 2026-02-19 | 2026-03-19 | 2026-05-21 | 18.9.8 | 2026-05-25 |  |
| 18.8 | 2026-01-15 | 2026-02-19 | 2026-04-16 | 18.8.11 | 2026-06-29 |  |
| 18.7 | 2025-12-18 | 2026-01-15 | 2026-03-19 | 18.7.7 | 2026-05-25 |  |
| 18.6 | 2025-11-20 | 2025-12-18 | 2026-02-19 | 18.6.8 | 2026-05-26 |  |
| 18.5 | 2025-10-16 | 2025-11-20 | 2026-01-15 | 18.5.7 | 2026-05-26 |  |
| 18.4 | 2025-09-18 | 2025-10-16 | 2025-12-18 | 18.4.6 | 2025-12-10 |  |
| 18.3 | 2025-08-21 | 2025-09-18 | 2025-11-20 | 18.3.6 | 2025-11-11 |  |
| 18.2 | 2025-07-16 | 2025-08-21 | 2025-10-16 | 18.2.8 | 2025-10-08 |  |
| 18.1 | 2025-06-18 | 2025-07-17 | 2025-09-18 | 18.1.6 | 2025-09-09 |  |
| 18.0 | 2025-05-14 | 2025-06-19 | 2025-08-21 | 18.0.6 | 2025-08-12 |  |
| 17.11 | 2025-04-16 | 2025-05-15 | 2025-07-17 | 17.11.7 | 2025-08-14 |  |
| 17.10 | 2025-03-19 | 2025-04-17 | 2025-06-19 | 17.10.8 | 2025-06-11 |  |
| 17.9 | 2025-02-19 | 2025-03-20 | 2025-05-15 | 17.9.8 | 2025-05-07 |  |
| 17.8 | 2025-01-15 | 2025-02-20 | 2025-04-17 | 17.8.7 | 2025-04-09 |  |
| 17.7 | 2024-12-18 | 2025-01-16 | 2025-03-20 | 17.7.7 | 2025-03-11 |  |
| 17.6 | 2024-11-20 | 2024-12-19 | 2025-02-20 | 17.6.5 | 2025-02-11 |  |
| 17.5 | 2024-10-16 | 2024-11-21 | 2025-01-16 | 17.5.5 | 2025-01-08 |  |
| 17.4 | 2024-09-18 | 2024-10-17 | 2024-12-19 | 17.4.6 | 2024-12-10 |  |
| 17.3 | 2024-08-14 | 2024-09-19 | 2024-11-21 | 17.3.7 | 2024-11-12 |  |
| 17.2 | 2024-07-17 | 2024-08-15 | 2024-10-17 | 17.2.9 | 2024-10-09 |  |
| 17.1 | 2024-06-19 | 2024-07-18 | 2024-09-19 | 17.1.8 | 2024-09-16 |  |
| 17.0 | 2024-05-15 | 2024-06-20 | 2024-08-15 | 17.0.8 | 2024-09-16 |  |
| 16.11 | 2024-04-17 | 2024-05-16 | 2024-07-18 | 16.11.10 | 2024-09-16 |  |
| 16.10 | 2024-03-20 | 2024-04-18 | 2024-06-20 | 16.10.10 | 2024-09-19 |  |
| 16.9 | 2024-02-14 | 2024-03-21 | 2024-05-16 | 16.9.11 | 2024-09-19 |  |
| 16.8 | 2024-01-17 | 2024-02-15 | 2024-04-18 | 16.8.10 | 2024-09-20 |  |
| 16.7 | 2023-12-20 | 2024-01-18 | 2024-03-21 | 16.7.10 | 2024-09-20 |  |
| 16.6 | 2023-11-15 | 2023-12-21 | 2024-02-15 | 16.6.10 | 2024-09-20 |  |
| 16.5 | 2023-10-20 | 2023-11-16 | 2024-01-18 | 16.5.10 | 2024-09-20 |  |
| 16.4 | 2023-09-21 | 2023-10-22 | 2023-12-21 | 16.4.7 | 2024-09-20 |  |
| 16.3 | 2023-08-21 | 2023-09-22 | 2023-11-16 | 16.3.9 | 2024-09-20 |  |
| 16.2 | 2023-07-21 | 2023-08-22 | 2023-10-22 | 16.2.11 | 2024-09-23 |  |
| 16.1 | 2023-06-21 | 2023-07-22 | 2023-09-22 | 16.1.8 | 2024-09-23 |  |
| 16.0 | 2023-05-18 | 2023-06-22 | 2023-08-22 | 16.0.10 | 2024-09-23 | None |
| 15.11 | 2023-04-21 | 2023-05-22 | 2023-07-22 | 15.11.13 | 2023-07-27 | None |
| 15.10 | 2023-03-21 | 2023-04-22 | 2023-06-22 | 15.10.8 | 2023-06-05 | None |
| 15.9 | 2023-02-21 | 2023-03-22 | 2023-05-22 | 15.9.8 | 2023-05-10 | None |
| 15.8 | 2023-01-20 | 2023-02-22 | 2023-04-22 | 15.8.6 | 2023-04-18 | None |
| 15.7 | 2022-12-21 | 2023-01-22 | 2023-03-22 | 15.7.9 | 2023-04-20 | None |
| 15.6 | 2022-11-21 | 2022-12-22 | 2023-02-22 | 15.6.8 | 2023-02-10 | None |
| 15.5 | 2022-10-21 | 2022-11-22 | 2023-01-22 | 15.5.9 | 2023-01-12 | None |
| 15.4 | 2022-09-21 | 2022-10-22 | 2022-12-22 | 15.4.6 | 2022-11-30 | None |
| 15.3 | 2022-08-19 | 2022-09-22 | 2022-11-22 | 15.3.5 | 2022-11-02 | None |
| 15.2 | 2022-07-21 | 2022-08-22 | 2022-10-22 | 15.2.5 | 2022-09-29 | None |
| 15.1 | 2022-06-21 | 2022-07-22 | 2022-09-22 | 15.1.6 | 2022-08-30 | None |
| 15.0 | 2022-05-20 | 2022-06-22 | 2022-08-22 | 15.0.5 | 2022-07-28 | None |
| 14.10 | 2022-04-21 | 2022-05-22 | 2022-07-22 | 14.10.5 | 2022-06-30 | None |
| 14.9 | 2022-03-21 | 2022-04-22 | 2022-06-22 | 14.9.5 | 2022-06-01 | None |
| 14.8 | 2022-02-21 | 2022-03-22 | 2022-05-22 | 14.8.6 | 2022-04-29 | None |
| 14.7 | 2022-01-21 | 2022-02-22 | 2022-04-22 | 14.7.7 | 2022-03-31 | None |
| 14.6 | 2021-12-21 | 2022-01-22 | 2022-03-22 | 14.6.7 | 2022-03-31 | None |
| 14.5 | 2021-11-19 | 2021-12-22 | 2022-02-22 | 14.5.4 | 2022-02-03 | None |
| 14.4 | 2021-10-21 | 2021-11-22 | 2022-01-22 | 14.4.5 | 2022-01-11 | None |
| 14.3 | 2021-09-21 | 2021-10-22 | 2021-12-22 | 14.3.6 | 2021-12-03 | None |
| 14.2 | 2021-08-20 | 2021-09-22 | 2021-11-22 | 14.2.7 | 2021-11-26 | None |
| 14.1 | 2021-07-21 | 2021-08-22 | 2021-10-22 | 14.1.8 | 2021-11-15 | None |
| 14.0 | 2021-06-21 | 2021-07-22 | 2021-09-22 | 14.0.12 | 2021-11-05 | None |
| 13.12 | 2021-05-21 | 2021-06-22 | 2021-08-22 | 13.12.15 | 2021-11-03 | None |
| 13.11 | 2021-04-21 | 2021-05-22 | 2021-07-22 | 13.11.7 | 2021-07-07 | None |
| 13.10 | 2021-03-18 | 2021-04-22 | 2021-06-22 | 13.10.5 | 2021-06-01 | None |

Changelog link template: `https://docs.gitlab.com/releases/{{ "__RELEASE_CYCLE__" | split: "." | first }}/gitlab-{{ "__RELEASE_CYCLE__" | replace: ".", "-" }}-released/`

## Product details

- **addedAt**: 2021-08-04
- **category**: server-app
- **tags**: gitlab
- **iconSlug**: gitlab
- **permalink**: /gitlab
- **versionCommand**: gitlab-rake gitlab\:env\:info
- **releasePolicyLink**: <https://docs.gitlab.com/policy/maintenance/>
- **eoasColumn**: true
- **eolColumn**: Maintenance Support

### Identifiers

- **repology**: gitlab
- **cpe**: `cpe:/a:gitlab:gitlab`
- **cpe**: `cpe:2.3:a:gitlab:gitlab`

### Auto

- **methods**:
  - gitlab_tags: gitlab-org/gitlab; **regex**: `^v?(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)-ee?$`
