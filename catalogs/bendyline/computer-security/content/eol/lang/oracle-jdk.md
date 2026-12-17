---
id: "eol-oracle-jdk"
title: "Oracle JDK end-of-life and support dates"
aliases:
  - "Oracle JDK"
  - "oracle-jdk"
  - "oracle-java"
eol:
  product: "oracle-jdk"
  category: "lang"
---

# Oracle JDK end-of-life and support dates

> [Oracle Java SE Development Kit (JDK)](https://www.oracle.com/java/) is a commercial,
> closed-source, TCK-tested and certified build of OpenJDK. Builds of Oracle JDK are available for
> multiple platforms, including Windows, macOS and Linux.

Oracle JDK follows the same cadence as OpenJDK, with a 6-month rapid-release cycle (since the
release of Java 10) and a new LTS release every 2 years (since OpenJDK 17, previously every 3 years).

Oracle JDK follows the [Oracle Lifetime Support Policy](https://www.oracle.com/support/lifetime-support/),
which defines 3 support levels:

- Premier Support: includes minor improvements, bug and security fixes for a minimum of 5 years from
  the general availability.
- Extended Support (LTS releases only): includes minor improvements, bug and security fixes for an
  additional 3 years from the end of Premier Support.
- Sustaining Support (LTS releases only): includes assistance from Oracle for an indefinite period,
  but with no bug nor security fixes.

Oracle JDK is free of charge for development and testing, but [may not be for production depending
on the release](https://www.oracle.com/java/technologies/javase/jdk-faqs.html). In 2021, Oracle
announced that [Oracle JDK 17 and later will be free for production](https://blogs.oracle.com/java/post/free-java-license),
but you should be cautious [as the situation is not that simple](https://bell-sw.com/announcements/2022/02/24/java-licensing-changes-in-2021/).
For example, support for LTS releases [is limited to a year after the next LTS release](https://www.oracle.com/java/technologies/downloads/).

Oracle JDK is one of the many builds of OpenJDK. For recommendations on which JDK build to use,
check out [whichjdk.com](https://whichjdk.com/#oracle-java-se-development-kit-jdk).

{: .warning }

> This page also lists deprecated releases 1.0 to 6 of the JDK for information purposes.
> Those versions were released under the Sun Microsystems umbrella, before
> [its acquisition by Oracle in 2010](https://wikipedia.org/wiki/Sun_Microsystems).
> They were not based on OpenJDK and were following a different support policy.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Premier Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-15 |  | 2027-03-31 |  | 27.0.1.0.3 | 2026-10-24 | <https://www.oracle.com/java/technologies/javase/27all-relnotes.html> |
| 26 | 2026-03-17 |  | 2026-09-18 |  | 26.0.2.1 | 2026-08-18 | <https://www.oracle.com/java/technologies/javase/26all-relnotes.html> |
| 25 | 2025-09-16 | Yes | 2030-09-30 | 2033-09-30 | 25.0.5.0.3 | 2026-10-24 | <https://www.oracle.com/java/technologies/javase/25all-relnotes.html> |
| 24 | 2025-03-18 |  | 2025-09-16 |  | 24.0.2 | 2025-07-15 | <https://www.oracle.com/java/technologies/javase/24all-relnotes.html> |
| 23 | 2024-09-17 |  | 2025-03-18 |  | 23.0.2 | 2025-01-21 | <https://www.oracle.com/java/technologies/javase/23all-relnotes.html> |
| 22 | 2024-03-19 |  | 2024-09-17 |  | 22.0.2 | 2024-07-16 |  |
| 21 | 2023-09-19 | Yes | 2028-09-30 | 2031-09-30 | 21.0.13.0.3 | 2026-10-24 |  |
| 20 | 2023-03-21 |  | 2023-09-19 |  | 20.0.2 | 2023-07-18 |  |
| 19 | 2022-09-20 |  | 2023-03-21 |  | 19.0.2 | 2023-01-17 |  |
| 18 | 2022-03-22 |  | 2022-09-20 |  | 18.0.2.1 | 2022-08-18 |  |
| 17 | 2021-09-14 | Yes | 2026-09-30 | 2029-09-30 | 17.0.21.0.3 | 2026-10-24 |  |
| 16 | 2021-03-16 |  | 2021-09-14 |  | 16.0.2 | 2021-07-20 |  |
| 15 | 2020-09-15 |  | 2021-03-16 |  | 15.0.2 | 2021-01-19 |  |
| 14 | 2020-03-17 |  | 2020-09-16 |  | 14.0.2 | 2020-07-14 |  |
| 13 | 2019-09-17 |  | 2020-03-17 |  | 13.0.2 | 2020-01-14 |  |
| 12 | 2019-03-19 |  | 2019-09-17 |  | 12.0.2 | 2019-07-16 |  |
| 11 | 2018-09-25 | Yes | 2023-09-30 | 2032-01-31 | 11.0.33.0.3 | 2026-10-24 |  |
| 10 | 2018-03-20 |  | 2018-09-25 |  | 10.0.2 | 2018-07-17 |  |
| 9 | 2017-09-21 |  | 2018-03-20 |  | 9.0.4 | 2018-01-16 |  |
| 8 | 2014-03-18 | Yes | 2022-03-31 | 2030-12-31 | 8u511b33 | 2026-10-24 |  |
| 7 | 2011-07-11 | Yes | 2019-07-31 | 2022-07-19 | 7u351 | 2022-07-19 | <https://www.oracle.com/java/technologies/javase/7-support-relnotes.html#R170_351> |
| 6 | 2006-12-12 |  | 2018-12-31 |  | 6u211 | 2018-10-16 | <https://www.oracle.com/java/technologies/javase/6u211-relnotes.html> |
| 5 | 2004-09-30 |  | 2009-10-30 |  | 5.0u85 | 2015-04-14 | <https://www.oracle.com/java/technologies/javase/advancedv5-support-relnotes.html> |
| 1.4 | 2002-02-13 |  | 2008-10-30 |  | 1.4.2_42 | 2013-02-19 | <https://www.oracle.com/java/technologies/javase/advanced-v142-support-relnotes.html> |
| 1.3 | 2000-05-08 |  | 2006-03-31 |  | 1.3.1_32 | 2011-10-18 | <https://www.oracle.com/java/technologies/javase/releasenote-v131.html> |
| 1.2 | 1998-12-04 |  | 2003-11-30 |  | 1.2.2_18 | 2007-01-12 | <https://web.archive.org/web/20080410071627/http://java.sun.com/products/archive/eol.policy.html> |
| 1.1 | 1997-02-18 |  | 2002-10-09 |  | 1.1.8_010 | 2002-10-09 | None |
| 1.0 | 1996-01-23 |  | 1996-05-07 |  | 1.0.2 | 1996-05-07 | None |

Changelog link template: `https://www.oracle.com/java/technologies/javase/{{'__LATEST__'|replace:'.','-'}}-{% if '__RELEASE_CYCLE__'=='__LATEST__' %}relnote-issues{% else %}relnotes{% endif %}.html`

## Product details

- **addedAt**: 2019-05-28
- **category**: lang
- **tags**: java-distribution oracle
- **iconSlug**: oracle
- **permalink**: /oracle-jdk
- **versionCommand**: java -version
- **releasePolicyLink**: <https://www.oracle.com/java/technologies/java-se-support-roadmap.html>
- **eolColumn**: Premier Support
- **eoesColumn**: Extended Support

### Alternate urls

- /oracle-java

### Identifiers

- **cpe**: `cpe:/a:oracle:jdk`
- **cpe**: `cpe:2.3:a:oracle:jdk`
- **cpe**: `cpe:/a:oracle:jre`
- **cpe**: `cpe:2.3:a:oracle:jre`
- **cpe**: `cpe:/a:oracle:java_se`
- **cpe**: `cpe:2.3:a:oracle:java_se`

### Auto

- **methods**:
  - **oracle-jdk**: <https://ops.java/releases/>
  - release_table: <https://www.oracle.com/java/technologies/java-se-support-roadmap.html>; render_javascript: true; header_selector: thead tr\:nth-of-type(2)
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+)\s+\(LTS\).*`
      - **releaseDate**: GA Date
      - **eol**:
        - **column**: Premier Support Until
        - **regex**: ^(?P\<value\>\\w+ \\d+).\*
      - **eoes**:
        - **column**: Extended Support Until
        - **regex**: ^(?P\<value\>\\w+ \\d+).\*
  - release_table: <https://ops.java/releases/>; user_agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:150.0) Gecko/20100101 Firefox/150.0; header_selector: tbody#released tr\:nth-of-type(2); rows_selector: tbody#released tr
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?:JDK\s+)?(?P<value>\d+)(?:\s+LTS(?:\s+.*)?)?$`
      - **releaseDate**: Date
