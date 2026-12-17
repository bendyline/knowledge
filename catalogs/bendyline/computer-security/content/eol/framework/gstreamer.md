---
id: "eol-gstreamer"
title: "GStreamer end-of-life and support dates"
aliases:
  - "GStreamer"
  - "gstreamer"
eol:
  product: "gstreamer"
  category: "framework"
---

# GStreamer end-of-life and support dates

> [GStreamer](https://gstreamer.freedesktop.org/) is a pipeline-based
> multimedia framework that links together a wide variety of media
> processing systems to complete complex workflows. For instance,
> GStreamer can be used to build a system that reads files in one
> format, processes them, and exports them in another. The formats and
> processes can be changed in a plug and play fashion.

GStreamer follows [Semantic Versioning](https://semver.org/). Moreover,
GStreamer is using the following version policy:

- Stable releases (ready for production use) are even numbers, such as
  1.0, 1.2, or 1.4.
- Development releases are odd numbers, such as 1.1, 1.3, or 1.5.

The support and EOL policy is not clearly defined. But, looking at the
release history, there is at least a `x.y` release every year which
is supported for at least a year with important bug fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1.28 | 2026-01-27 | No | 1.28.10 | 2026-12-10 | <https://gstreamer.freedesktop.org/releases/1.28/> |
| 1.26 | 2025-03-11 | No | 1.26.11 | 2026-03-10 | <https://gstreamer.freedesktop.org/releases/1.26/> |
| 1.24 | 2024-03-04 | Yes | 1.24.13 | 2025-06-11 | <https://gstreamer.freedesktop.org/releases/1.24/> |
| 1.22 | 2023-01-23 | Yes | 1.22.12 | 2024-04-29 | <https://gstreamer.freedesktop.org/releases/1.22/> |
| 1.20 | 2022-02-03 | Yes | 1.20.7 | 2023-07-26 | <https://gstreamer.freedesktop.org/releases/1.20/> |
| 1.18 | 2020-09-08 | Yes | 1.18.6 | 2022-02-02 | <https://gstreamer.freedesktop.org/releases/1.18/> |
| 1.16 | 2019-04-19 | Yes | 1.16.3 | 2020-10-21 | <https://gstreamer.freedesktop.org/releases/1.16/> |
| 1.14 | 2018-03-19 | Yes | 1.14.5 | 2019-05-29 | <https://gstreamer.freedesktop.org/releases/1.14/> |
| 1.12 | 2017-05-04 | Yes | 1.12.5 | 2018-03-28 | <https://gstreamer.freedesktop.org/releases/1.12/> |
| 1.10 | 2016-11-01 | Yes | 1.10.5 | 2017-06-15 | <https://gstreamer.freedesktop.org/releases/1.10/> |
| 1.8 | 2016-03-24 | Yes | 1.8.3 | 2016-08-19 | <https://gstreamer.freedesktop.org/releases/1.8/> |
| 1.6 | 2015-09-25 | Yes | 1.6.4 | 2016-04-14 | <https://gstreamer.freedesktop.org/releases/1.6/> |
| 1.4 | 2014-07-19 | Yes | 1.4.5 | 2014-12-18 | None |
| 1.2 | 2013-09-24 | Yes | 1.2.4 | 2014-04-18 | None |
| 1.0 | 2012-09-24 | Yes | 1.0.10 | 2013-08-28 | None |

Changelog link template: `https://gstreamer.freedesktop.org/releases/__RELEASE_CYCLE__/`

## Product details

- **addedAt**: 2023-05-01
- **category**: framework
- **iconSlug**: gstreamer
- **permalink**: /gstreamer
- **versionCommand**: gst-inspect-1.0 --version
- **releasePolicyLink**: <https://gstreamer.freedesktop.org/>
- **eolColumn**: Supported

### Identifiers

- **repology**: gstreamer
- **cpe**: `cpe:/a:gstreamer:gstreamer`
- **cpe**: `cpe:2.3:a:gstreamer:gstreamer`
- **cpe**: `cpe:/a:gstreamer_project:gstreamer`
- **cpe**: `cpe:2.3:a:gstreamer_project:gstreamer`

### Auto

- **methods**:
  - **git**: <https://gitlab.freedesktop.org/gstreamer/gstreamer.git>; **regex**: `^(?P<major>[1-9]\d*)\.(?P<minor>([1-9]\d*)?[02468])\.?(?P<patch>\d+)?$`
