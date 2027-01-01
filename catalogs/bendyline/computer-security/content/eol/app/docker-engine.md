---
id: "eol-docker-engine"
title: "Docker Engine end-of-life and support dates"
aliases:
  - "Docker Engine"
  - "docker-engine"
eol:
  product: "docker-engine"
  category: "app"
---

# Docker Engine end-of-life and support dates

> [Docker Engine](https://www.docker.com/) is a containerization technology that allows applications to be packaged independently,
> avoiding the requirement to install or manage software dependencies.
> Containers are isolated from one another and bundle their own software, libraries and configuration files.

{: .note}

> This page may list versions of Docker Engine that are not available as binary distributions nor listed in [Docker release notes](https://docs.docker.com/engine/release-notes/).
> The reason is that endoflife.date tracks Docker engine versions using [the Moby project repository](https://github.com/moby/moby.git),
> which provides source code releases only,
> whereas binary distributions are available [from multiple contributing parties](https://github.com/moby/moby/blob/master/project/PACKAGERS.md).

Docker Engine is supported by the [Moby Community](https://docs.docker.com/engine/install/#support).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 29 | 2025-11-10 | No | 29.10.2 | 2026-12-10 |
| 28 | 2025-02-20 | 2026-05-13 | 28.5.2 | 2025-11-05 |
| 27 | 2024-06-25 | 2025-05-03 | 27.5.1 | 2025-01-22 |
| 26.1 | 2024-04-22 | 2025-02-17 | 26.1.5 | 2024-07-23 |
| 26.0 | 2024-03-20 | 2024-06-08 | 26.0.2 | 2024-04-18 |
| 25.0 | 2024-01-19 | 2026-12-04 | 25.0.18 | 2026-09-30 |
| 24.0 | 2023-05-16 | 2024-06-08 | 24.0.9 | 2024-02-01 |
| 23.0 | 2023-02-02 | 2025-05-19 | 23.0.18 | 2025-05-15 |
| 20.10 | 2020-12-09 | 2023-12-10 | 20.10.27 | 2023-12-01 |
| 19.03 | 2019-07-22 | 2021-01-08 | 19.03.15 | 2021-02-01 |
| 18.09 | 2018-11-08 | 2019-08-22 | 18.09.9 | 2019-09-04 |
| 18.06 | 2018-07-18 | 2018-12-08 | 18.06.3 | 2019-02-20 |
| 18.05 | 2018-04-25 | 2018-08-18 | 18.05.0 | 2018-04-25 |
| 18.04 | 2018-03-27 | 2018-06-09 | 18.04.0 | 2018-03-27 |
| 18.03 | 2018-03-14 | 2018-05-10 | 18.03.1 | 2018-04-25 |
| 18.02 | 2018-01-26 | 2018-04-21 | 18.02.0 | 2018-01-26 |
| 17.12 | 2017-12-15 | 2018-02-10 | 17.12.1 | 2018-02-07 |
| 18.01 | 2017-12-12 | 2018-03-07 | 18.01.0 | 2017-12-12 |
| 17.11 | 2017-11-17 | 2018-01-27 | 17.11.0 | 2017-11-17 |
| 17.10 | 2017-10-13 | 2017-12-20 | 17.10.0 | 2017-10-13 |
| 17.09 | 2017-09-22 | 2017-11-17 | 17.09.1 | 2017-12-07 |
| 17.07 | 2017-08-28 | 2017-10-26 | 17.07.0 | 2017-08-28 |
| 17.06 | 2017-06-20 | 2017-09-29 | 17.06.2 | 2017-09-05 |
| 17.05 | 2017-05-04 | 2017-07-28 | 17.05.0 | 2017-05-04 |
| 17.04 | 2017-04-03 | 2017-06-04 | 17.04.0 | 2017-04-03 |
| 17.03 | 2017-02-23 | 2017-05-05 | 17.03.2 | 2017-06-27 |

Changelog link template: `https://docs.docker.com/engine/release-notes/{% assign MajorReleaseCycle = "__RELEASE_CYCLE__" | split:"." |first| plus:0 %}{% if MajorReleaseCycle >= 27 %}{{MajorReleaseCycle}}{%else%}__RELEASE_CYCLE__{%endif%}/#{{"__LATEST__"|replace:".",""}}`

## Product details

- **addedAt**: 2021-11-01
- **category**: app
- **iconSlug**: docker
- **permalink**: /docker-engine
- **versionCommand**: docker version --format '\{\{.Server.Version\}\}'
- **releasePolicyLink**: <https://github.com/moby/moby/blob/master/project/BRANCHES-AND-TAGS.md>

### Identifiers

- **purl**: `pkg:github/moby/moby`
- **repology**: docker-ce
- **repology**: docker-containers
- **repology**: moby
- **cpe**: `cpe:2.3:a:docker:engine`
- **cpe**: `cpe:/a:docker:engine`

### Auto

- **methods**:
  - **git**: <https://github.com/moby/moby.git>; **regex**: `^(docker-)?v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(-ce)?$`
