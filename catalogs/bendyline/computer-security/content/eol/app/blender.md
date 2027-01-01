---
id: "eol-blender"
title: "Blender end-of-life and support dates"
aliases:
  - "Blender"
  - "blender"
eol:
  product: "blender"
  category: "app"
---

# Blender end-of-life and support dates

> [Blender](https://www.blender.org/) is the free and open source 3D creation suite. It supports the
> entirety of the 3D pipeline—modeling, rigging, animation, simulation, rendering, compositing and
> motion tracking, video editing and 2D animation pipeline.

[Since February 2023](https://code.blender.org/2023/02/blender-release-cycle-update/#new-release-schedule),
Blender follows a 3-releases-per-year schedule, with one of the releases offering long-term support (Blender LTS).

Non-LTS releases are supported until the next release with high-priority bug fixes. High-severity and normal bugs
may be fixed too if agreed on by the team.

LTS releases are supported for 2 years. At first the support level is the same as non-LTS releases; but after the next
release is out, they are supported with critical bugfixes only.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | Critical bug fixes | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 5.3 | 2026-11-10 |  | No | No | 5.3.1 | 2026-12-07 |
| 5.2 | 2026-07-14 | Yes | 2026-11-10 | 2028-07-14 | 5.2.6 | 2026-12-14 |
| 5.1 | 2026-03-17 |  | 2026-07-14 | 2026-07-14 | 5.1.2 | 2026-05-18 |
| 5.0 | 2025-11-18 |  | 2026-03-17 | 2026-03-17 | 5.0.1 | 2025-12-15 |
| 4.5 | 2025-07-14 | Yes | 2025-11-18 | 2027-07-14 | 4.5.18 | 2026-12-14 |
| 4.4 | 2025-03-17 |  | 2025-07-14 | 2025-07-14 | 4.4.3 | 2025-04-29 |
| 4.3 | 2024-11-19 |  | 2025-03-18 | 2025-03-18 | 4.3.2 | 2024-12-16 |
| 4.2 | 2024-07-16 | Yes | 2024-11-19 | 2026-07-16 | 4.2.23 | 2026-07-20 |
| 4.1 | 2024-03-25 |  | 2024-07-16 | 2024-07-16 | 4.1.1 | 2024-04-15 |
| 4.0 | 2023-11-14 |  | 2024-03-25 | 2024-03-25 | 4.0.2 | 2023-12-05 |
| 3.6 | 2023-06-27 | Yes | 2023-11-14 | 2025-06-27 | 3.6.23 | 2025-06-16 |
| 3.5 | 2023-03-29 |  | 2023-06-27 | 2023-06-27 | 3.5.1 | 2023-04-25 |
| 3.4 | 2022-12-07 |  | 2023-03-29 | 2023-03-29 | 3.4.1 | 2022-12-20 |
| 3.3 | 2022-09-07 | Yes | 2022-12-07 | 2024-09-07 | 3.3.21 | 2024-07-15 |
| 3.2 | 2022-06-08 |  | 2022-09-07 | 2022-09-07 | 3.2.2 | 2022-08-03 |
| 3.1 | 2022-03-09 |  | 2022-06-08 | 2022-06-08 | 3.1.2 | 2022-04-01 |
| 3.0 | 2021-12-03 |  | 2022-03-09 | 2022-03-09 | 3.0.1 | 2022-01-26 |
| 2.93 | 2021-06-02 | Yes | 2021-12-03 | 2023-06-02 | 2.93.18 | 2023-05-23 |
| 2.83 | 2020-06-03 | Yes | 2020-08-31 | 2022-06-01 | 2.83.20 | 2022-04-20 |

Changelog link template: `https://www.blender.org/download/releases/{{"__RELEASE_CYCLE__" | replace:'.','-'}}/`

## Product details

- **addedAt**: 2021-09-03
- **category**: app
- **iconSlug**: blender
- **permalink**: /blender
- **versionCommand**: blender --version
- **releasePolicyLink**: <https://developer.blender.org/docs/handbook/release_process/release_cycle/>
- **eoasColumn**: true
- **eolColumn**: Critical bug fixes

### Identifiers

- **purl**: `pkg:github/blender/blender`
- **repology**: blender
- **cpe**: `cpe:/a:blender:blender`
- **cpe**: `cpe:2.3:a:blender:blender`

### Auto

- **methods**:
  - **git**: <https://github.com/blender/blender.git>
