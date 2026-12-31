---
id: "eol-eclipse-temurin"
title: "Eclipse Temurin end-of-life and support dates"
aliases:
  - "Eclipse Temurin"
  - "eclipse-temurin"
  - "temurin"
eol:
  product: "eclipse-temurin"
  category: "lang"
---

# Eclipse Temurin end-of-life and support dates

> [Eclipse Temurin](https://adoptium.net/temurin/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK). Temurin is certified using the Oracle
> Java Compatibility Kit (JCK) to demonstrate that it is a compatible implementation of the Java
> specification. Temurin releases must also pass the [AQAvit quality verification suite](https://adoptium.net/aqavit/)
> to ensure they are ready for production usage. It is available on Linux, Windows, macOS, AIX,
> Solaris and Docker.

Eclipse Temurin is part of the [Eclipse Adoptium project](https://adoptium.net/about/), a top-level
project of the Eclipse Foundation. The frequency and support of Temurin releases is guided by the
frequency and support of OpenJDK releases.

Following OpenJDK, Temurin provides a new feature release every six months. Those releases are
supported for six months. Every two years (since 2021), one feature release is designated as a
LTS release and is supported for at least four years.

Temurin is one of the many builds of OpenJDK. For recommendations on which JDK build to use, check
out [whichjdk.com](https://whichjdk.com/#adoptium-eclipse-temurin).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-22 |  | 2027-03-09 | 27.0.1.1+4 | 2026-11-18 | <https://github.com/adoptium/temurin27-binaries/releases/tag/jdk-27.0.1.1+4> |
| 26 | 2026-03-23 |  | 2026-09-22 | 26.0.2.1+1 | 2026-08-25 | <https://github.com/adoptium/temurin26-binaries/releases/tag/jdk-26.0.2.1+1> |
| 25 | 2025-09-22 | Yes | 2033-09-30 | 25.0.5.1+2 | 2026-11-18 | <https://github.com/adoptium/temurin25-binaries/releases/tag/jdk-25.0.5.1+2> |
| 24 | 2025-03-20 |  | 2025-09-22 | 24.0.2+12 | 2025-07-17 | <https://github.com/adoptium/temurin24-binaries/releases/tag/jdk-24.0.2+12> |
| 23 | 2024-09-17 |  | 2025-03-18 | 23.0.2+7 | 2025-01-23 | <https://github.com/adoptium/temurin23-binaries/releases/tag/jdk-23.0.2+7> |
| 22 | 2024-03-20 |  | 2024-09-17 | 22.0.2+9 | 2024-07-17 | <https://github.com/adoptium/temurin22-binaries/releases/tag/jdk-22.0.2+9> |
| 21 | 2023-10-10 | Yes | 2031-09-30 | 21.0.13.1+2 | 2026-11-18 | <https://github.com/adoptium/temurin21-binaries/releases/tag/jdk-21.0.13.1+2> |
| 20 | 2023-03-23 |  | 2023-09-19 | 20.0.2+9 | 2023-07-21 | <https://github.com/adoptium/temurin20-binaries/releases/tag/jdk-20.0.2+9> |
| 19 | 2022-09-26 |  | 2023-03-31 | 19.0.2+7 | 2023-01-20 | <https://github.com/adoptium/temurin19-binaries/releases/tag/jdk-19.0.2+7> |
| 18 | 2022-03-24 |  | 2022-09-30 | 18.0.2.1+1 | 2022-08-26 | <https://github.com/adoptium/temurin18-binaries/releases/tag/jdk-18.0.2.1+1> |
| 17 | 2021-09-22 | Yes | 2029-01-31 | 17.0.21.1+2 | 2026-11-18 | <https://github.com/adoptium/temurin17-binaries/releases/tag/jdk-17.0.21.1+2> |
| 11 | 2021-08-01 | Yes | 2032-01-31 | 11.0.33.1+1 | 2026-11-20 | <https://github.com/adoptium/temurin11-binaries/releases/tag/jdk-11.0.33.1+1> |
| 16 | 2021-07-30 |  | 2021-09-30 | 16.0.2+7 | 2021-07-30 | <https://github.com/adoptium/temurin16-binaries/releases/tag/jdk-16.0.2+7> |
| 8 | 2021-07-29 | Yes | 2032-12-31 | 8u514-b01 | 2026-11-19 | <https://github.com/adoptium/temurin8-binaries/releases/tag/jdk8u514-b01> |

Changelog link template: `https://github.com/adoptium/temurin__RELEASE_CYCLE__-binaries/releases/tag/jdk-__LATEST__`

## Product details

- **addedAt**: 2023-02-20
- **category**: lang
- **tags**: eclipse java-distribution
- **iconSlug**: eclipseadoptium
- **permalink**: /eclipse-temurin
- **versionCommand**: java -version
- **releasePolicyLink**: <https://adoptium.net/support/>

### Alternate urls

- /temurin

### Identifiers

- **purl**: `pkg:github/adoptium/temurin8-binaries`
- **purl**: `pkg:github/adoptium/temurin11-binaries`
- **purl**: `pkg:github/adoptium/temurin16-binaries`
- **purl**: `pkg:github/adoptium/temurin17-binaries`
- **purl**: `pkg:github/adoptium/temurin18-binaries`
- **purl**: `pkg:github/adoptium/temurin19-binaries`
- **purl**: `pkg:github/adoptium/temurin20-binaries`
- **purl**: `pkg:github/adoptium/temurin21-binaries`
- **purl**: `pkg:github/adoptium/temurin22-binaries`
- **purl**: `pkg:github/adoptium/temurin23-binaries`
- **purl**: `pkg:github/adoptium/temurin24-binaries`
- **purl**: `pkg:github/adoptium/temurin25-binaries`
- **purl**: `pkg:github/adoptium/temurin26-binaries`
- **purl**: `pkg:github/adoptium/temurin27-binaries`
- **repology**: temurin-bin
- **repology**: temurin-jre-bin
- **cpe**: `cpe:/a:eclipse:temurin`
- **cpe**: `cpe:2.3:a:eclipse:temurin`

### Auto

- **methods**:
  - github_releases: adoptium/temurin8-binaries; **regex**: `^jdk(?P<version>8u[\d]+(-[a-z][\d\.]+))$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin11-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin16-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin17-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin18-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin19-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin20-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin21-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin22-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin23-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin24-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin25-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin26-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - github_releases: adoptium/temurin27-binaries; **regex**: `^jdk-(?P<version>[\d\.+]+)$`; **template**: `{{version}}`
  - release_table: <https://adoptium.net/support/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Java Version
        - **regex**: `^Java\s+(?P<value>\d+)\s+\(LTS\)$`
      - **eol**:
        - **column**: End of Availability \[1\]
        - **regex**: ^(At least )?(?P\<value\>.+)\$
