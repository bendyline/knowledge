---
id: "eol-apache-pulsar"
title: "Apache Pulsar end-of-life and support dates"
aliases:
  - "Apache Pulsar"
  - "apache-pulsar"
  - "pulsar"
eol:
  product: "apache-pulsar"
  category: "server-app"
---

# Apache Pulsar end-of-life and support dates

> [Apache Pulsar](https://pulsar.apache.org) is an open-source, distributed messaging and streaming
> platform built for the cloud.

The Pulsar project follows [a variant of Semantic Versioning (semver)](https://pulsar.apache.org/contribute/release-policy/#release-semantics),
replacing `major.minor.patch` with `LTS.feature.patch`. With this numbering system:

- a "major" version bump signals a new long-term support (LTS) release,
- a "minor" version bump signals a new feature release, and
- a "patch" version bump signals patches for bugs and security vulnerabilities.

Feature releases are released every 3 months. They are supported with bug and security fixes for 6
months.

LTS releases are released every 18 months. They are supported with bug and security fixes for 24
months, and with only security fixes for an additional 12 months.

Upgrades should be done linearly [as explained in Apache Pulsar documentation](https://pulsar.apache.org/contribute/release-policy/#compatibility-between-releases).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active Support | Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5.0 | 2026-10-05 | Yes | 2028-10-05 | 2029-10-05 | 5.0.2 | 2026-12-22 | <https://pulsar.apache.org/release-notes/versioned/pulsar-5.0.2/> |
| 4.2 | 2026-03-24 |  | 2026-09-24 | 2026-09-24 | 4.2.6 | 2026-12-22 | <https://pulsar.apache.org/release-notes/versioned/pulsar-4.2.6/> |
| 4.1 | 2025-09-08 |  | 2026-03-08 | 2026-03-08 | 4.1.3 | 2026-02-19 | <https://pulsar.apache.org/release-notes/versioned/pulsar-4.1.3/> |
| 4.0 | 2024-10-21 | Yes | 2026-10-21 | 2027-10-21 | 4.0.15 | 2026-12-22 | <https://pulsar.apache.org/release-notes/versioned/pulsar-4.0.15/> |
| 3.3 | 2024-06-05 |  | 2024-12-05 | 2024-12-05 | 3.3.9 | 2025-09-27 | <https://pulsar.apache.org/release-notes/versioned/pulsar-3.3.9/> |
| 3.2 | 2024-02-05 |  | 2024-08-05 | 2024-08-05 | 3.2.4 | 2024-08-01 | <https://pulsar.apache.org/release-notes/versioned/pulsar-3.2.4/> |
| 3.1 | 2023-08-10 |  | 2024-02-10 | 2024-02-10 | 3.1.3 | 2024-03-08 | <https://pulsar.apache.org/release-notes/versioned/pulsar-3.1.3/> |
| 3.0 | 2023-05-02 | Yes | 2025-05-02 | 2026-05-02 | 3.0.17 | 2026-04-27 | <https://pulsar.apache.org/release-notes/versioned/pulsar-3.0.17/> |
| 2.11 | 2023-01-11 |  | 2024-01-11 | 2024-01-11 | 2.11.4 | 2024-03-08 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.11.4/> |
| 2.10 | 2022-04-18 |  | 2023-04-18 | 2023-04-18 | 2.10.6 | 2024-03-08 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.10.6/> |
| 2.9 | 2021-12-20 |  | 2022-12-20 | 2022-12-20 | 2.9.5 | 2023-04-20 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.9.5/> |
| 2.8 | 2021-06-15 |  | 2022-06-15 | 2022-06-15 | 2.8.4 | 2022-10-04 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.8.4/> |
| 2.7 | 2020-12-03 |  | 2021-12-03 | 2021-12-03 | 2.7.5 | 2022-09-06 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.7.5/> |
| 2.6 | 2020-06-17 |  | 2021-06-17 | 2021-06-17 | 2.6.4 | 2021-06-02 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.6.4/> |
| 2.5 | 2020-01-15 |  | 2021-01-15 | 2021-01-15 | 2.5.2 | 2020-05-19 | <https://pulsar.apache.org/release-notes/versioned/pulsar-2.5.2/> |

Changelog link template: `https://pulsar.apache.org/release-notes/versioned/pulsar-__LATEST__/`

## Product details

- **addedAt**: 2025-03-08
- **category**: server-app
- **tags**: apache java-runtime
- **iconSlug**: apachepulsar
- **permalink**: /apache-pulsar
- **releasePolicyLink**: <https://pulsar.apache.org/contribute/release-policy/>
- **eolColumn**: Active Support
- **eoesColumn**: Security Support

### Alternate urls

- /pulsar

### Identifiers

- **purl**: `pkg:github/apache/pulsar`
- **cpe**: `cpe:2.3:a:apache:pulsar`

### Auto

- **methods**:
  - github_releases: apache/pulsar
  - release_table: <https://pulsar.apache.org/contribute/release-policy/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `(?P<value>\d+\.\d+).*`
        - regex_exclude: `.*milestone.*`
      - **releaseDate**:
        - **column**: Released
        - **regex**: `.*\((?P<value>.+)\)`
      - **eol**:
        - **column**: Active Support
        - **regex**: `.*\((?P<value>.+)\)`
      - **eoes**:
        - **column**: Security Support
        - **regex**: `.*\((?P<value>.+)\)`
