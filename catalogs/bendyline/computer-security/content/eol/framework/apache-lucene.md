---
id: "eol-apache-lucene"
title: "Apache Lucene end-of-life and support dates"
aliases:
  - "Apache Lucene"
  - "apache-lucene"
  - "lucene"
eol:
  product: "apache-lucene"
  category: "framework"
---

# Apache Lucene end-of-life and support dates

> [Apache Lucene](https://lucene.apache.org/) is an open-source search engine library written in Java.

The previous major version will get occasional critical security fixes.
Versions older than that are considered EOL.

No releases are scheduled in advance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- |
| 10 | 2024-10-14 | No | 10.6.1 | 2026-12-08 |  |
| 9 | 2021-12-07 | No | 9.12.3 | 2025-09-28 | 730 |
| 8 | 2019-03-13 | 2024-10-14 | 8.11.4 | 2024-09-24 |  |
| 7 | 2017-09-19 | Yes | 7.7.3 | 2020-04-24 |  |

Changelog link template: `https://lucene.apache.org/core/{{'__LATEST__'|replace:'.','_'}}/changes/Changes.html`

## Product details

- **addedAt**: 2024-07-05
- **category**: framework
- **tags**: apache java-runtime
- **iconSlug**: apachelucene
- **permalink**: /apache-lucene
- **releasePolicyLink**: <https://lucene.apache.org/core/downloads.html>

### Alternate urls

- /lucene

### Identifiers

- **purl**: `pkg:github/apache/lucene`
- **cpe**: `cpe:2.3:a:apache:lucene`

### Auto

- **methods**:
  - github_releases: apache/lucene; **regex**: `^releases/lucene/(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
