---
id: "eol-apache-celeborn"
title: "Apache Celeborn end-of-life and support dates"
aliases:
  - "Apache Celeborn"
  - "apache-celeborn"
  - "celeborn"
eol:
  product: "apache-celeborn"
  category: "server-app"
---

# Apache Celeborn end-of-life and support dates

> [Apache Celeborn](https://celeborn.apache.org/) is an elastic and high-performance service for shuffle
> and spilled data. It provides efficient management of intermediate data in distributed computing engines,
> focusing primarily on shuffle data used by Apache Spark, Apache Flink, and Hadoop MapReduce.

Apache Celeborn does not publish a formal support or EOL policy. Only the latest minor release is
actively maintained; older branches stop receiving fixes once a newer minor is released.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 0.7 | 2026-08-16 | No | 0.7.0 | 2026-08-17 | <https://celeborn.apache.org/community/release_notes/release_note_0.7.0/> |
| 0.6 | 2025-07-07 | 2026-08-16 | 0.6.3 | 2026-04-23 | <https://celeborn.apache.org/community/release_notes/release_note_0.6.3/> |
| 0.5 | 2024-07-09 | 2025-07-07 | 0.5.4 | 2025-03-13 | <https://celeborn.apache.org/community/release_notes/release_note_0.5.4/> |
| 0.4 | 2024-05-22 | 2025-07-07 | 0.4.3 | 2024-12-10 | <https://celeborn.apache.org/community/release_notes/release_note_0.4.3/> |

Changelog link template: `https://celeborn.apache.org/community/release_notes/release_note___LATEST__/`

## Product details

- **addedAt**: 2026-08-23
- **category**: server-app
- **tags**: apache java-runtime
- **iconSlug**: apache
- **permalink**: /apache-celeborn
- **versionCommand**: celeborn-worker --version

### Alternate urls

- /celeborn

### Identifiers

- **repology**: celeborn
- **purl**: `pkg:github/apache/celeborn`
- **cpe**: `cpe:/a:apache:celeborn`
- **cpe**: `cpe:2.3:a:apache:celeborn`

### Auto

- **methods**:
  - github_releases: apache/celeborn; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
