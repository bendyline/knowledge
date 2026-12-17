---
id: "eol-oracle-graalvm"
title: "Oracle GraalVM end-of-life and support dates"
aliases:
  - "Oracle GraalVM"
  - "oracle-graalvm"
eol:
  product: "oracle-graalvm"
  category: "lang"
---

# Oracle GraalVM end-of-life and support dates

> [Oracle GraalVM](https://www.graalvm.org/community/) is a commercial and closed-source Java VM and JDK based on [Oracle JDK](/oracle-jdk).
> It supports additional programming languages and execution modes, like ahead-of-time compilation of Java applications
> for fast startup and low memory footprint.

{: .note }

> Prior to 2023, GraalVM release numbering was based on the calendar year, and Oracle GraalVM was named Oracle GraalVM Enterprise Edition.
> Those releases are not listed here, as they conflict with our auto update mechanism.

Oracle GraalVM follows [Oracle JDK](/oracle-jdk)'s six-month release cadence.

There are three support levels:

- Premier Support: includes minor improvements, bug and security fixes.
  LTS releases receive Premier Support for a minimum of 5 years from the general availability.
  Non-LTS releases receive Premier Support for 6 months from the general availability.
- Extended Support (LTS releases only): includes minor improvements, bug and security fixes for an additional 3 years from the end of Premier Support.
  This level of support is only available for an additional fee.
- Sustaining Support: includes assistance from Oracle for an indefinite period, but with no bug nor security fixes.
  This level of support is only available for an additional fee.

Since June 2023, Oracle has also provided GraalVM under the [GraalVM Free Terms and Conditions (GFTC) including License for Early Adopter Versions](https://www.oracle.com/downloads/licenses/graal-free-license.html).
The GFTC is intended to permit use by any user including commercial and production use.
For more information about Oracle GraalVM licensing, [see the Oracle Java SE Licensing FAQ](https://www.oracle.com/java/technologies/javase/jdk-faqs.html#GraalVM-licensing).

Oracle GraalVM must not be confused with [GraalVM Community Edition](/graalvm-ce), which is released under a different license.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Premier Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25 | 2025-09-16 |  | 2030-09-30 | 2033-09-30 | 25.6.5.1 | 2026-11-24 | <https://docs.oracle.com/en/graalvm/jdk/25/docs/release-notes/> |
| 24 | 2025-03-18 |  | 2025-09-30 |  | 24.0.2 | 2025-07-15 | <https://docs.oracle.com/en/graalvm/jdk/24/docs/release-notes/> |
| 23 | 2024-09-17 |  | 2025-03-31 |  | 23.0.2 | 2025-01-21 | <https://docs.oracle.com/en/graalvm/jdk/23/docs/release-notes/> |
| 22 | 2024-03-19 |  | 2024-09-17 |  | 22.0.2 | 2024-07-16 | <https://docs.oracle.com/en/graalvm/jdk/22/docs/release-notes/> |
| 21 | 2023-09-19 | Yes | 2028-09-30 | 2031-09-30 | 21.0.13.1 | 2026-11-17 | <https://docs.oracle.com/en/graalvm/jdk/21/docs/release-notes/> |
| 20 | 2023-06-13 |  | 2023-09-19 |  | 20.0.2 | 2023-07-25 | <https://docs.oracle.com/en/graalvm/jdk/20/docs/release-notes/> |
| 17 | 2023-06-13 | Yes | 2026-09-30 | 2029-09-30 | 17.0.21.1 | 2026-11-17 | <https://docs.oracle.com/en/graalvm/jdk/17/docs/release-notes/> |

Changelog link template: `https://docs.oracle.com/en/graalvm/jdk/__RELEASE_CYCLE__/docs/release-notes/`

## Product details

- **addedAt**: 2025-06-02
- **category**: lang
- **tags**: java-distribution oracle
- **permalink**: /oracle-graalvm
- **releasePolicyLink**: <https://docs.oracle.com/en/graalvm/support-roadmap.html>
- **eolColumn**: Premier Support
- **eoesColumn**: Extended Support

### Identifiers

- **repology**: graalvm

### Auto

- **methods**:
  - **graalvm**: <https://www.graalvm.org/release-calendar/>; versions_column: Oracle GraalVM
  - release_table: <https://www.graalvm.org/release-calendar/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Oracle GraalVM
        - **regex**: `^(?P<value>\d+)$`
      - **releaseDate**: Date
