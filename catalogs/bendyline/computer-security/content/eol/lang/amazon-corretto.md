---
id: "eol-amazon-corretto"
title: "Amazon Corretto end-of-life and support dates"
aliases:
  - "Amazon Corretto"
  - "amazon-corretto"
  - "corretto"
eol:
  product: "amazon-corretto"
  category: "lang"
---

# Amazon Corretto end-of-life and support dates

> [Amazon Corretto](https://aws.amazon.com/corretto/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK) with long-term support and patches from
> Amazon. Corretto is certified using the Java Technical Compatibility Kit (TCK) to ensure it meets
> the Java SE standard. It is available on Linux, Windows, macOS and Docker.

{: .note}

> Amazon [extended the support for Corretto 8 and 11 in October 2024](https://aws.amazon.com/about-aws/whats-new/2024/10/extension-eol-dates-amazon-corretto-8-11/).
> For Corretto 8 — JavaFX is not included in this extension, and it will no longer be included with Corretto 8 after March 2026.

Corretto follows the same cadence as OpenJDK:

- A 6-month rapid-release cycle.
- A new LTS release every 2 years (every fourth OpenJDK release).

LTS releases include performance enhancements and security updates, both from the upstream OpenJDK
project and from Amazon. The list of Amazon patches can be seen in [each version's documentation](https://docs.aws.amazon.com/corretto/).
Updates are planned to be released quarterly, but urgent fixes (including security) outside the
regular quarterly cycle may occur.

Corretto is one of the many builds of OpenJDK. For recommendations on which JDK build to use, check
out [whichjdk.com](https://whichjdk.com/#amazon-corretto).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-17 |  | 2027-04-30 | 27.0.1.1.4 | 2026-11-17 | <https://github.com/corretto/corretto-27/releases/tag/27.0.1.1.4> |
| 26 | 2026-03-17 |  | 2026-10-31 | 26.0.2.11.1 | 2026-08-18 | <https://github.com/corretto/corretto-26/releases/tag/26.0.2.11.1> |
| 25 | 2025-09-17 | Yes | 2032-10-31 | 25.0.5.1.2 | 2026-11-17 | <https://github.com/corretto/corretto-25/releases/tag/25.0.5.1.2> |
| 24 | 2025-03-24 |  | 2025-10-31 | 24.0.2.12.1 | 2025-07-16 | <https://github.com/corretto/corretto-24/releases/tag/24.0.2.12.1> |
| 23 | 2024-09-18 |  | 2025-04-30 | 23.0.2.7.1 | 2025-01-21 | <https://github.com/corretto/corretto-23/releases/tag/23.0.2.7.1> |
| 22 | 2024-03-19 |  | 2024-10-15 | 22.0.2.9.1 | 2024-07-16 | <https://github.com/corretto/corretto-22/releases/tag/22.0.2.9.1> |
| 21 | 2023-08-21 | Yes | 2030-10-31 | 21.0.13.1.2 | 2026-11-17 | <https://github.com/corretto/corretto-21/releases/tag/21.0.13.1.2> |
| 20 | 2023-03-21 |  | 2023-10-17 | 20.0.2.10.1 | 2023-08-23 | <https://github.com/corretto/corretto-20/releases/tag/20.0.2.10.1> |
| 19 | 2022-08-17 |  | 2023-04-19 | 19.0.2.7.1 | 2023-01-17 | <https://github.com/corretto/corretto-19/releases/tag/19.0.2.7.1> |
| 18 | 2022-02-26 |  | 2022-10-18 | 18.0.2.9.1 | 2022-07-19 | <https://github.com/corretto/corretto-18/releases/tag/18.0.2.9.1> |
| 17 | 2021-08-24 | Yes | 2029-10-31 | 17.0.21.1.2 | 2026-11-17 | <https://github.com/corretto/corretto-17/releases/tag/17.0.21.1.2> |
| 16 | 2021-03-16 |  | 2021-10-19 | 16.0.2.7.1 | 2022-04-19 | <https://github.com/corretto/corretto-jdk/blob/release-16.0.2.7.1/CHANGELOG.md> |
| 15 | 2020-08-26 |  | 2021-04-20 | 15.0.2.7.1 | 2021-01-22 | <https://github.com/corretto/corretto-jdk/blob/216fca10a21d6a26ca2846d4ca2861ea644a7a1e/CHANGELOG.md#january-2021-critical-patch-update-corretto-version-150271> |
| 11 | 2019-02-18 | Yes | 2032-01-31 | 11.0.33.1.1 | 2026-11-18 | <https://github.com/corretto/corretto-11/releases/tag/11.0.33.1.1> |
| 8 | 2019-01-31 | Yes | 2030-12-31 | 8.514.01.1 | 2026-11-18 | <https://github.com/corretto/corretto-8/releases/tag/8.514.01.1> |

Changelog link template: `https://github.com/corretto/corretto-__RELEASE_CYCLE__/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2023-02-09
- **category**: lang
- **tags**: amazon java-distribution
- **iconSlug**: openjdk
- **permalink**: /amazon-corretto
- **versionCommand**: java -version
- **releasePolicyLink**: <https://aws.amazon.com/corretto/faqs/>

### Alternate urls

- /corretto

### Identifiers

- **cpe**: `cpe:/a:amazon:corretto`
- **cpe**: `cpe:2.3:a:amazon:corretto`
- **purl**: `pkg:docker/library/amazoncorretto`
- **purl**: `pkg:github/corretto/corretto-27`
- **purl**: `pkg:github/corretto/corretto-26`
- **purl**: `pkg:github/corretto/corretto-25`
- **purl**: `pkg:github/corretto/corretto-24`
- **purl**: `pkg:github/corretto/corretto-23`
- **purl**: `pkg:github/corretto/corretto-22`
- **purl**: `pkg:github/corretto/corretto-21`
- **purl**: `pkg:github/corretto/corretto-20`
- **purl**: `pkg:github/corretto/corretto-19`
- **purl**: `pkg:github/corretto/corretto-18`
- **purl**: `pkg:github/corretto/corretto-17`
- **purl**: `pkg:github/corretto/corretto-11`
- **purl**: `pkg:github/corretto/corretto-8`

### Auto

- **methods**:
  - github_releases: corretto/corretto-jdk; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-8; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-11; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-17; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-18; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-19; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-20; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-21; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-22; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-23; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-24; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-25; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-26; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
  - github_releases: corretto/corretto-27; **regex**: `^(?P<version>[\d\.]+)$`; **template**: `{{version}}`
