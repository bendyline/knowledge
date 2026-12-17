---
id: "eol-apache-ant"
title: "Apache Ant end-of-life and support dates"
aliases:
  - "Apache Ant"
  - "apache-ant"
eol:
  product: "apache-ant"
  category: "app"
---

# Apache Ant end-of-life and support dates

> [Apache Ant](https://ant.apache.org/) is a Java library and command-line build tool primarily used for building of Java applications.

Ant does not have a strict release cadence or support policy.
End-of-life is decided by a vote on the [Ant PMC](https://ant.apache.org/contributors.html) and announced in the project's news.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.10 | 2016-12-27 | No | 1.10.18 | 2026-09-06 | 700 | <https://ant.apache.org/antnews.html> |
| 1.9 | 2013-03-07 | 2024-06-19 | 1.9.16 | 2021-07-13 |  | <https://ant.apache.org/antnews.html> |
| 1.8 | 2010-02-02 | 2013-03-07 | 1.8.4 | 2012-05-22 |  | <https://ant.apache.org/antnews.html> |

Changelog link template: `https://ant.apache.org/antnews.html`

## Product details

- **addedAt**: 2025-02-18
- **category**: app
- **tags**: apache build-tool java-runtime
- **iconSlug**: apacheant
- **permalink**: /ant
- **versionCommand**: ant -version

### Alternate urls

- /apache-ant

### Identifiers

- **cpe**: `cpe:/a:apache:ant`
- **cpe**: `cpe:2.3:a:apache:ant`
- **repology**: ant
- **purl**: `pkg:deb/debian/ant`
- **purl**: `pkg:deb/ubuntu/ant`
- **purl**: `pkg:github/apache/ant`
- **purl**: `pkg:maven/org.apache.ant/ant`
- **purl**: `pkg:rpm/fedora/ant`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/ant.git>
    - **regex**:
      - `rel/(?P<major>1)\.(?P<minor>9)\.(?P<patch>([7-9]|\d{2,}))`
      - `rel/(?P<major>1)\.(?P<minor>\d{2,})\.(?P<patch>\d+)`
      - `rel/(?P<major>[2-9])\.(?P<minor>\d+)\.(?P<patch>\d+)`
