---
id: "eol-apache-flink"
title: "Apache Flink end-of-life and support dates"
aliases:
  - "Apache Flink"
  - "apache-flink"
  - "flink"
eol:
  product: "apache-flink"
  category: "server-app"
---

# Apache Flink end-of-life and support dates

> [Apache Flink](https://flink.apache.org/) is a stream processing
> framework designed for processing large-scale data streams in real-time with
> high throughput and low latency.

Apache Flink support policy is not defined.
Releases not listed [on the download page](https://flink.apache.org/downloads/) are considered EOL.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | recommendedJavaVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.4 | 2026-12-20 |  | No | 2.4.0 | 2026-12-20 | 17 | <https://nightlies.apache.org/flink/flink-docs-release-2.4/release-notes/flink-2.4/> |
| 2.3 | 2026-06-25 |  | No | 2.3.1 | 2026-12-01 | 17 | <https://nightlies.apache.org/flink/flink-docs-release-2.3/release-notes/flink-2.3/> |
| 2.2 | 2025-12-04 |  | No | 2.2.2 | 2026-12-09 | 17 | <https://nightlies.apache.org/flink/flink-docs-release-2.2/release-notes/flink-2.2/> |
| 2.1 | 2025-07-29 |  | No | 2.1.3 | 2026-06-11 | 17 | <https://nightlies.apache.org/flink/flink-docs-release-2.1/release-notes/flink-2.1/> |
| 2.0 | 2025-03-19 |  | 2026-06-25 | 2.0.2 | 2026-05-09 | 17 | <https://nightlies.apache.org/flink/flink-docs-release-2.0/release-notes/flink-2.0/> |
| 1.20 | 2024-08-01 | Yes | No | 1.20.6 | 2026-12-01 | 11 | <https://nightlies.apache.org/flink/flink-docs-release-1.20/release-notes/flink-1.20/> |
| 1.19 | 2024-03-15 |  | 2026-07-01 | 1.19.3 | 2025-07-07 | 11 | <https://nightlies.apache.org/flink/flink-docs-release-1.19/release-notes/flink-1.19/> |
| 1.18 | 2023-10-24 |  | 2025-03-24 | 1.18.1 | 2024-01-16 | 11 | <https://nightlies.apache.org/flink/flink-docs-release-1.18/release-notes/flink-1.18/> |
| 1.17 | 2023-03-23 |  | 2024-08-01 | 1.17.2 | 2023-11-27 | 11 | <https://nightlies.apache.org/flink/flink-docs-release-1.17/release-notes/flink-1.17/> |

Changelog link template: `https://nightlies.apache.org/flink/flink-docs-release-__RELEASE_CYCLE__/release-notes/flink-__RELEASE_CYCLE__/`

## Product details

- **addedAt**: 2024-05-20
- **category**: server-app
- **tags**: apache java-runtime
- **iconSlug**: apacheflink
- **permalink**: /apache-flink

### Alternate urls

- /flink

### Custom fields

- **name**: recommendedJavaVersion; **display**: after-release-column; **label**: Java version; **description**: Recommended Java version.

### Identifiers

- **repology**: flink
- **purl**: `pkg:github/apache/flink`
- **purl**: `pkg:docker/library/flink`
- **purl**: `pkg:docker/apache/flink`
- **cpe**: `cpe:/a:apache:flink`
- **cpe**: `cpe:2.3:a:apache:flink`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/flink.git>; **regex**: `^release-(?P<version>[\d\.]+)$`; **template**: `{{version}}`
