---
id: "eol-kotlin"
title: "Kotlin end-of-life and support dates"
aliases:
  - "Kotlin"
  - "kotlin"
  - "kotlinlang"
eol:
  product: "kotlin"
  category: "lang"
---

# Kotlin end-of-life and support dates

> [Kotlin](https://kotlinlang.org/) is a cross-platform, statically typed, general-purpose
> programming language with type inference. Kotlin is designed to interoperate fully with Java, and
> the JVM version of Kotlin's standard library depends on the Java Class Library, but type inference
> allows its syntax to be more concise. Kotlin mainly targets the JVM, but also compiles to
> JavaScript (e.g., for frontend web applications using React) or native code (via LLVM); e.g., for
> native iOS apps sharing business logic with Android apps.

Kotlin has an [official security support policy](https://kotlinlang.org/docs/releases.html#standard-library-security-support), introduced with Kotlin 2.4.0: each release cycle (2.x) receives security fixes for the JVM standard library for 18 months from the release date of its .0 version. Security fixes are backported to every still-supported cycle and published simultaneously. Release cycles before 2.4 are not covered by this policy.

Only the latest stable release sees active development and [gets bug fixes](https://kotlinlang.org/docs/kotlin-evolution.html#dealing-with-compiler-bugs): still-supported older cycles receive only security backports.

Beyond the public policy, JetBrains offers [Kotlin Long-Term Security Support](https://kotlinlang.org/lts/), a paid subscription under which security fixes are backported to the components and versions agreed with the customer, including release cycles before 2.4 and components beyond the JVM standard library (compiler and build plugins, kotlinx libraries, Ktor, Exposed, Compose Multiplatform). Patched builds are delivered from a subscriber-only repository, and the support window is agreed per subscription.

## [API Compatibility](https://kotlinlang.org/docs/whatsnew16.html#supporting-previous-api-versions-for-a-longer-period)

Development is supported for three previous API versions, along with the current stable one.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.5 | 2026-12-02 | 2028-06-02 | 2.5.0 | 2026-12-02 | <https://github.com/JetBrains/kotlin/releases/tag/v2.5.0> |
| 2.4 | 2026-06-03 | 2027-12-03 | 2.4.21 | 2026-10-08 | <https://github.com/JetBrains/kotlin/releases/tag/v2.4.21> |
| 2.3 | 2025-12-16 | 2026-06-03 | 2.3.21 | 2026-04-23 | <https://github.com/JetBrains/kotlin/releases/tag/v2.3.21> |
| 2.2 | 2025-06-23 | 2025-12-16 | 2.2.21 | 2025-10-23 | <https://github.com/JetBrains/kotlin/releases/tag/v2.2.21> |
| 2.1 | 2024-11-27 | 2025-06-23 | 2.1.21 | 2025-05-13 | <https://github.com/JetBrains/kotlin/releases/tag/v2.1.21> |
| 2.0 | 2024-05-21 | 2024-11-27 | 2.0.21 | 2024-10-10 | <https://github.com/JetBrains/kotlin/releases/tag/v2.0.21> |
| 1.9 | 2023-07-06 | 2024-05-21 | 1.9.25 | 2024-07-19 | <https://github.com/JetBrains/kotlin/releases/tag/v1.9.25> |
| 1.8 | 2022-12-28 | 2023-07-06 | 1.8.22 | 2023-06-08 | <https://github.com/JetBrains/kotlin/releases/tag/v1.8.22> |
| 1.7 | 2022-06-09 | 2022-12-28 | 1.7.22 | 2022-11-28 | <https://github.com/JetBrains/kotlin/releases/tag/v1.7.22> |
| 1.6 | 2021-11-15 | 2022-06-09 | 1.6.21 | 2022-04-20 | <https://github.com/JetBrains/kotlin/releases/tag/v1.6.21> |
| 1.5 | 2021-04-26 | 2021-11-29 | 1.5.32 | 2021-11-29 | <https://github.com/JetBrains/kotlin/releases/tag/v1.5.32> |
| 1.4 | 2020-08-14 | 2021-04-26 | 1.4.32 | 2021-03-30 | <https://github.com/JetBrains/kotlin/releases/tag/v1.4.32> |
| 1.3 | 2018-10-29 | 2020-08-14 | 1.3.72 | 2020-04-15 | <https://github.com/JetBrains/kotlin/releases/tag/v1.3.72> |

Changelog link template: `https://github.com/JetBrains/kotlin/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2021-11-17
- **category**: lang
- **tags**: jetbrains
- **iconSlug**: kotlin
- **permalink**: /kotlin
- **versionCommand**: kotlinc-native -version
- **releasePolicyLink**: <https://kotlinlang.org/docs/releases.html#standard-library-security-support>

### Alternate urls

- /kotlinlang

### Identifiers

- **purl**: `pkg:maven/org.jetbrains.kotlin/kotlin-stdlib`
- **purl**: `pkg:github/JetBrains/kotlin`
- **repology**: kotlin
- **cpe**: `cpe:2.3:a:jetbrains:kotlin`

### Auto

- **methods**:
  - github_releases: JetBrains/kotlin
