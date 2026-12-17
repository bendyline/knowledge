---
id: "eol-looker"
title: "Looker end-of-life and support dates"
aliases:
  - "Looker"
  - "looker"
eol:
  product: "looker"
  category: "server-app"
---

# Looker end-of-life and support dates

> [Looker](https://cloud.google.com/looker) is a data exploration and business intelligence platform that
> offers a wide variety of tools for relational database work, business intelligence, and other
> related services. It operates as a part of Google Cloud Platform. It is available as both a
> managed service (Looker-hosted), and a [self-hosted](https://docs.cloud.google.com/looker/docs/looker-hosted-installation-steps)
> installation.

## Looker-hosted services

Looker publishes a [planned maintenance schedule][schedule] — during which your instance may be
temporarily unavailable for updates, server upgrades, or other system work. Upgrades are still
triggered by [reaching out to customer support][best-practices].
A new minor version is slowly rolled out over 2–3 weeks, and every release includes an "Expected
rollout start" and an "Expected final deployment and download available" date in the [Release
Highlights page](https://docs.looker.com/relnotes). No new releases nor deployments happen in the
month of December, which equates to 11 releases in a year.

## [Customer-hosted Looker][self-hosted] instances

When a new release is ready for installation, any Looker user listed as a Technical Contact gets an
email with a link to the latest update file (JAR format), release notes, and instructions on how to
install the update.

## [Extended support release][esr] program

ESR releases are quarterly instead of monthly and get 3 months of support. Issues deemed S1 and S2
will be patched back to the currently supported ESR releases. Participants in the ESR program are
required to pair production instances with staging instances. An ESR release is kept in
"ESR-staging" for a month, where it is considered "pre-stable".

## [Notifications][emails]

All users are able to opt in to release notes from the Account Settings section of Looker.
Additionally, anyone listed as a Technical Contact within a Looker instance (Admin →
General Settings) will receive release notifications.

A list of officially supported releases is [published](https://docs.cloud.google.com/looker/docs/officially-supported-releases)
as well, along with a ["Legacy feature schedule"][lfs] which provides a timeline that shows when
current legacy features have been or will be formally removed.

[self-hosted]: https://docs.cloud.google.com/looker/docs/managing-customer-hosted-deployment "Managing a customer-hosted deployment"
[esr]: https://docs.cloud.google.com/looker/docs/standard-extended-support-release-program-overview "Standard extended support release program overview"
[emails]: https://docs.cloud.google.com/looker/docs/release-deployment-emails "Release deployment emails"
[schedule]: https://docs.cloud.google.com/looker/docs/google-maintenance-policy-for-looker-hosted-services "Google maintenance policy for Looker-hosted services"
[best-practices]: https://docs.cloud.google.com/looker/docs/updating-your-looker-instance "Best Practices when Updating your Looker Instance"
[lfs]: https://docs.cloud.google.com/looker/docs/legacy-feature-schedule#legacy_feature_schedule "Legacy feature schedule"

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support Status | Changelog |
| --- | --- | --- | --- | --- |
| 26.24 | 2026-11-06 |  | 2027-02-28 | <https://docs.cloud.google.com/looker/docs/release-notes#November_06_2026> |
| 26.22 | 2026-10-22 |  | 2026-12-31 | <https://docs.cloud.google.com/looker/docs/release-notes#October_22_2026> |
| 26.20 | 2026-10-08 |  | 2026-12-31 | <https://docs.cloud.google.com/looker/docs/release-notes#October_08_2026> |
| 26.18 | 2026-09-17 | 2026-11-30 | 2027-02-28 | <https://docs.cloud.google.com/looker/docs/release-notes#September_17_2026> |
| 26.16 | 2026-09-04 |  | 2026-10-31 | <https://docs.cloud.google.com/looker/docs/release-notes#September_04_2026> |
| 26.14 | 2026-08-06 |  | 2026-10-31 | <https://docs.cloud.google.com/looker/docs/release-notes#August_06_2026> |
| 26.12 | 2026-07-09 | 2026-08-31 | 2026-11-30 | <https://docs.cloud.google.com/looker/docs/release-notes#July_09_2026> |
| 26.10 | 2026-06-04 |  | 2026-08-31 | <https://docs.cloud.google.com/looker/docs/release-notes#June_04_2026> |
| 26.8 | 2026-05-07 |  | 2026-07-31 | <https://docs.cloud.google.com/looker/docs/release-notes#May_07_2026> |
| 26.6 | 2026-03-25 | 2026-05-31 | 2026-08-31 | <https://docs.cloud.google.com/looker/docs/release-notes#March_25_2026> |
| 26.4 | 2026-03-05 |  | 2026-05-31 | <https://docs.cloud.google.com/looker/docs/release-notes#March_05_2026> |
| 26.2 | 2026-02-09 |  | 2026-04-30 | <https://docs.cloud.google.com/looker/docs/release-notes#February_09_2026> |
| 26.0 | 2026-01-08 | 2026-02-28 | 2026-06-30 | <https://docs.cloud.google.com/looker/docs/release-notes#January_08_2026> |
| 25.20 | 2025-11-05 |  | 2026-03-31 | <https://docs.cloud.google.com/looker/docs/release-notes#November_05_2025> |
| 25.18 | 2025-10-06 | 2025-11-30 | 2026-02-28 | <https://docs.cloud.google.com/looker/docs/release-notes#October_06_2025> |
| 25.16 | 2025-09-10 |  | 2025-12-31 | <https://docs.cloud.google.com/looker/docs/release-notes#September_10_2025> |
| 25.14 | 2025-08-13 |  | 2025-11-30 | <https://discuss.google.dev/t/looker-25-14-release-notes/254350> |
| 25.12 | 2025-07-24 | 2025-08-31 | 2025-11-30 | <https://discuss.google.dev/t/looker-25-12-release-notes/245841> |
| 25.10 | 2025-06-11 |  | 2025-09-30 | <https://docs.cloud.google.com/looker/docs/release-notes#June_11_2025> |
| 25.8 | 2025-05-14 |  | 2025-08-31 | <https://discuss.google.dev/t/looker-25-8-release-notes/189625> |
| 25.6 | 2025-04-09 | 2025-05-31 | 2025-08-31 | <https://discuss.google.dev/t/looker-25-6-release-notes/186433> |
| 25.4 | 2025-03-12 |  | 2025-06-30 | <https://discuss.google.dev/t/looker-25-4-release-notes/185240> |
| 25.2 | 2025-02-12 |  | 2025-05-31 | <https://discuss.google.dev/t/looker-25-2-release-notes/182687> |
| 25.0 | 2025-01-08 | 2025-02-28 | 2025-05-31 | <https://discuss.google.dev/t/looker-25-0-release-notes/178765/1> |
| 24.20 | 2024-11-30 |  | 2025-03-31 | <https://discuss.google.dev/t/looker-24-20-release-notes/172666/1> |
| 24.18 | 2024-10-31 | 2024-11-30 | 2025-02-28 | <https://docs.cloud.google.com/looker/docs/release-notes#October_09_2024> |
| 24.16 | 2024-09-11 |  | 2024-12-31 | <https://discuss.google.dev/t/looker-24-16-release-notes/166482> |
| 24.14 | 2024-08-14 |  | 2024-11-30 | <https://discuss.google.dev/t/looker-24-14-release-notes/163516> |
| 24.12 | 2024-07-10 | 2024-09-01 | 2024-11-30 | <https://discuss.google.dev/t/looker-24-12-release-notes/160239> |
| 24.10 | 2024-06-12 |  | 2024-09-30 | <https://discuss.google.dev/t/looker-24-10-release-notes/157366> |
| 24.8 | 2024-05-08 |  | 2024-08-31 | <https://discuss.google.dev/t/looker-24-8-release-notes/153970> |
| 24.6 | 2024-04-10 | 2024-06-01 | 2024-08-31 | <https://docs.cloud.google.com/looker/docs/release-notes#April_10_2024> |
| 24.4 | 2024-03-13 |  | 2024-06-30 | <https://docs.cloud.google.com/looker/docs/release-notes#March_13_2024> |
| 24.2 | 2024-02-14 |  | 2024-05-31 | <https://docs.cloud.google.com/looker/docs/release-notes#February_14_2024> |
| 24.0 | 2024-01-10 | 2024-03-01 | 2024-05-31 | <https://docs.cloud.google.com/looker/docs/release-notes#January_10_2024> |
| 23.20 | 2023-11-08 |  | 2024-03-31 | <https://docs.cloud.google.com/looker/docs/release-notes#November_08_2023> |
| 23.18 | 2023-10-11 | 2023-12-01 | 2024-02-28 | <https://docs.cloud.google.com/looker/docs/release-notes#October_11_2023> |
| 23.16 | 2023-09-13 |  | 2023-12-12 | <https://docs.cloud.google.com/looker/docs/release-notes#September_13_2023> |
| 23.14 | 2023-08-09 |  | 2023-11-08 | <https://docs.cloud.google.com/looker/docs/release-notes#August_09_2023> |
| 23.12 | 2023-07-12 | 2023-09-07 | 2023-11-30 | <https://docs.cloud.google.com/looker/docs/release-notes#July_12_2023> |
| 23.10 | 2023-06-14 |  | 2023-09-13 | <https://docs.cloud.google.com/looker/docs/release-notes#June_14_2023> |
| 23.8 | 2023-05-10 |  | 2023-08-09 | <https://docs.cloud.google.com/looker/docs/release-notes#May_10_2023> |
| 23.6 | 2023-04-14 | 2023-06-05 | 2023-08-31 | <https://docs.cloud.google.com/looker/docs/looker-23-changelog#236> |
| 23.4 | 2023-03-14 |  | 2023-06-13 | <https://docs.cloud.google.com/looker/docs/looker-23-changelog#234> |
| 23.2 | 2023-02-10 |  | 2023-05-09 | <https://docs.cloud.google.com/looker/docs/looker-23-changelog#232> |
| 23.0 | 2023-01-11 | 2023-03-07 | 2023-05-31 | <https://docs.cloud.google.com/looker/docs/looker-23-changelog#230> |
| 22.20 | 2022-11-14 |  | 2023-03-13 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2220> |
| 22.18 | 2022-10-17 | 2022-12-01 | 2023-02-28 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2218> |
| 22.16 | 2022-09-19 |  | 2022-12-18 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2216> |
| 22.14 | 2022-08-15 |  | 2022-11-14 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2214> |
| 22.12 | 2022-07-18 | 2022-09-01 | 2022-11-30 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2212> |
| 22.10 | 2022-06-13 |  | 2022-09-19 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#2210> |
| 22.8 | 2022-05-16 |  | 2022-08-15 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#228> |
| 22.6 | 2022-04-18 | 2022-06-01 | 2022-08-31 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#226> |
| 22.4 | 2022-03-14 |  | 2022-06-13 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#224> |
| 22.2 | 2022-02-15 |  | 2022-05-16 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#222> |
| 22.0 | 2022-01-18 | 2022-03-01 | 2022-05-31 | <https://docs.cloud.google.com/looker/docs/looker-22-changelog#220> |
| 21.20 | 2021-11-16 |  | 2022-03-15 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2120> |
| 21.18 | 2021-10-19 | 2021-12-01 | 2022-02-28 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2118> |
| 21.16 | 2021-09-14 |  | 2021-12-15 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2116> |
| 21.14 | 2021-08-16 |  | 2021-11-16 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2114> |
| 21.12 | 2021-07-15 | 2021-09-01 | 2021-11-30 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2112> |
| 21.10 | 2021-06-10 |  | 2021-09-14 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#2110> |
| 21.8 | 2021-05-13 |  | 2021-10-16 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#218> |
| 21.6 | 2021-04-15 | 2021-06-01 | 2021-08-31 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#216> |
| 21.4 | 2021-03-11 |  | 2021-06-10 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#214> |
| 21.0 | 2021-01-20 | 2021-03-01 | 2021-05-31 | <https://docs.cloud.google.com/looker/docs/looker-21-changelog#210> |
| 7.20 | 2020-11-15 |  | Yes | <https://docs.cloud.google.com/looker/docs/looker-7-changelog#720> |
| 7.18 | 2020-10-15 |  | Yes | <https://docs.cloud.google.com/looker/docs/looker-7-changelog#718> |
| 7.16 | 2020-09-17 |  | Yes | <https://docs.cloud.google.com/looker/docs/looker-7-changelog#716> |

## Product details

- **addedAt**: 2021-12-15
- **category**: server-app
- **tags**: google
- **iconSlug**: looker
- **permalink**: /looker
- **releasePolicyLink**: <https://docs.cloud.google.com/looker/docs/release-overview>
- **LTSLabel**: \<abbr title='Extended Support Release'\>ESR\</abbr\>
- **eolColumn**: Support Status
- **latestColumn**: false

### Identifiers

- **cpe**: `cpe:2.3:a:google:looker`

### Auto

- **methods**:
  - release_table: <https://cloud.google.com/looker/docs/officially-supported-releases>
    - **fields**:
      - **releaseCycle**: Looker release version
      - **eol**:
        - **column**: Standard release support period
        - **regex**: ^.+- (?P\<value\>\\w+ \\d\{4\})\$
      - **lts**: ESR staging period
  - **looker**: <https://cloud.google.com/feeds/looker-release-notes.xml>; **regex**: `Looker\s+(?P<version>\d+\.\d+)`; **template**: `{{version}}`
