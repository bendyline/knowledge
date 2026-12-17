---
id: "eol-microsoft-build-of-openjdk"
title: "Microsoft Build of OpenJDK end-of-life and support dates"
aliases:
  - "Microsoft Build of OpenJDK"
  - "microsoft-build-of-openjdk"
eol:
  product: "microsoft-build-of-openjdk"
  category: "lang"
---

# Microsoft Build of OpenJDK end-of-life and support dates

> The [Microsoft Build of OpenJDK](https://learn.microsoft.com/java/openjdk/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK) with long-term support and patches from
> Microsoft. Microsoft Build of OpenJDK is certified using the Oracle Java Compatibility Kit (JCK)
> to demonstrate that it is a compatible implementation of the Java specification. Microsoft Build
> of OpenJDK releases must also pass the [AQAvit quality verification suite](https://adoptium.net/aqavit/)
> to ensure they are ready for production usage. It is available on Linux, Windows, macOS, and as
> container images.

Microsoft only provides support for Microsoft Build of OpenJDK based on LTS OpenJDK releases (11, 17,
21...). The Microsoft Build of OpenJDK release cadence follows the OpenJDK release cadence, with a
new major version every two years (since 2021) supported for at least four years with quarterly
maintenance/security updates (typically January, April, July, and October).

Microsoft also provides [commercial support](https://learn.microsoft.com/java/openjdk/support#commercial-support)
for Microsoft Build of OpenJDK. The support policy follows [Microsoft's Modern Lifecycle
Policy](https://learn.microsoft.com/lifecycle/policies/modern).

Microsoft Build of OpenJDK is one of the many builds of OpenJDK. For recommendations on which JDK
build to use, check out [whichjdk.com](https://whichjdk.com/#microsoft-build-of-openjdk).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 25 | 2025-09-16 | Yes | 2030-09-30 | 25.0.5.1 | 2026-11-15 |
| 21 | 2023-09-19 | Yes | 2028-09-30 | 21.0.13.1 | 2026-11-15 |
| 17 | 2021-09-14 | Yes | 2027-09-30 | 17.0.21.1 | 2026-11-15 |
| 11 | 2019-01-21 | Yes | 2027-09-30 | 11.0.33.1 | 2026-11-17 |

Changelog link template: `https://learn.microsoft.com/java/openjdk/release-notes#openjdk-{{'__RELEASE_CYCLE__'|replace:'.',''}}`

## Product details

- **addedAt**: 2023-04-13
- **category**: lang
- **tags**: java-distribution microsoft
- **iconSlug**: openjdk
- **permalink**: /microsoft-build-of-openjdk
- **versionCommand**: java -version
- **releasePolicyLink**: <https://learn.microsoft.com/java/openjdk/support>

### Auto

- **methods**:
  - github_tags: microsoft/openjdk-jdk11u; **regex**: `^jdk-(?P<version>[\d\.]+)-ga$`; **template**: `{{version}}`
  - github_tags: microsoft/openjdk-jdk17u; **regex**: `^jdk-(?P<version>[\d\.]+)-ga$`; **template**: `{{version}}`
  - github_tags: microsoft/openjdk-jdk21u; **regex**: `^jdk-(?P<version>[\d\.]+)-ga$`; **template**: `{{version}}`
  - github_tags: microsoft/openjdk-jdk25u; **regex**: `^jdk-(?P<version>[\d\.]+)-ga$`; **template**: `{{version}}`
  - release_table: <https://learn.microsoft.com/en-us/java/openjdk/support#release-and-servicing-roadmap>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^OpenJDK (?P\<value\>\\d+) LTS\$
      - **eol**: Earliest end-of-support date
