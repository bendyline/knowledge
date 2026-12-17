---
id: "eol-apache-cassandra"
title: "Apache Cassandra end-of-life and support dates"
aliases:
  - "Apache Cassandra"
  - "apache-cassandra"
  - "cassandra"
eol:
  product: "apache-cassandra"
  category: "database"
---

# Apache Cassandra end-of-life and support dates

> [Apache Cassandra](https://cassandra.apache.org) is a free and open-source, distributed, wide-column store, NoSQL database management system.
> It is designed to handle large amounts of data across many commodity servers, providing high availability with no single point of failure.

The latest three releases are supported at any given time.

## [Versioning](https://cassandra.apache.org/_/blog/Behind-the-scenes-of-an-Apache-Cassandra-Release.html)

Cassandra follows [SemVer](https://semver.org/).
These are the rough heuristics followed for what can be included in a given release.

- Patch releases on a GA branch should only include bug fixes.
- Minor versions contain new features and improvements and are always compatible with all minor versions
  in the same and adjacent (next-to-next) major versions.
- Disruptive changes (API changes, protocol changes, etc.) are deprecated in the next Major version.
  Deprecated APIs may then be removed in the next-next Major version.

As an always-on technology during major upgrades, Cassandra maintains compatibility across adjacent major versions.
Cassandra does not break API compatibility without a deprecated grace period demarcated by major versions.
Upgrades without downtime are supported from any major version to the next major version.
Upgrades that skip a major version are not supported.

## Release Cadence

The project currently targets yearly major releases (can be a new major or minor version, depending on upgrade compatibility).
Patch releases are cut based on either the volume of fixes or the severity of bugfixes that get committed to the project.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 5.0 | 2024-09-05 | No | 5.0.9 | 2026-08-07 | <https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-5.0.9> |
| 4.1 | 2022-12-13 | No | 4.1.12 | 2026-08-07 | <https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-4.1.12> |
| 4.0 | 2021-07-26 | No | 4.0.21 | 2026-08-07 | <https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-4.0.21> |
| 3.11 | 2017-06-23 | 2024-09-05 | 3.11.19 | 2025-02-07 | <https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-3.11.19> |
| 3.0 | 2015-11-09 | 2024-09-05 | 3.0.32 | 2025-02-07 | <https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-3.0.32> |

Changelog link template: `https://gitbox.apache.org/repos/asf?p=cassandra.git;a=blob_plain;f=NEWS.txt;hb=refs/tags/cassandra-__LATEST__`

## Product details

- **addedAt**: 2022-10-17
- **category**: database
- **tags**: apache java-runtime
- **iconSlug**: apachecassandra
- **permalink**: /apache-cassandra
- **releasePolicyLink**: <https://cassandra.apache.org/_/blog/Behind-the-scenes-of-an-Apache-Cassandra-Release.html>

### Alternate urls

- /cassandra

### Identifiers

- **repology**: cassandra
- **cpe**: `cpe:/a:apache:cassandra`
- **cpe**: `cpe:2.3:a:apache:cassandra`
- **purl**: `pkg:github/apache/cassandra`
- **purl**: `pkg:maven/org.apache.cassandra/apache-cassandra`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/cassandra.git>; **regex**: `^cassandra-(?P<major>[0-9]+)\.(?P<minor>[0-9]+)(\.(?P<patch>[0-9]+))?$`
