---
id: "eol-influxdb"
title: "InfluxDB end-of-life and support dates"
aliases:
  - "InfluxDB"
  - "influxdb"
  - "influxdb-core"
eol:
  product: "influxdb"
  category: "server-app"
---

# InfluxDB end-of-life and support dates

> [InfluxDB](https://github.com/influxdata/influxdb) is a scalable datastore for metrics, events, and real-time analytics.

{: .warning }

> This page is focusing on the commercial self-hosted version of InfluxDB, currently named InfluxDB Enterprise.

InfluxDB does use a versioning format that resembles [Semantic Versioning](https://semver.org/).
The last two minor releases are supported with bug and security fixes.

When a new major release is made, the last minor of the previous major is supported for at least 12 months.
As of 2 August 2025:

- InfluxDB 1 is [still supported for paying customers](https://github.com/influxdata/influxdb/issues/25045#issuecomment-2153063103)
  (see also, [release notes for version 1](https://docs.influxdata.com/enterprise_influxdb/v1/about-the-project/release-notes/)),
- InfluxDB 2 is [not planned to be EOL'd](https://community.influxdata.com/t/questions-about-influxdb-3-enterprise-free-tier-for-home-users-and-the-future-of-influxdb-v2/57028)
  (see also, [release notes for version 2](https://docs.influxdata.com/influxdb/v2/reference/release-notes/influxdb/)).

There is no documented support policy for InfluxDB OSS/Core.
However, it's likely the OSS/Core support is similar to the commercial support.

Note that starting with InfluxDB 3, the OSS version became known as [InfluxDB 3 Core](https://www.influxdata.com/blog/influxdb-3-oss-ga/).
InfluxDB 3 Core [is not a replacement for InfluxDB OSS v1 and v2](https://en.wikipedia.org/wiki/InfluxDB#InfluxDB_3_changes_open_source_offerings).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.12 | 2026-10-02 | No | 3.12.4 | 2026-12-17 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v3120> |
| 3.11 | 2026-07-30 | No | 3.11.11 | 2026-12-17 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v3110> |
| 3.10 | 2026-06-17 | 2026-10-02 | 3.10.6 | 2026-09-04 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v3100> |
| 3.9 | 2026-04-02 | 2026-07-30 | 3.9.13 | 2026-09-04 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v390> |
| 3.8 | 2025-12-18 | 2026-06-17 | 3.8.3 | 2026-02-25 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v380> |
| 3.7 | 2025-11-19 | 2026-04-02 | 3.7.0 | 2025-11-19 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v370> |
| 3.6 | 2025-10-30 | 2025-12-18 | 3.6.0 | 2025-10-29 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v360> |
| 3.5 | 2025-09-29 | 2025-11-19 | 3.5.0 | 2025-09-29 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v350> |
| 3.4 | 2025-08-26 | 2025-10-30 | 3.4.2 | 2025-09-11 | <https://docs.influxdata.com/influxdb3/enterprise/release-notes/#v340> |
| 3.3 | 2025-07-29 | 2025-09-29 | 3.3.0 | 2025-07-29 | <https://github.com/influxdata/influxdb/releases/tag/v3.3.0> |
| 3.2 | 2025-06-25 | 2025-08-26 | 3.2.1 | 2025-07-03 | <https://github.com/influxdata/influxdb/releases/tag/v3.2.1> |
| 3.1 | 2025-05-28 | 2025-07-30 | 3.1.0 | 2025-05-28 | <https://github.com/influxdata/influxdb/releases/tag/v3.1.0> |
| 3.0 | 2025-04-14 | 2025-06-25 | 3.0.3 | 2025-05-15 | <https://github.com/influxdata/influxdb/releases/tag/v3.0.3> |
| 2 | 2020-11-09 | No | 2.10.3 | 2026-12-07 | <https://github.com/influxdata/influxdb/releases/tag/v2.10.3> |
| 1 | 2016-09-07 | No | 1.13.2 | 2026-10-29 | <https://github.com/influxdata/influxdb/releases/tag/v1.13.2> |

Changelog link template: `https://github.com/influxdata/influxdb/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-08-03
- **category**: server-app
- **tags**: database influxdata
- **iconSlug**: influxdb
- **permalink**: /influxdb
- **versionCommand**: influxd version
- **releasePolicyLink**: <https://www.influxdata.com/legal/support-policy/>
- **eoasColumn**: false

### Alternate urls

- /influxdb-core

### Identifiers

- **purl**: `pkg:github/influxdata/influxdb`
- **repology**: influxdb
- **cpe**: `cpe:2.3:a:influxdata:influxdb`

### Auto

- **methods**:
  - **git**: <https://github.com/influxdata/influxdb>
