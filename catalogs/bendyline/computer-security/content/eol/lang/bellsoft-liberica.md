---
id: "eol-bellsoft-liberica"
title: "Bellsoft Liberica JDK end-of-life and support dates"
aliases:
  - "Bellsoft Liberica JDK"
  - "bellsoft-liberica"
  - "liberica"
eol:
  product: "bellsoft-liberica"
  category: "lang"
---

# Bellsoft Liberica JDK end-of-life and support dates

> [BellSoft Liberica JDK](https://bell-sw.com/libericajdk/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK) that is tested and verified to be
> compliant with the Java SE specification using OpenJDK Technology Compatibility Kit test suite for
> Linux, Windows, macOS, and Solaris operating systems.

Liberica JDK builds are available for Java 6 and greater. It follows the same cadence as OpenJDK:

- a 6-month rapid-release cycle since the release of Java 10,
- a new LTS release every 3 years (every sixth OpenJDK release) after the release of OpenJDK 11,
- a new LTS release every 2 years (every fourth OpenJDK release) after the release of OpenJDK 17.

Following the upstream OpenJDK project, Liberica JDK updates are released quarterly. LTS versions
are supported at least 2 years (but usually much more), and non-LTS are only supported for 6 months.

For LTS releases, [commercial support can be purchased](https://bell-sw.com/support/) with at least
8 years (from the initial release) of access to bug fixes, security updates, and other fixes as
needed.

Liberica JDK is one of the many builds of OpenJDK. For recommendations on which JDK build to use,
check out [whichjdk.com](https://whichjdk.com/#bellsoft-liberica-jdk).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Public support | Commercial support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-16 |  | 2027-03-09 |  | 27.0.1.1+5 | 2026-11-18 |  |
| 26 | 2026-03-18 |  | 2026-09-16 |  | 26.0.2.1+1 | 2026-08-19 |  |
| 25 | 2025-09-16 | Yes | 2031-09-30 | 2034-03-31 | 25.0.5.1+5 | 2026-11-18 |  |
| 24 | 2025-03-19 |  | 2025-09-16 |  | 24.0.2+12 | 2025-07-16 |  |
| 23 | 2024-09-18 |  | 2025-03-18 |  | 23.0.2+9 | 2025-01-23 |  |
| 22 | 2024-03-20 |  | 2024-09-17 |  | 22.0.2+11 | 2024-07-17 |  |
| 21 | 2023-09-20 | Yes | 2029-12-31 | 2032-03-31 | 21.0.13.1+6 | 2026-11-18 | <https://docs.bell-sw.com/liberica-jdk/21.0.2b14/general/release-notes/> |
| 20 | 2023-03-22 |  | 2023-09-19 |  | 20.0.2+10 | 2023-07-20 |  |
| 19 | 2022-09-21 |  | 2023-03-21 |  | 19.0.2+9 | 2023-01-18 |  |
| 18 | 2022-03-23 |  | 2022-09-20 |  | 18.0.2.1+1 | 2022-08-25 | <https://docs.bell-sw.com/liberica-jdk/18.0.2b10/general/release-notes/> |
| 17 | 2021-09-17 | Yes | 2027-10-31 | 2030-03-31 | 17.0.21.1+6 | 2026-11-18 | <https://docs.bell-sw.com/liberica-jdk/17.0.10b13/general/release-notes/> |
| 16 | 2021-03-19 |  | 2021-09-14 |  | 16.0.2+7 | 2021-07-23 |  |
| 15 | 2020-09-17 |  | 2021-03-16 |  | 15.0.2+10 | 2021-01-22 | <https://docs.bell-sw.com/liberica-jdk/15.0.2b8/general/release-notes/> |
| 14 | 2020-03-19 |  | 2020-09-16 |  | 14.0.2+13 | 2020-07-14 |  |
| 13 | 2019-09-26 |  | 2020-03-17 |  | 13.0.2+9 | 2020-01-16 |  |
| 12 | 2019-03-22 |  | 2019-09-17 |  | 12.0.2 | 2019-07-20 | <https://docs.bell-sw.com/liberica-jdk/12.0.2b10/general/release-notes/> |
| 11 | 2018-10-08 | Yes | 2027-10-31 | 2032-03-31 | 11.0.33.1+5 | 2026-11-18 |  |
| 10 | 2018-03-21 |  | 2018-09-25 |  | 10.0.2 | 2018-08-05 |  |
| 8 | 2014-03-18 | Yes | 2030-12-31 | 2031-03-31 | 8u514+5 | 2026-11-18 |  |
| 7 | 2011-07-11 | Yes | 2022-07-31 | 2028-03-31 | unknown |  | None |
| 6 | 2006-12-12 | Yes | 2018-12-31 | 2028-03-31 | unknown |  | None |

Changelog link template: `https://docs.bell-sw.com/liberica-jdk/{{'__LATEST__'|replace:'+','b'}}/general/release-notes/`

## Product details

- **addedAt**: 2023-05-21
- **category**: lang
- **tags**: bellsoft java-distribution
- **iconSlug**: openjdk
- **permalink**: /bellsoft-liberica
- **versionCommand**: java -version
- **releasePolicyLink**: <https://bell-sw.com/support/>
- **eolColumn**: Public support
- **eoesColumn**: Commercial support

### Alternate urls

- /liberica

### Identifiers

- **purl**: `pkg:docker/bellsoft/liberica-openjdk-alpine`
- **purl**: `pkg:docker/bellsoft/liberica-openjre-alpine`
- **purl**: `pkg:docker/bellsoft/liberica-openjdk-alpine-musl`
- **purl**: `pkg:docker/bellsoft/liberica-openjre-alpine-musl`
- **purl**: `pkg:docker/bellsoft/liberica-openjdk-debian`
- **purl**: `pkg:docker/bellsoft/liberica-openjre-debian`
- **purl**: `pkg:docker/bellsoft/liberica-openjdk-centos`
- **purl**: `pkg:docker/bellsoft/liberica-openjre-centos`
- **purl**: `pkg:oci/liberica-openjdk-alpine?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjre-alpine?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjdk-alpine-musl?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjre-alpine-musl?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjdk-debian?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjre-debian?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjdk-centos?repository_url=ghcr.io/bell-sw`
- **purl**: `pkg:oci/liberica-openjre-centos?repository_url=ghcr.io/bell-sw`
- **repology**: liberica-jdk-11-full
- **repology**: liberica-jdk-11
- **repology**: liberica-jdk-11-lite
- **repology**: liberica-jdk-17-full
- **repology**: liberica-jdk-21-full
- **repology**: liberica-jdk-8-full
- **repology**: liberica-jdk-full
- **repology**: liberica-jre-11
- **purl**: `pkg:scoop/liberica-jdk`
- **purl**: `pkg:scoop/liberica-lts-jdk`
- **purl**: `pkg:scoop/liberica-lite-jdk`
- **purl**: `pkg:scoop/liberica-lite-lts-jdk`
- **purl**: `pkg:scoop/liberica-full-jdk`
- **purl**: `pkg:scoop/liberica-full-lts-jdk`
- **purl**: `pkg:scoop/liberica-jre`
- **purl**: `pkg:scoop/liberica-lts-jre`
- **purl**: `pkg:scoop/liberica-full-jre`
- **purl**: `pkg:scoop/liberica-full-lts-jre`
- **purl**: `pkg:scoop/liberica8-jre`
- **purl**: `pkg:scoop/liberica8-jdk`
- **purl**: `pkg:scoop/liberica8-full-jre`
- **purl**: `pkg:scoop/liberica8-full-jdk`
- **purl**: `pkg:scoop/liberica11-jre`
- **purl**: `pkg:scoop/liberica11-jdk`
- **purl**: `pkg:scoop/liberica11-full-jre`
- **purl**: `pkg:scoop/liberica11-full-jdk`
- **purl**: `pkg:scoop/liberica11-lite-jdk`
- **purl**: `pkg:scoop/liberica12-jre`
- **purl**: `pkg:scoop/liberica12-jdk`
- **purl**: `pkg:scoop/liberica12-lite-jdk`
- **purl**: `pkg:scoop/liberica13-jre`
- **purl**: `pkg:scoop/liberica13-jdk`
- **purl**: `pkg:scoop/liberica13-full-jre`
- **purl**: `pkg:scoop/liberica13-full-jdk`
- **purl**: `pkg:scoop/liberica13-lite-jdk`
- **purl**: `pkg:scoop/liberica14-jre`
- **purl**: `pkg:scoop/liberica14-jdk`
- **purl**: `pkg:scoop/liberica14-full-jre`
- **purl**: `pkg:scoop/liberica14-full-jdk`
- **purl**: `pkg:scoop/liberica14-lite-jdk`
- **purl**: `pkg:scoop/liberica15-jre`
- **purl**: `pkg:scoop/liberica15-jdk`
- **purl**: `pkg:scoop/liberica15-full-jre`
- **purl**: `pkg:scoop/liberica15-lite-jdk`
- **purl**: `pkg:scoop/liberica15-full-jdk`
- **purl**: `pkg:scoop/liberica16-jre`
- **purl**: `pkg:scoop/liberica16-jdk`
- **purl**: `pkg:scoop/liberica16-full-jre`
- **purl**: `pkg:scoop/liberica16-full-jdk`
- **purl**: `pkg:scoop/liberica16-lite-jdk`
- **purl**: `pkg:scoop/liberica17-jre`
- **purl**: `pkg:scoop/liberica17-jdk`
- **purl**: `pkg:scoop/liberica17-full-jre`
- **purl**: `pkg:scoop/liberica17-full-jdk`
- **purl**: `pkg:scoop/liberica17-lite-jdk`
- **purl**: `pkg:chocolatey/liberica11jdk`
- **purl**: `pkg:chocolatey/liberica11jdkfull`
- **purl**: `pkg:chocolatey/liberica11jre`
- **purl**: `pkg:chocolatey/liberica11jrefull`
- **purl**: `pkg:chocolatey/liberica17jdk`
- **purl**: `pkg:chocolatey/liberica17jdkfull`
- **purl**: `pkg:chocolatey/liberica17jdklite`
- **purl**: `pkg:chocolatey/liberica17jre`
- **purl**: `pkg:chocolatey/liberica17jrefull`
- **purl**: `pkg:chocolatey/liberica21jdk`
- **purl**: `pkg:chocolatey/liberica21jdkfull`
- **purl**: `pkg:chocolatey/liberica21jdklite`
- **purl**: `pkg:chocolatey/liberica21jre`
- **purl**: `pkg:chocolatey/liberica21jrefull`
- **purl**: `pkg:chocolatey/liberica8jdk`
- **purl**: `pkg:chocolatey/liberica8jre`
- **purl**: `pkg:chocolatey/libericajdk`
- **purl**: `pkg:chocolatey/libericajdkfull`
- **purl**: `pkg:chocolatey/libericajdklite`
- **purl**: `pkg:chocolatey/libericajre`
- **purl**: `pkg:chocolatey/libericajrefull`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.8`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.11`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.14`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.15`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.16`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.17`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.18`
- **purl**: `pkg:winget/BellSoft.LibericaJDK.19`
- **purl**: `pkg:apk/alpine/bellsoft-java11?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java11-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java11-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java11-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java15?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java15-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java15-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java16?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java16-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java16-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java16-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java17?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java17-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java17-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java17-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java18?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java18-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java18-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java18-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java19?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java19-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java19-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java19-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java20?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java20-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java20-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java20-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java21?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java21-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java21-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java21-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java22?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java22-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java22-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java22-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java23?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java23-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java23-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java23-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java8?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java8-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java8-runtime?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:apk/alpine/bellsoft-java8-runtime-lite?repository_url=https://apk.bell-sw.com/main`
- **purl**: `pkg:rpm/bellsoft-java11?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java11-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java11-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java11-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java11-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java12?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java12-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java13?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java13-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java13-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java13-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java13-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java14?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java14-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java14-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java14-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java14-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java15?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java15-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java15-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java15-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java15-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java16?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java16-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java16-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java16-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java16-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java17?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java17-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java17-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java17-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java17-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java18?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java18-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java18-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java18-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java18-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java19?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java19-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java19-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java19-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java19-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java20?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java20-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java20-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java20-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java20-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java21?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java21-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java21-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java21-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java21-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java22?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java22-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java22-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java22-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java22-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java23?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java23-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java23-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java23-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java23-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java8?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java8-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java8-lite?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java8-runtime?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:rpm/bellsoft-java8-runtime-full?repository_url=https://yum.bell-sw.com`
- **purl**: `pkg:github/bell-sw/liberica`

### Auto

- **methods**:
  - github_releases: bell-sw/Liberica; **template**: `{{version}}`
    - **regex**:
      - `^(?P<version>[0-9.u+]+)$`
      - ^OpenJDK (?P\<version\>\[0-9.u+\]+)\$
