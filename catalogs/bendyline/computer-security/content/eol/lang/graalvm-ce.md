---
id: "eol-graalvm-ce"
title: "GraalVM Community Edition end-of-life and support dates"
aliases:
  - "GraalVM Community Edition"
  - "graalvm-ce"
  - "graalvm"
eol:
  product: "graalvm-ce"
  category: "lang"
---

# GraalVM Community Edition end-of-life and support dates

> [GraalVM Community Edition](https://www.graalvm.org/community/) is a [GPLv2 with CPE](https://github.com/oracle/graal/blob/master/LICENSE)
> Java VM and JDK based on OpenJDK, implemented in Java. It supports additional programming languages and
> execution modes, like ahead-of-time compilation of Java applications for fast startup and low memory footprint.

{: .note }

> Prior to 2023, GraalVM release numbering was based on the calendar year.
> Those releases are not listed here, as they are not supported anymore and conflict with our auto update mechanism.

GraalVM Community Edition follows JDK's six-month release cadence and only supports the latest JDK version,
just as Oracle OpenJDK releases do.

GraalVM Community Edition must not be confused with [Oracle GraalVM](/oracle-graalvm), which is released under a different license.
It can be downloaded from the [graalvm-ce-builds GitHub repository](https://github.com/graalvm/graalvm-ce-builds/releases/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 25 | 2025-09-16 | No | 25.6.5.1 | 2026-11-24 | <https://www.graalvm.org/release-notes/JDK_25/> |
| 24 | 2025-03-18 | 2025-09-16 | 24.0.2 | 2025-07-15 | <https://www.graalvm.org/release-notes/JDK_24/> |
| 23 | 2024-09-17 | 2025-03-18 | 23.0.2 | 2025-01-21 | <https://www.graalvm.org/release-notes/JDK_23/> |
| 22 | 2024-03-19 | 2024-09-17 | 22.0.2 | 2024-07-16 | <https://www.graalvm.org/release-notes/JDK_22/> |
| 21 | 2023-09-19 | 2024-03-19 | 21.0.2 | 2024-01-16 | <https://www.graalvm.org/release-notes/JDK_21/> |
| 20 | 2023-06-13 | 2023-09-19 | 20.0.2 | 2023-07-25 | <https://www.graalvm.org/release-notes/JDK_20/> |
| 17 | 2023-06-13 | 2023-10-24 | 17.0.9 | 2023-10-24 | <https://www.graalvm.org/release-notes/JDK_17/> |

Changelog link template: `https://www.graalvm.org/release-notes/JDK___RELEASE_CYCLE__/`

## Product details

- **addedAt**: 2025-06-02
- **category**: lang
- **tags**: java-distribution oracle
- **permalink**: /graalvm-ce
- **releasePolicyLink**: <https://www.graalvm.org/release-calendar/>

### Alternate urls

- /graalvm

### Identifiers

- **repology**: graalvm
- **cpe**: `cpe:2.3:a:oracle:graalvm`

### Auto

- **methods**:
  - **graalvm**: <https://www.graalvm.org/release-calendar/>; versions_column: GraalVM Community Edition; **regex**: `(?P<major>\d+)(\.(?P<minor>\d+)\.(?P<patch>\d+))?`
