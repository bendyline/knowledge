---
id: "eol-ffmpeg"
title: "FFmpeg end-of-life and support dates"
aliases:
  - "FFmpeg"
  - "ffmpeg"
eol:
  product: "ffmpeg"
  category: "framework"
---

# FFmpeg end-of-life and support dates

> [FFmpeg](https://ffmpeg.org/) is a free and open-source software project consisting of a suite of
> libraries and programs for handling video, audio, and other multimedia files and streams. It is
> the core of software such as VLC, MPV, Blender, Audacity, HandBrake, OBS Studio, and much more.
> Full list of capabilities is found [in their documentation](https://ffmpeg.org/documentation.html).

FFmpeg follows [Semantic Versioning](https://semver.org/). The support and EOL policy is not clearly
defined but, looking at the release history, there is at least a `x.y` release every year which is
supported for at least a year with important bug fixes.

## Long-Term Support

While several past FFmpeg releases have enjoyed long-term support, 5.1 is the first release where
such an intention is made clear at release. [As per the developers](https://news.ycombinator.com/item?id=41695542),
the first minor version of every Odd Major version (ODD.1) is planned to be an LTS. Each LTS release is maintained
for a minimum of 3 years.

Note that these releases are intended for distributors and system integrators, not for end users.
Users that wish to compile from the sources are strongly encouraged to consider using [the
development branch](https://ffmpeg.org/download.html).

Maintained releases are listed on the [_Download Page_](https://ffmpeg.org/download.html#releases)
and unmaintained releases are listed on the [_Old Releases Page_](https://ffmpeg.org/olddownload.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Codename | Released | LTS | Supported | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 9.1 | Gauss | 2026-11-20 |  | No | 9.1.0 | 2026-11-20 |
| 9.0 | Lei | 2026-08-04 |  | No | 9.0.3 | 2026-11-28 |
| 8.1 | Hoare | 2026-03-16 |  | No | 8.1.4 | 2026-11-30 |
| 8.0 | Huffman | 2025-08-22 |  | No | 8.0.4 | 2026-12-01 |
| 7.1 | Péter | 2024-09-30 | Yes | No | 7.1.6 | 2026-12-01 |
| 7.0 | Dijkstra | 2024-04-05 |  | 2026-06-22 | 7.0.3 | 2025-08-05 |
| 6.1 | Heaviside | 2023-11-11 |  | No | 6.1.7 | 2026-12-02 |
| 6.0 | Von Neumann | 2023-02-27 |  | 2024-07-11 | 6.0.1 | 2023-11-10 |
| 5.1 | Riemann | 2022-07-22 | Yes | No | 5.1.11 | 2026-12-04 |
| 5.0 | Lorentz | 2022-01-14 |  | 2023-04-02 | 5.0.3 | 2023-04-02 |
| 4.4 | Rao | 2021-04-08 |  | No | 4.4.9 | 2026-12-02 |
| 4.3 | 4:3 | 2020-06-15 |  | 2026-06-21 | 4.3.9 | 2025-03-12 |
| 4.2 | Ada | 2019-08-05 |  | 2026-06-21 | 4.2.11 | 2025-05-17 |
| 4.1 | al-Khwarizmi | 2018-11-06 |  | 2024-07-21 | 4.1.11 | 2023-06-07 |
| 4.0 | Wu | 2018-04-20 |  | 2020-07-03 | 4.0.6 | 2020-07-03 |
| 3.4 | Cantor | 2017-10-15 |  | 2026-06-21 | 3.4.14 | 2025-03-12 |
| 3.3 | Hilbert | 2017-04-13 |  | 2018-11-18 | 3.3.9 | 2018-11-18 |
| 3.2 | Hypatia | 2016-10-27 |  | 2022-10-28 | 3.2.19 | 2022-10-28 |
| 3.1 | Laplace | 2016-06-27 |  | 2017-09-25 | 3.1.11 | 2017-09-25 |
| 3.0 | Einstein | 2016-02-15 |  | 2018-10-28 | 3.0.12 | 2018-10-28 |
| 2.8 | Feynman | 2015-09-09 |  | 2026-06-21 | 2.8.22 | 2023-10-29 |
| 2.7 | Nash | 2015-06-10 |  | 2016-04-30 | 2.7.7 | 2016-04-30 |
| 2.6 | Grothendieck | 2015-03-07 |  | 2016-05-03 | 2.6.9 | 2016-05-03 |
| 2.5 | Bohr | 2014-12-04 |  | 2016-02-02 | 2.5.11 | 2016-02-02 |
| 2.4 | Fresnel | 2014-09-14 |  | 2017-12-31 | 2.4.14 | 2017-12-31 |
| 2.3 | Mandelbrot | 2014-07-16 |  | 2015-01-06 | 2.3.6 | 2015-01-06 |
| 2.2 | Muybridge | 2014-03-23 |  | 2015-06-18 | 2.2.16 | 2015-06-18 |
| 2.1 | Fourier | 2013-10-28 |  | 2015-04-30 | 2.1.8 | 2015-04-30 |
| 2.0 | Nameless | 2013-07-10 |  | 2015-06-10 | 2.0.7 | 2015-06-10 |
| 1.2 | Magic | 2013-03-15 |  | 2015-02-12 | 1.2.12 | 2015-02-12 |
| 1.1 | Fire Flower | 2013-01-06 |  | 2015-03-13 | 1.1.16 | 2015-03-13 |
| 1.0 | Angel | 2012-09-28 |  | 2014-07-20 | 1.0.10 | 2014-07-20 |
| 0.11 | Happiness | 2012-05-25 |  | 2014-03-10 | 0.11.5 | 2014-03-10 |
| 0.10 | Freedom | 2012-01-26 |  | 2015-03-12 | 0.10.16 | 2015-03-12 |
| 0.9 | Harmony | 2011-12-11 |  | 2014-03-21 | 0.9.4 | 2014-03-21 |
| 0.8 | Love | 2011-06-21 |  | 2013-10-06 | 0.8.15 | 2013-10-06 |
| 0.7 | Peace | 2011-06-21 |  | 2015-03-12 | 0.7.17 | 2015-03-12 |
| 0.6 | Works with HTML5 | 2010-05-04 |  | 2013-09-23 | 0.6.7 | 2013-09-23 |
| 0.5 | half-way to world domination A.K.A. the belligerent blue bike shed | 2009-03-02 |  | 2014-11-29 | 0.5.15 | 2014-11-29 |

Changelog link template: `https://ffmpeg.org/download.html#release_{{"__RELEASE_CYCLE__"}}`

## Product details

- **addedAt**: 2022-01-23
- **category**: framework
- **iconSlug**: ffmpeg
- **permalink**: /ffmpeg
- **versionCommand**: ffmpeg -version
- **releasePolicyLink**: <https://ffmpeg.org/>
- **releaseLabel**: \_\_RELEASE_CYCLE\_\_ '\_\_CODENAME\_\_'
- **eolColumn**: Supported

### Identifiers

- **repology**: ffmpeg
- **purl**: `pkg:brew/ffmpeg`
- **purl**: `pkg:deb/debian/ffmpeg`
- **purl**: `pkg:deb/ubuntu/ffmpeg`
- **purl**: `pkg:github/ffmpeg/ffmpeg`
- **purl**: `pkg:rpm/fedora/ffmpeg`
- **cpe**: `cpe:/a:ffmpeg:ffmpeg`
- **cpe**: `cpe:2.3:a:ffmpeg:ffmpeg`

### Auto

- **methods**:
  - **git**: <https://github.com/FFmpeg/FFmpeg.git>; **regex**: `^n?(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.?(?P<patch>\d+)?$`
