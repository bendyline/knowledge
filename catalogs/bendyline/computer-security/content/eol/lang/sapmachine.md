---
id: "eol-sapmachine"
title: "SapMachine end-of-life and support dates"
aliases:
  - "SapMachine"
  - "sapmachine"
eol:
  product: "sapmachine"
  category: "lang"
---

# SapMachine end-of-life and support dates

> [SapMachine](https://sap.github.io/SapMachine/) is a [GPLv2 with CPE](https://openjdk.org/legal/gplv2+ce.html)
> licensed build of the Open Java Development Kit (OpenJDK) with long-term support and patches from
> SAP. SapMachine [is certified](https://github.com/SAP/SapMachine/wiki/Certification-and-Java-Compatibility)
> using the Java Technical Compatibility Kit (TCK) to ensure it meets the Java SE standard. It is
> available on Linux, Windows, macOS and Docker.

SapMachine follows the same release cadence as OpenJDK, with a 6-month rapid-release cycle.
There used to be a new LTS release every 3 years (every sixth OpenJDK release) but, after OpenJDK 17,
the LTS frequency was increased to every 2 years (every fourth OpenJDK release).

Updates are planned to be released quarterly, with performance enhancements and security updates.
Urgent fixes (including security) outside the regular quarterly cycle may occur.

SapMachine is one of the many builds of OpenJDK. For recommendations on which JDK build to use,
check out [whichjdk.com](https://whichjdk.com/#sapmachine).

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-15 |  | 2027-03-31 | 27.0.1.1 | 2026-11-17 |
| 26 | 2026-03-18 |  | 2026-09-15 | 26.0.2.1 | 2026-08-19 |
| 25 | 2025-09-16 | Yes | 2030-09-30 | 25.0.5.1 | 2026-11-17 |
| 24 | 2025-03-19 |  | 2025-09-16 | 24.0.2 | 2025-07-15 |
| 23 | 2024-09-18 |  | 2025-03-18 | 23.0.2 | 2025-01-22 |
| 22 | 2024-03-18 |  | 2024-09-17 | 22.0.2 | 2024-07-17 |
| 21 | 2023-09-18 | Yes | 2028-09-01 | 21.0.13.1 | 2026-11-17 |
| 20 | 2023-03-17 |  | 2023-09-19 | 20.0.2 | 2023-07-18 |
| 19 | 2022-09-19 |  | 2023-03-17 | 19.0.2 | 2023-01-17 |
| 18 | 2022-03-21 |  | 2022-09-19 | 18.0.2.1 | 2022-08-23 |
| 17 | 2021-09-14 | Yes | 2026-09-01 | 17.0.21.1 | 2026-11-17 |
| 16 | 2021-03-15 |  | 2021-09-14 | 16.0.2 | 2021-07-22 |
| 15 | 2020-09-16 |  | 2021-03-15 | 15.0.2 | 2021-01-22 |
| 14 | 2020-03-18 |  | 2020-09-16 | 14.0.2 | 2020-07-16 |
| 13 | 2019-09-18 |  | 2020-03-18 | 13.0.2 | 2020-01-16 |
| 12 | 2019-03-21 |  | 2019-09-18 | 12.0.2 | 2019-07-17 |
| 11 | 2019-01-16 | Yes | 2024-12-01 | 11.0.30 | 2026-01-20 |
| 10 | 2018-03-21 |  | 2018-09-25 | 10.0.2 | 2026-03-11 |

## Product details

- **addedAt**: 2023-06-26
- **category**: lang
- **tags**: sap java-distribution
- **iconSlug**: openjdk
- **permalink**: /sapmachine
- **versionCommand**: java -version
- **releasePolicyLink**: <https://sapmachine.io/docs/maintenance-and-support>

### Identifiers

- **purl**: `pkg:github/sap/sapmachine`

### Auto

- **methods**:
  - github_releases: SAP/SapMachine; **regex**: `^sapmachine-(?P<version>[\d\.]+)$`; **template**: `{{version}}`
