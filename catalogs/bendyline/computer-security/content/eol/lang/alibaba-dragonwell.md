---
id: "eol-alibaba-dragonwell"
title: "Alibaba Dragonwell end-of-life and support dates"
aliases:
  - "Alibaba Dragonwell"
  - "alibaba-dragonwell"
  - "dragonwell"
eol:
  product: "alibaba-dragonwell"
  category: "lang"
---

# Alibaba Dragonwell end-of-life and support dates

> [Alibaba Dragonwell](https://dragonwell-jdk.io/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK) with long-term support and patches from
> Alibaba. It is available in two editions: a Standard Edition for general usage and an Extended
> Edition optimized for the Alibaba cloud. Both editions are certified using the [AQAvit quality
> verification suite](https://adoptium.net/aqavit/). It is available on Linux, Windows, and Docker.

Dragonwell builds are only released for LTS OpenJDK releases (8, 11, 17, 21...), and following the
OpenJDK release cadence — a new major version every two years (since 2021) supported for at least
four years with quarterly maintenance/security updates (typically January, April, July, and October).

Dragonwell is one of the many builds of OpenJDK. For recommendations on which JDK build to use,
check out [whichjdk.com](https://whichjdk.com/#alibaba-dragonwell).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 25 | 2025-09-24 | Yes | 2029-09-30 | 25.0.5.1.6+2 | 2026-11-19 | <https://github.com/dragonwell-project/dragonwell25/wiki/Alibaba-Dragonwell-25-Standard-Edition-Release-Notes> |
| 21 | 2023-11-24 | Yes | 2029-11-30 | 21.0.13.1.14+2 | 2026-11-19 | <https://github.com/dragonwell-project/dragonwell21/wiki/Alibaba-Dragonwell-21-Standard-Edition-Release-Notes> |
| 17 | 2021-10-18 | Yes | 2027-09-30 | 17.0.21.1.22+2 | 2026-11-19 | <https://github.com/dragonwell-project/dragonwell17/wiki/Alibaba-Dragonwell-17-Standard-Edition-Release-Notes> |
| 11 | 2020-07-20 | Yes | 2027-09-30 | 11.0.33.1.29+1 | 2026-12-01 | <https://github.com/dragonwell-project/dragonwell11/wiki/Alibaba-Dragonwell-11-Standard-Edition-Release-Notes> |
| 8 | 2019-06-24 | Yes | 2026-06-30 | 8.31.30 | 2026-12-01 | <https://github.com/dragonwell-project/dragonwell8/wiki/Alibaba-Dragonwell8-Standard-Edition-Release-Notes> |

Changelog link template: `https://github.com/dragonwell-project/dragonwell__RELEASE_CYCLE__/wiki/Alibaba-Dragonwell-__RELEASE_CYCLE__-Standard-Edition-Release-Notes`

## Product details

- **addedAt**: 2023-04-07
- **category**: lang
- **tags**: alibaba java-distribution
- **iconSlug**: openjdk
- **permalink**: /alibaba-dragonwell
- **versionCommand**: java -version
- **releasePolicyLink**: <https://github.com/dragonwell-project/dragonwell21/wiki/Alibaba-Dragonwell-Support>

### Alternate urls

- /dragonwell

### Identifiers

- **repology**: jdk8-dragonwell-extended
- **repology**: jdk8-dragonwell-standard
- **repology**: jdk17-dragonwell-standard
- **repology**: jdk11-dragonwell-extended
- **repology**: jdk11-dragonwell-standard
- **purl**: `pkg:docker/alibabadragonwell/dragonwell`
- **purl**: `pkg:rpm/aliyun/java-1.8.0-alibaba-dragonwell?repository_url=http://mirrors.aliyun.com/alinux/2.1903/plus/x86_64/`

### Auto

- **methods**:
  - **git**: <https://github.com/dragonwell-project/dragonwell8.git>; **template**: `{{version}}`
    - **regex**:
      - `^dragonwell-standard-(?P<version>[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell-(?P<version>[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell-(?P<version>[\d\.\+]+)-GA$`
      - `^v(?P<version>[\d\.\+]+)-GA$`
  - **git**: <https://github.com/dragonwell-project/dragonwell11.git>; **template**: `{{version}}`
    - **regex**:
      - `^dragonwell-standard-(?P<version>[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell[-_](?P<version>[\d\.\+]+)_.+-ga$`
  - **git**: <https://github.com/dragonwell-project/dragonwell17.git>; **template**: `{{version}}`
    - **regex**:
      - `^dragonwell-standard-(?P<version>17[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell-(?P<version>17[\d\.\+]+)_jdk.+-ga$`
      - `^jdk-(?P<version>17[\d\.\+]+)-ga$`
  - **git**: <https://github.com/dragonwell-project/dragonwell21.git>; **template**: `{{version}}`
    - **regex**:
      - `^dragonwell-standard-(?P<version>21[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell-(?P<version>21[\d\.\+]+)_jdk.+-ga$`
      - `^jdk-(?P<version>21[\d\.\+]+)-ga$`
  - **git**: <https://github.com/dragonwell-project/dragonwell25.git>; **template**: `{{version}}`
    - **regex**:
      - `^dragonwell-standard-(?P<version>25[\d\.\+]+)_jdk.+-ga$`
      - `^dragonwell-(?P<version>25[\d\.\+]+)_jdk.+-ga$`
      - `^jdk-(?P<version>25[\d\.\+]+)-ga$`
  - release_table: <https://github.com/dragonwell-project/dragonwell21/wiki/Alibaba-Dragonwell-Support>
    - **fields**:
      - **releaseCycle**: Dragonwell Version
      - **eol**:
        - **column**: End of Public Updates
        - **regex**: ^.\*(?P\<date\>\\w\{3\} \\d\{4\}).\*\$
        - **template**: `{{date}}`
