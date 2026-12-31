---
id: "eol-apache-groovy"
title: "Apache Groovy end-of-life and support dates"
aliases:
  - "Apache Groovy"
  - "apache-groovy"
  - "groovy"
  - "groovy-lang"
eol:
  product: "apache-groovy"
  category: "lang"
---

# Apache Groovy end-of-life and support dates

> [Apache Groovy](https://www.groovy-lang.org/) is a powerful, optionally typed and dynamic
> language, with static-typing and static compilation capabilities, for the Java platform
> aimed at improving developer productivity thanks to a concise, familiar and easy to learn
> syntax. It integrates smoothly with any Java program, and immediately delivers to your
> application powerful features, including scripting capabilities, Domain-Specific Language
> authoring, runtime and compile-time meta-programming and functional programming.

Apache Groovy does not have a fixed release policy. Its support policy states that each new major
version makes the previous major version go into maintenance. Versions that are into maintenance
are maintained for one or two bugfix releases and then discontinued, unless there are strong
requests to have certain things fixed for users that can absolutely not upgrade. Groovy 2.5 and
Groovy 3.0 are still supported because they are still in widespread use.

In Groovy 4.0, the groupId of the maven coordinates for Groovy have changed from
`org.codehaus.groovy` to `org.apache.groovy`.

Groovy releases have [the following JVM requirements](https://groovy.apache.org/download.html):

| Groovy | JVM Required (non-indy) | JVM Required (indy) |
| --- | :--- | --- |
| 6.0 | N/A | 17+ |
| 5.0 | N/A | 11+ |
| 4.0 | N/A | 8+ |
| 3.0 | 8+ | 8+ |
| 2.5 | 7+ | 7+ |
| 2.4 | 6+ | 7+ |

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Bug and Security Fixes | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.0 | 2026-09-19 | No | No | 6.0.2 | 2026-12-19 |  | <https://groovy-lang.org/changelogs/changelog-6.0.2.html> |
| 5.1 | 2026-08-15 | 2026-09-19 | No | 5.1.5 | 2026-12-19 |  | <https://groovy-lang.org/changelogs/changelog-5.1.5.html> |
| 5.0 | 2025-08-21 | 2026-08-15 | No | 5.0.8 | 2026-07-29 |  | <https://groovy-lang.org/changelogs/changelog-5.0.8.html> |
| 4.0 | 2022-01-25 | 2025-08-21 | No | 4.0.34 | 2026-12-19 |  | <https://groovy-lang.org/changelogs/changelog-4.0.34.html> |
| 3.0 | 2020-02-10 | 2022-01-25 | No | 3.0.25 | 2025-05-24 | 730 | <https://groovy-lang.org/changelogs/changelog-3.0.25.html> |
| 2.5 | 2018-05-30 | Yes | 2026-04-30 | 2.5.23 | 2023-08-19 |  | <https://groovy-lang.org/changelogs/changelog-2.5.23.html> |
| 2.4 | 2015-01-21 | Yes | Yes | 2.4.21 | 2020-11-30 |  | <https://groovy-lang.org/changelogs/changelog-2.4.21.html> |

Changelog link template: `https://groovy-lang.org/changelogs/changelog-__LATEST__.html`

## Product details

- **addedAt**: 2022-11-26
- **category**: lang
- **tags**: apache java-runtime
- **iconSlug**: apachegroovy
- **permalink**: /apache-groovy
- **versionCommand**: groovy --version
- **releasePolicyLink**: <https://groovy.apache.org/versioning.html>
- **eoasColumn**: true
- **eolColumn**: Bug and Security Fixes

### Alternate urls

- /groovy
- /groovy-lang

### Identifiers

- **repology**: groovy
- **cpe**: `cpe:/a:apache:groovy`
- **cpe**: `cpe:2.3:a:apache:groovy`
- **purl**: `pkg:maven/org.apache.groovy/groovy`
- **purl**: `pkg:maven/org.codehaus.groovy/groovy`
- **purl**: `pkg:maven/org.codehaus.groovy/groovy-all`
- **purl**: `pkg:github/apache/groovy`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/groovy.git>; **regex**: `^GROOVY_(?P<major>\d+)_(?P<minor>\d+)_(?P<patch>\d+)$`
