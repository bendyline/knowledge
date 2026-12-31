---
id: "eol-scala"
title: "Scala end-of-life and support dates"
aliases:
  - "Scala"
  - "scala"
  - "scala-lang"
eol:
  product: "scala"
  category: "lang"
---

# Scala end-of-life and support dates

> [Scala](https://www.scala-lang.org/) is a strong statically typed general-purpose programming
> language that supports both object-oriented programming and functional programming. Designed to be
> concise, many of Scala's design decisions are aimed to address criticisms of Java.

Only the latest `2.x` and `3.x` releases are actively developed. Those versions are named _current
releases_.

A few older `2.x` releases are also maintained with bug fixes and security support. Those releases
are named _maintenance releases_ and are maintained for a long time (because migration between two
`2.x` releases is difficult).

## Scala 3 release policy

[Starting with Scala 3.3](https://www.scala-lang.org/blog/2022/08/17/long-term-compatibility-plans.html "Long-term compatibility plans for Scala 3"),
development is split into two lines called _Scala Next_ (for newest and experimental
features) and _Scala LTS_ (only bug fixes, non-language changes and minor
quality-of-life enhancements). LTS releases are released every two years, and each LTS
release is supported for at least three years.

## [JDK Compatibility](https://docs.scala-lang.org/overviews/jdk-compatibility/overview.html)

Scala’s primary platform is the Java Virtual Machine (JVM).

| JDK version | Minimum Scala versions |
| --- | --- |
| 27 | 3.10.0 |
| 26 | 3.8.0, 3.3.8, 2.13.18, 2.12.21 |
| 25 (LTS) | 3.7.1, 3.3.6, 2.13.17, 2.12.2 |
| 23 | 3.4.0, 3.3.1, 2.13.15, 2.12.20 |
| 22 | 3.4.0, 3.3.1, 2.13.13, 2.12.19 |
| 21 (LTS) | 3.4.0, 3.3.1, 2.13.11, 2.12.18 |
| 17 (LTS) | 3.0.0, 3.3.0, 2.13.6, 2.12.15 |
| 11 (LTS) | 3.0.0, 3.3.0, 2.13.0, 2.12.4, 2.11.12 |
| 8 (LTS) | 3.0.0, 3.3.0, 2.13.0, 2.12.0, 2.11.0 |

† = forthcoming; support available in nightly builds

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Current Releases | Maintenance Releases | Latest version | Latest release date | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3.10 | 2026-10-12 |  | No | No | 3.10.1 | 2026-11-11 | <https://github.com/scala/scala3/releases/tag/3.10.1> |  |
| 3.9 | 2026-09-03 | Yes | No | No | 3.9.0 | 2026-09-03 | <https://github.com/scala/scala3/releases/tag/3.9.0> |  |
| 3.8 | 2026-01-22 |  | 2026-09-03 | 2026-09-03 | 3.8.4 | 2026-06-05 | <https://github.com/scala/scala3/releases/tag/3.8.4> |  |
| 3.7 | 2025-05-07 |  | 2026-01-22 | 2026-01-22 | 3.7.4 | 2025-11-11 | <https://github.com/scala/scala3/releases/tag/3.7.4> |  |
| 3.6 | 2024-12-10 |  | 2025-05-07 | 2025-05-07 | 3.6.4 | 2025-03-07 | <https://github.com/scala/scala3/releases/tag/3.6.4> |  |
| 3.5 | 2024-08-22 |  | 2024-12-10 | 2024-12-10 | 3.5.2 | 2024-10-22 | <https://github.com/scala/scala3/releases/tag/3.5.2> |  |
| 3.4 | 2024-02-14 |  | 2024-08-22 | 2024-08-22 | 3.4.3 | 2024-08-23 | <https://github.com/scala/scala3/releases/tag/3.4.3> |  |
| 3.3 | 2023-05-23 | Yes | No | No | 3.3.9 | 2026-10-28 | <https://github.com/scala/scala3/releases/tag/3.3.9> |  |
| 3.2 | 2022-08-31 |  | 2023-05-23 | 2023-05-23 | 3.2.2 | 2023-01-30 | <https://github.com/scala/scala3/releases/tag/3.2.2> |  |
| 3.1 | 2021-10-18 |  | 2022-09-01 | 2022-09-01 | 3.1.3 | 2022-06-21 | <https://github.com/scala/scala3/releases/tag/3.1.3> |  |
| 3.0 | 2021-05-13 |  | 2021-10-18 | 2021-10-18 | 3.0.2 | 2021-09-01 | <https://github.com/scala/scala3/releases/tag/3.0.2> |  |
| 2.13 | 2019-06-07 |  | No | No | 2.13.18 | 2025-11-17 | <https://github.com/scala/scala/releases/tag/v2.13.18> | 730 |
| 2.12 | 2016-10-28 |  | 2019-06-07 | No | 2.12.21 | 2025-12-08 | <https://github.com/scala/scala/releases/tag/v2.12.21> | 730 |
| 2.11 | 2014-04-16 |  | 2016-11-03 | 2017-11-09 | 2.11.12 | 2017-11-09 | <https://github.com/scala/scala/releases/tag/v2.11.12> |  |
| 2.10 | 2012-12-19 |  | 2014-04-17 | 2017-11-09 | 2.10.7 | 2017-11-09 | <https://github.com/scala/scala/releases/tag/v2.10.7> |  |

Changelog link template: `https://github.com/scala/scala3/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2022-12-28
- **category**: lang
- **tags**: java-runtime
- **iconSlug**: scala
- **permalink**: /scala
- **versionCommand**: scalac -version
- **releasePolicyLink**: <https://www.scala-lang.org/download/all.html>
- **eoasColumn**: Current Releases
- **eolColumn**: Maintenance Releases

### Alternate urls

- /scala-lang

### Identifiers

- **purl**: `pkg:github/scala/scala`
- **purl**: `pkg:github/lampepfl/dotty`
- **repology**: scala
- **cpe**: `cpe:/a:scala-lang:scala`
- **cpe**: `cpe:2.3:a:scala-lang:scala`

### Auto

- **methods**:
  - github_releases: scala/scala
  - github_releases: lampepfl/dotty
