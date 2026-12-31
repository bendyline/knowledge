---
id: "eol-gradle"
title: "Gradle end-of-life and support dates"
aliases:
  - "Gradle"
  - "gradle"
eol:
  product: "gradle"
  category: "app"
---

# Gradle end-of-life and support dates

> [Gradle](https://gradle.org/) is a build tool with a focus on build automation and support for
> multi-language development. If you are building, testing, publishing, and deploying software on
> any platform, Gradle offers a flexible model that can support the entire development lifecycle
> from compiling and packaging code to publishing websites.

## Support Lifecycle

Gradle follows [Semantic Versioning](https://semver.org/).

### End-of-life Policy

Gradle's [end-of-life policy](https://docs.gradle.org/current/userguide/feature_lifecycle.html#eol_support):

- The previous major version enters maintenance only: it receives critical bug fixes and security fixes, but nothing else.
- The major version before that is fully end-of-life: that release line receives no further fixes at all.

### Security Subscription

Gradle provides commercial security support through its [Gradle Security Subscription](https://gradle.org/security-subscription),
offering prioritized fixes under an SLA, advance confidential notification of newly discovered vulnerabilities,
and extended security maintenance. Extended maintenance covers high-severity and critical (CVSS ≥ 7) fixes for
the latest minor release of the most recent end-of-life major version, as well as for minor releases of the last
two major versions that were released within the last 12 months.

## [Compatibility](https://docs.gradle.org/current/userguide/compatibility.html)

Gradle itself is tested with the following versions:

### Java support for running Gradle




### Java support for compiling/testing/…




Java 6 and 7 can still be used for compilation and forked test execution.

### Kotlin




### Groovy




### Android

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Critical Bug and Security Fixes | Latest version | Latest release date | runningJavaVersions | testedJavaVersions | testedKotlinVersions | testedGroovyVersions | testedAndroidVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | 2025-07-31 | No | No | 9.9.4 | 2026-12-10 | 17 - 26 | 8 - 26 | 2.0.0 - 2.4.20-Beta1 | 1.5.8 - 5.0.2 | 9.0 - 9.4.0-alpha03 | <https://github.com/gradle/gradle/releases/tag/v9.9.4> |
| 8 | 2023-02-10 | 2025-07-31 | No | 8.14.9 | 2026-12-10 | 8 - 24 | 8 - 24 | 1.6.10 - 2.1.20-RC3 | 1.5.8 - 4.0.0 | 7.3 - 8.9 | <https://github.com/gradle/gradle/releases/tag/v8.14.9> |
| 7 | 2021-04-09 | 2023-02-10 | 2025-07-31 | 7.6.6 | 2025-07-03 | 8 - 19 | 8 - 19 | 1.3.72 - 1.7.10 | 1.5.8 - 4.0.0 | 4.1 - 4.2, 7.0 - 7.4 | <https://github.com/gradle/gradle/releases/tag/v7.6.6> |
| 6 | 2019-11-08 | 2021-04-09 | 2023-02-10 | 6.9.4 | 2023-02-21 | 8 - 15 | 8 - 16 | 1.3.21 - 1.4.20 | 1.5.8 - 2.5.12 | 3.4 - 3.6, 4.0 - 4.2 | <https://github.com/gradle/gradle/releases/tag/v6.9.4> |
| 5 | 2018-11-23 | 2019-11-08 | 2019-11-08 | 5.6.4 | 2019-10-31 | 8 - 12 | N/A | N/A | N/A | N/A | <https://github.com/gradle/gradle/releases/tag/v5.6.4> |
| 4 | 2017-06-14 | 2018-11-26 | 2018-11-26 | 4.10.3 | 2018-12-04 | 8 - 10 | N/A | N/A | N/A | N/A | <https://github.com/gradle/gradle/releases/tag/v4.10.3> |
| 3 | 2016-08-15 | 2017-06-14 | 2017-06-14 | 3.5.1 | 2017-06-16 | 8 | N/A | N/A | N/A | N/A | <https://github.com/gradle/gradle/releases/tag/v3.5.1> |
| 2 | 2014-07-01 | 2016-08-15 | 2016-08-15 | 2.14.1 | 2016-07-18 | 8 | N/A | N/A | N/A | N/A | <https://github.com/gradle/gradle/releases/tag/v2.14.1> |
| 1 | 2012-06-12 | 2014-07-01 | 2014-07-01 | 1.12.0 | 2014-04-29 | N/A | N/A | N/A | N/A | N/A | <https://github.com/gradle/gradle/releases/tag/v1.12.0> |

Changelog link template: `https://github.com/gradle/gradle/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2022-11-27
- **category**: app
- **tags**: build-tool java-runtime
- **iconSlug**: gradle
- **permalink**: /gradle
- **versionCommand**: gradle --version
- **releasePolicyLink**: <https://docs.gradle.org/current/userguide/feature_lifecycle.html#eol_support>
- **eoasColumn**: true
- **eolColumn**: Critical Bug and Security Fixes

### Custom fields

- **name**: runningJavaVersions; **display**: api-only; **label**: Java (running); **description**: Java support for running Gradle; **link**: <https://docs.gradle.org/current/userguide/compatibility.html>
- **name**: testedJavaVersions; **display**: api-only; **label**: Java; **description**: Java support for compiling/testing/…; **link**: <https://docs.gradle.org/current/userguide/compatibility.html>
- **name**: testedKotlinVersions; **display**: api-only; **label**: Kotlin; **description**: Kotlin support for compiling/testing/…; **link**: <https://docs.gradle.org/current/userguide/compatibility.html>
- **name**: testedGroovyVersions; **display**: api-only; **label**: Groovy; **description**: Groovy support for compiling/testing/…; **link**: <https://docs.gradle.org/current/userguide/compatibility.html>
- **name**: testedAndroidVersions; **display**: api-only; **label**: Android; **description**: Android support for compiling/testing/…; **link**: <https://docs.gradle.org/current/userguide/compatibility.html>

### Identifiers

- **purl**: `pkg:github/gradle/gradle`
- **repology**: gradle
- **cpe**: `cpe:/a:gradle:gradle`
- **cpe**: `cpe:2.3:a:gradle:gradle`

### Auto

- **methods**:
  - **git**: <https://github.com/gradle/gradle.git>; regex_exclude: `^v?[0-2]\.`
