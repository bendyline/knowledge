---
id: "eol-mandrel"
title: "Mandrel end-of-life and support dates"
aliases:
  - "Mandrel"
  - "mandrel"
eol:
  product: "mandrel"
  category: "lang"
---

# Mandrel end-of-life and support dates

> Mandrel is [a downstream distribution of the GraalVM community edition](https://developers.redhat.com/blog/2020/06/05/mandrel-a-community-distribution-of-graalvm-for-the-red-hat-build-of-quarkus/).
> Mandrel's main goal is to provide a `native-image` release specifically to support [Quarkus](https://quarkus.io). The
> aim is to align the `native-image` capabilities from GraalVM with OpenJDK and Red Hat Enterprise Linux libraries to
> improve maintainability for native Quarkus applications. Mandrel can best be described as a distribution of a regular
> OpenJDK with a specially packaged GraalVM Native Image builder (`native-image`).

Mandrel follows [the GraalVM Community release cadence](https://www.graalvm.org/release-calendar/) in principle but
extends the maintenance window for long-term JDK releases.

That is, starting with JDK 20 in June 2023, Mandrel follows the JDK’s six-month release cadence and only supports the
latest JDK version and (at least) the latest LTS JDK version as listed in [JDK Releases](https://www.java.com/releases/).
In some cases and depending on the needs of Quarkus, Mandrel may support the two most recent LTS JDK versions to ease
transition to the latest LTS.

Mandrel is released using the old internal version of GraalVM and will align with JDK's release numbering scheme with
the 25.0 release in September 2025.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | Maintenance | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25.0 | 25.0 (JDK 25) | 2025-10-02 | Yes | No | 25.0.5.1 | 2026-11-22 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-25.0.5.1-Final> |
| 24.2 | 24.2 (JDK 24) | 2025-03-25 |  | 2025-10-21 | 24.2.2.0 | 2025-08-05 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-24.2.2.0-Final> |
| 24.1 | 24.1 (JDK 23) | 2024-09-23 |  | 2025-04-15 | 24.1.2.0 | 2025-01-30 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-24.1.2.0-Final> |
| 24.0 | 24.0 (JDK 22) | 2024-03-27 |  | 2024-10-15 | 24.0.2.0 | 2024-07-21 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-24.0.2.0-Final> |
| 23.1 | 23.1 (JDK 21) | 2023-10-12 | Yes | No | 23.1.13.1 | 2026-11-22 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-23.1.13.1-Final> |
| 23.0 | 23.0 (JDK 17) | 2023-06-14 | Yes | 2025-01-21 | 23.0.6.0 | 2024-10-22 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-23.0.6.0-Final> |
| 22.3 | 22.3 (JDK 17) | 2022-11-02 | Yes | 2024-04-17 | 22.3.5.0 | 2024-01-24 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-22.3.5.0-Final> |
| 22.2 | 22.2 (JDK 11, JDK 17) | 2022-07-27 |  | 2022-10-25 | 22.2.0.0 | 2022-07-27 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-22.2.0.0-Final> |
| 22.1 | 22.1 (JDK 11, JDK 17) | 2022-04-27 |  | 2022-07-26 | 22.1.0.0 | 2022-04-27 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-22.1.0.0-Final> |
| 22.0 | 22.1 (JDK 11, JDK 17) | 2022-01-26 |  | 2022-04-26 | 22.0.0.2 | 2022-01-26 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-22.0.0.2-Final> |
| 21.3 | 21.3 (JDK 11, JDK 17) | 2021-10-20 | Yes | 2023-07-17 | 21.3.6.0 | 2023-04-21 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-21.3.6.0-Final> |
| 21.2 | 21.2 (JDK 11) | 2021-07-21 | Yes | 2022-01-18 | 21.2.0.2 | 2021-10-20 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-21.2.0.2-Final> |
| 21.1 | 21.1 (JDK 11) | 2021-04-26 |  | 2021-07-20 | 21.1.0.0 | 2021-04-26 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-21.1.0.0-Final> |
| 21.0 | 21.0 (JDK 11) | 2021-02-01 |  | 2021-04-26 | 21.0.0.0 | 2021-02-01 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-21.0.0.0.Final> |
| 20.3 | 20.3 (JDK 11) | 2021-01-08 | Yes | 2021-10-19 | 20.3.3.0 | 2021-07-21 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-20.3.3.0-Final> |
| 20.2 | 20.2 (JDK 11) | 2020-10-26 |  | 2021-01-08 | 20.2.0.0 | 2020-10-26 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-20.2.0.0.Final> |
| 20.1 | 20.1 (JDK 11) | 2020-08-11 |  | 2021-04-20 | 20.1.0.4 | 2021-01-21 | <https://github.com/graalvm/mandrel/releases/tag/mandrel-20.1.0.4.Final> |

Changelog link template: `https://github.com/graalvm/mandrel/releases/tag/mandrel-__LATEST__-Final`

## Product details

- **addedAt**: 2024-09-25
- **category**: lang
- **tags**: java-distribution openjdk
- **permalink**: /mandrel
- **eolColumn**: Maintenance

### Auto

- **methods**:
  - github_releases: graalvm/mandrel; **regex**: `^(?:mandrel-)?(?P<version>[1-9][\d\.]+)([\-\.]Final)?$`; **template**: `{{version}}`

### Identifiers

- **purl**: `pkg:github/graalvm/mandrel`
- **repology**: mandrel
