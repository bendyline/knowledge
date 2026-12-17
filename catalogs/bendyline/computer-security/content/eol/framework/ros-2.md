---
id: "eol-ros-2"
title: "ROS 2 end-of-life and support dates"
aliases:
  - "ROS 2"
  - "ros-2"
  - "ros2"
eol:
  product: "ros-2"
  category: "framework"
---

# ROS 2 end-of-life and support dates

> ROS 2 (Robot Operating System) provides libraries and tools to help software developers create
> robotic applications. ROS 2 is a major revision of [ROS 1](https://wiki.ros.org/), which adds
> support for real-time code and embedded system hardware. As ROS 1 will no longer be [supported past
> May 2025](/ros), it is highly recommended for new projects to start using ROS 2.

Release Cadence:

- There is a ROS 2 release every year on May 23rd.
- Releases on even numbered years will be a LTS release, supported for five years.
- Releases on odd numbered years are normal ROS 2 releases, supported for 1.5 years.
- ROS 2 releases will drop support for EOL Ubuntu distributions, even if the ROS 2 release is still supported.

Side effects of the release policy:

- Every ROS 2 release will be supported on exactly one Ubuntu LTS.
- Releases on odd numbered years will share a common Ubuntu release with the LTS ROS 2 release of the previous year.
- LTS releases will not share a common Ubuntu release with any previous releases.
- ROS 2 releases will not add support for new Ubuntu distributions after their release date.

These simplified rules and side effects are subject to change with changes to the underlying Ubuntu release policy.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | End Of Life | Changelog |
| --- | --- | --- | --- | --- |
| lyrical | Lyrical Luth | 2026-05-22 | 2031-05-31 |  |
| kilted | Kilted Kaiju | 2025-05-23 | 2026-12-31 |  |
| jazzy | Jazzy Jalisco | 2024-05-23 | 2029-05-31 |  |
| iron | Iron Irwini | 2023-05-23 | 2024-12-04 |  |
| humble | Humble Hawksbill | 2022-05-23 | 2027-05-31 |  |
| galactic | Galactic Geochelone | 2021-05-23 | 2022-12-09 |  |
| foxy | Foxy Fitzroy | 2020-06-05 | 2023-06-20 |  |
| eloquent | Eloquent Elusor | 2019-11-22 | 2020-11-30 |  |
| dashing | Dashing Diademata | 2019-05-31 | 2021-05-31 |  |
| crystal | Crystal Clemmys | 2018-12-14 | 2019-12-31 |  |
| bouncy | Bouncy Bolson | 2018-07-02 | 2019-07-31 | <https://docs.ros.org/en/rolling/Releases/Release-Bouncy-Bolson.html> |
| ardent | Ardent Apalone | 2017-12-08 | 2018-12-31 | <https://docs.ros.org/en/rolling/Releases/Release-Ardent-Apalone.html> |

Changelog link template: `https://docs.ros.org/en/__RELEASE_CYCLE__/Releases/Release-{{'__CODENAME__'|replace:' ','-'}}.html`

## Product details

- **addedAt**: 2023-04-07
- **category**: framework
- **iconSlug**: ros
- **permalink**: /ros-2
- **versionCommand**: printenv \| grep -i ROS
- **releasePolicyLink**: <https://docs.ros.org/en/rolling/Releases.html>
- **releaseLabel**: `__CODENAME__`
- **latestColumn**: false
- **eolColumn**: End Of Life

### Alternate urls

- /ros2

### Auto

- **disabled**: true
- **methods**:
  - release_table: <https://docs.ros.org/en/rolling/Releases.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Distro
        - **regex**: ^(?P\<value\>\\w+) \\w+\$
      - **codename**: Distro
      - **releaseDate**: Release Date
      - **eol**: EOL date
