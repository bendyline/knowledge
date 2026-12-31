---
id: "eol-alpine-linux"
title: "Alpine Linux end-of-life and support dates"
aliases:
  - "Alpine Linux"
  - "alpine-linux"
  - "alpine"
  - "alpinelinux"
eol:
  product: "alpine-linux"
  category: "os"
---

# Alpine Linux end-of-life and support dates

> [Alpine Linux](https://alpinelinux.org/) is a security-oriented, lightweight Linux distribution
> based on musl libc and busybox.

There are several releases of Alpine Linux available at the same time. There is no fixed release
cycle, but rather a snapshot of edge is taken every 6 months as a release. Stable releases are
supported normally for 2 years. Security fixes beyond that are on request and when patches are
available.

Only the latest release gets bug fixes, prior supported releases
only get security fixes.

Packages in `community` repository only get supported for 6 months after release, see:
https://docs.alpinelinux.org/user-handbook/0.1a/Working/apk.html#_repositories_releases_and_mirrors
> - stable (for example 3.16)
>   Released every 6 months. Support entails security patches for the given feature versions.
>   Each stable release has its own `main` and `community` repositories.
>   The `main` repository is supported for 2 years.
>   The `community` repository is only supported for 6 months of its respective release.
>   A release is considered EOL (End Of Life) when support of its `main` repo expires.

e.g. `3.24` was released on 2026-06-09 and packages in `main` repository are supported till 2028-06-01,
but its `community` repository usually won't be supported after 2026-12-09 i.e. 6 months after release
with some exception like updates for fixing [PHP2Shell](https://en.wikipedia.org/wiki/PHP2Shell)
was backported to 3.24 through already unsupported 3.19: https://gitlab.alpinelinux.org/alpine/aports/-/work_items/18512#note_654291.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.25 | 2026-12-03 | 2028-11-01 | 3.25.1 | 2026-12-15 | <https://alpinelinux.org/posts/alpine-3.25.0-released/> |
| 3.24 | 2026-06-09 | 2028-06-01 | 3.24.4 | 2026-11-05 | <https://alpinelinux.org/posts/Alpine-3.24.0-released.html> |
| 3.23 | 2025-12-04 | 2027-11-01 | 3.23.8 | 2026-11-05 | <https://alpinelinux.org/posts/Alpine-3.23.0-released.html> |
| 3.22 | 2025-05-30 | 2027-05-01 | 3.22.8 | 2026-11-05 | <https://alpinelinux.org/posts/Alpine-3.22.0-released.html> |
| 3.21 | 2024-12-05 | 2026-11-01 | 3.21.10 | 2026-11-05 | <https://alpinelinux.org/posts/Alpine-3.21.0-released.html> |
| 3.20 | 2024-05-22 | 2026-04-01 | 3.20.10 | 2026-04-15 | <https://alpinelinux.org/posts/Alpine-3.17.10-3.18.9-3.19.4-3.20.3-released.html> |
| 3.19 | 2023-12-07 | 2025-11-01 | 3.19.9 | 2025-10-08 | <https://alpinelinux.org/posts/Alpine-3.17.10-3.18.9-3.19.4-3.20.3-released.html> |
| 3.18 | 2023-05-09 | 2025-05-09 | 3.18.12 | 2025-02-14 | <https://alpinelinux.org/posts/Alpine-3.17.10-3.18.9-3.19.4-3.20.3-released.html> |
| 3.17 | 2022-11-22 | 2024-11-22 | 3.17.10 | 2024-09-06 | <https://alpinelinux.org/posts/Alpine-3.17.10-3.18.9-3.19.4-3.20.3-released.html> |
| 3.16 | 2022-05-23 | 2024-05-23 | 3.16.9 | 2024-01-26 | <https://alpinelinux.org/posts/Alpine-3.16.9-3.17.7-3.18.6-released.html> |
| 3.15 | 2021-11-24 | 2023-11-01 | 3.15.11 | 2023-11-30 | <https://alpinelinux.org/posts/Alpine-3.15.11-3.16.8-3.17.6-3.18.5-released.html> |
| 3.14 | 2021-06-15 | 2023-05-01 | 3.14.10 | 2023-03-29 | <https://alpinelinux.org/posts/Alpine-3.14.10-3.15.8-3.16.5-released.html> |
| 3.13 | 2021-01-14 | 2022-11-01 | 3.13.12 | 2022-08-09 | <https://alpinelinux.org/posts/Alpine-3.12.12-3.13.10-3.14.6-3.15.4-released.html> |
| 3.12 | 2020-05-29 | 2022-05-01 | 3.12.12 | 2022-04-04 | <https://alpinelinux.org/posts/Alpine-3.12.12-3.13.10-3.14.6-3.15.4-released.html> |
| 3.11 | 2019-12-19 | 2021-11-01 | 3.11.13 | 2021-11-12 | <https://alpinelinux.org/posts/Alpine-3.11.13-3.12.9-3.13.7-released.html> |
| 3.10 | 2019-06-19 | 2021-05-01 | 3.10.9 | 2021-04-14 | <https://alpinelinux.org/posts/Alpine-3.10.9-3.11.11-3.12.7-released.html> |
| 3.9 | 2019-01-29 | 2020-11-01 | 3.9.6 | 2020-04-23 | <https://alpinelinux.org/posts/Alpine-3.9.6-and-3.10.5-released.html> |
| 3.8 | 2018-06-26 | 2020-05-01 | 3.8.5 | 2020-01-23 |  |
| 3.7 | 2017-11-30 | 2019-11-01 | 3.7.3 | 2019-03-06 |  |
| 3.6 | 2017-05-24 | 2019-05-01 | 3.6.5 | 2019-03-06 |  |
| 3.5 | 2016-12-22 | 2018-11-01 | 3.5.3 | 2018-09-11 |  |
| 3.4 | 2016-05-31 | 2018-05-01 | 3.4.6 | 2016-11-08 |  |
| 3.3 | 2015-12-19 | 2017-11-01 | 3.3.3 | 2016-03-24 |  |
| 3.2 | 2015-05-26 | 2017-05-01 | 3.2.3 | 2015-08-13 |  |
| 3.1 | 2014-12-10 | 2016-11-01 | 3.1.4 | 2015-05-14 |  |
| 3.0 | 2014-06-04 | 2016-05-01 | 3.0.6 | 2014-10-23 |  |
| 2.7 | 2011-01-06 | 2015-11-01 | 2.7.9 | 2014-06-25 |  |
| 2.6 | 2010-12-15 | 2015-05-01 | 2.6.8 | 2016-10-25 |  |
| 2.5 | 2010-08-12 | 2014-11-01 | 2.5.4 | 2013-03-01 |  |
| 2.4 | 2010-07-07 | 2014-05-01 | 2.4.11 | 2013-05-20 |  |
| 2.3 | 2010-05-19 | 2013-11-01 | 2.3.6 | 2012-02-03 |  |
| 2.2 | 2010-05-04 | 2013-05-01 | 2.2.5 | 2012-02-02 |  |
| 2.1 | 2009-12-30 | 2012-11-01 | 2.1.6 | 2011-03-23 |  |

## Product details

- **addedAt**: 2019-05-27
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: alpinelinux
- **permalink**: /alpine-linux
- **versionCommand**: cat /etc/alpine-release
- **releasePolicyLink**: <https://alpinelinux.org/releases/>

### Alternate urls

- /alpine
- /alpinelinux

### Identifiers

- **cpe**: `cpe:/o:alpinelinux:alpine_linux`
- **cpe**: `cpe:2.3:o:alpinelinux:alpine_linux`
- **purl**: `pkg:swid/alpine?tag_id=alpine`
- **purl**: `pkg:github/alpinelinux/aports`

### Auto

- **methods**:
  - **git**: <https://github.com/alpinelinux/aports.git>
  - release_table: <https://alpinelinux.org/releases/>
    - **fields**:
      - **releaseCycle**: Branch
      - **eol**:
        - **column**: End of support
        - **regex**: `^.+(?P<date>\d{4}-\d{2}-\d{2}).*$`
        - **template**: `{{date}}`
