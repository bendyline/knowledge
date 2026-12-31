---
id: "eol-godot"
title: "Godot end-of-life and support dates"
aliases:
  - "Godot"
  - "godot"
  - "godotengine"
eol:
  product: "godot"
  category: "app"
---

# Godot end-of-life and support dates

> [Godot Engine](https://godotengine.org/) is a feature-packed, cross-platform game engine to create
> 2D and 3D games from a unified interface released under the MIT License. It provides a
> comprehensive set of common tools, so users can focus on making games without having to reinvent
> the wheel. Games can be exported in one click to a [number of platforms](https://docs.godotengine.org/en/stable/about/list_of_features.html#platforms).

Each stable branch starts with a `major.minor` release (without the `.0`) and is further
developed for maintenance releases. _Stable branches are supported at minimum until the next stable
branch is released and has received its first patch update_. In practice, stable branches are
supported on a best effort basis for as long as they have active users who need maintenance updates.

On a new major version release, the previous stable branch becomes a long-term supported release.
This is the case for the 2.1 branch, and will be the case for the latest 3.x stable branch by the
time Godot 4.0 is released.

The development cycle aims for a new minor release every 3 to 6
months. The Godot release policy is a set of guidelines and "what will actually happen depends on
the choices of core contributors and the needs of the community at a given time". Godot loosely
follows [Semantic Versioning](https://semver.org/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | Critical, Security and Platform support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4.8 | 2026-12-10 |  | No | No | 4.8 | 2026-12-10 | <https://godotengine.org/releases/4.8/> |
| 4.7 | 2026-06-18 |  | No | No | 4.7.2 | 2026-08-16 |  |
| 4.6 | 2026-01-26 |  | 2026-12-10 | No | 4.6.3 | 2026-05-20 |  |
| 4.5 | 2025-09-15 |  | 2026-03-19 | 2026-12-10 | 4.5.2 | 2026-03-18 |  |
| 4.4 | 2025-03-03 |  | 2025-10-23 | 2026-03-26 | 4.4.1 | 2025-03-26 |  |
| 3.6 | 2024-09-08 | Yes | No | No | 3.6.3 | 2026-08-21 |  |
| 4.3 | 2024-08-15 |  | 2025-10-09 | 2025-10-23 | 4.3 | 2024-08-15 |  |
| 4.2 | 2023-11-29 |  | 2025-03-03 | 2025-10-09 | 4.2.2 | 2024-04-16 |  |
| 4.1 | 2023-07-05 |  | 2025-03-03 | 2025-03-03 | 4.1.4 | 2024-04-16 |  |
| 4.0 | 2023-03-01 |  | 2023-03-01 | 2023-11-29 | 4.0.4 | 2023-08-02 |  |
| 3.5 | 2022-08-05 | Yes | 2022-08-05 | 2025-10-23 | 3.5.3 | 2023-09-24 |  |
| 3.4 | 2021-11-05 |  | 2022-08-05 | 2022-08-05 | 3.4.5 | 2022-08-01 |  |
| 3.3 | 2021-04-21 |  | 2021-11-05 | 2021-11-05 | 3.3.4 | 2021-10-01 |  |
| 3.2 | 2020-01-29 |  | 2021-04-21 | 2021-04-21 | 3.2.3 | 2020-09-16 |  |
| 3.1 | 2019-03-13 |  | 2020-01-29 | 2020-01-29 | 3.1.2 | 2019-12-03 |  |
| 3.0 | 2018-01-29 |  | Yes | Yes | 3.0.6 | 2018-07-31 |  |
| 2.1 | 2016-08-09 | Yes | Yes | Yes | 2.1.6 | 2019-07-08 |  |
| 2.0 | 2016-02-22 |  | Yes | Yes | 2.0.4.1 | 2016-07-10 | <https://godotengine.org/article/maintenance-release-godot-2-0-4> |
| 1.0 | 2014-12-15 |  | Yes | Yes | 1.0 | 2014-12-15 | <https://godotengine.org/article/godot-engine-reaches-1-0/> |

Changelog link template: `https://github.com/godotengine/godot/releases/tag/{{'__LATEST__'|drop_zero_patch}}-stable`

## Product details

- **addedAt**: 2021-04-23
- **category**: app
- **iconSlug**: godotengine
- **permalink**: /godot
- **versionCommand**: godot --version
- **releasePolicyLink**: <https://docs.godotengine.org/en/latest/about/release_policy.html>
- **eolColumn**: Critical, Security and Platform support
- **eoasColumn**: true

### Alternate urls

- /godotengine

### Identifiers

- **purl**: `pkg:github/godotengine/godot`
- **repology**: godot
- **cpe**: `cpe:/a:godotengine:godot`
- **cpe**: `cpe:2.3:a:godotengine:godot`
- **cpe**: `cpe:/a:godotengine:godot_engine`
- **cpe**: `cpe:2.3:a:godotengine:godot_engine`

### Auto

- **methods**:
  - **git**: <https://github.com/godotengine/godot.git>; **regex**: `^(?P<version>\d+(\.\d+){1,3})-stable$`; **template**: `{{version}}`
