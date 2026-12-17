---
id: "eol-postmarketos"
title: "postmarketOS end-of-life and support dates"
aliases:
  - "postmarketOS"
  - "postmarketos"
eol:
  product: "postmarketos"
  category: "os"
---

# postmarketOS end-of-life and support dates

> [postmarketOS](https://postmarketos.org/) extends Alpine Linux
> to run on smartphones and other mobile devices.

{: .warning }
> postmarketOS was [renamed to Nura](https://nura.eco/blog/2026/09/27/nura-rename/) in September 2026.
> This page is no longer updated, see [Nura](/nura) for current releases.

Releases are created roughly every six months, following the release cycle of Alpine Linux.
The release branches receive security updates as necessary (from both Alpine and postmarketOS).
postmarketOS also provides service packs for the latest release to ship fixes and feature updates.

An old release becomes EOL one month after the next release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Changelog |
| --- | --- | --- | --- |
| 26.06 | 2026-06-21 | 2027-01-31 | <https://postmarketos.org/blog/2026/06/21/v26.06-release/> |
| 25.12 | 2025-12-23 | 2026-07-31 | <https://postmarketos.org/blog/2025/12/23/v25.12-release/> |
| 25.06 | 2025-06-22 | 2026-01-23 | <https://postmarketos.org/blog/2025/06/22/v25.06-release/> |
| 24.12 | 2024-12-23 | 2025-07-23 | <https://postmarketos.org/blog/2024/12/23/v24.12-release/> |
| 24.06 | 2024-06-16 | 2025-01-23 | <https://postmarketos.org/blog/2024/06/16/v24.06-release/> |
| 23.12 | 2023-12-18 | 2024-07-16 | <https://postmarketos.org/blog/2023/12/18/v23.12-release/> |
| 23.06 | 2023-06-07 | 2024-01-18 | <https://postmarketos.org/blog/2023/06/07/v23.06-release/> |
| 22.12 | 2022-12-18 | 2023-07-07 | <https://postmarketos.org/blog/2022/12/18/v22.12-release/> |
| 22.06 | 2022-06-12 | 2023-01-18 | <https://postmarketos.org/blog/2022/06/12/v22.06-release/> |
| 21.12 | 2021-12-29 | 2022-07-12 | <https://postmarketos.org/blog/2021/12/29/v21.12-release/> |
| 21.06 | 2021-07-04 | 2022-01-29 | <https://postmarketos.org/blog/2021/07/04/v21.06-release/> |
| 21.03 | 2021-03-31 | 2021-08-04 | <https://postmarketos.org/blog/2021/03/31/v21.03-release/> |
| 20.05 | 2020-05-31 | 2021-04-30 | <https://postmarketos.org/blog/2020/05/31/three-years/#stable-release-channel> |

## Product details

- **addedAt**: 2024-04-10
- **category**: os
- **tags**: discontinued linux-distribution
- **permalink**: /postmarketos
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://docs.postmarketos.org/pmaports/main/releases.html>
- **latestColumn**: false

### Auto

- **disabled**: true
- **methods**:
  - release_table: <https://docs.postmarketos.org/pmaports/main/releases.html#active-and-planned> table; remove_if_undefined: releaseDate
    - **fields**:
      - **releaseCycle**: Release
      - **releaseDate**: Announcement
      - **eol**: EOL
  - release_table: <https://docs.postmarketos.org/pmaports/main/releases.html#end-of-life>
    - **fields**:
      - **releaseCycle**: Release
      - **releaseDate**: Announcement
