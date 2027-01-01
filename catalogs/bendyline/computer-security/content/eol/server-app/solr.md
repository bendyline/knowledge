---
id: "eol-solr"
title: "Apache Solr end-of-life and support dates"
aliases:
  - "Apache Solr"
  - "solr"
  - "apache_solr"
  - "apache-solr"
eol:
  product: "solr"
  category: "server-app"
---

# Apache Solr end-of-life and support dates

> [Apache Solr](https://solr.apache.org/) is an open-source search engine written in Java.

The previous major version will get occasional critical security fixes.
Versions older than that are considered EOL.

No releases are scheduled in advance.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 10 | 2026-03-03 | No | 10.1.0 | 2026-10-27 |  |
| 9 | 2022-05-11 | No | 9.11.0 | 2026-10-04 |  |
| 8 | 2019-03-13 | 2024-10-25 | 8.11.4 | 2024-09-24 |  |
| 7 | 2017-09-18 | 2022-05-11 | 7.7.3 | 2020-04-24 |  |
| 6 | 2016-04-07 | 2019-03-13 | 6.6.6 | 2019-04-01 |  |
| 5 | 2015-02-19 | 2017-10-24 | 5.5.5 | 2017-10-23 |  |
| 4 | 2012-10-11 | Yes | 4.10.4 | 2015-03-03 |  |
| 3 | 2011-03-30 | Yes | 3.6.2 | 2012-12-24 | <https://cwiki.apache.org/confluence/display/solr/ReleaseNote362> |
| 1 | 2006-12-22 | Yes | 1.4.1 | 2010-06-25 | <https://svn.apache.org/repos/asf/lucene/solr/tags/release-1.4.1/CHANGES.txt> |

Changelog link template: `https://solr.apache.org/docs/{{'__LATEST__'|replace:'.','_'}}/changes/Changes.html`

## Product details

- **addedAt**: 2022-07-10
- **category**: server-app
- **tags**: apache java-runtime
- **iconSlug**: apachesolr
- **permalink**: /solr
- **versionCommand**: bin/solr version
- **releasePolicyLink**: <https://solr.apache.org/downloads.html#about-versions-and-support>

### Alternate urls

- /apache_solr
- /apache-solr

### Identifiers

- **purl**: `pkg:github/apache/lucene-solr`
- **purl**: `pkg:github/apache/solr`
- **repology**: solr
- **cpe**: `cpe:/a:apache:solr`
- **cpe**: `cpe:2.3:a:apache:solr`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/lucene-solr.git>; **regex**: `^releases\/lucene-solr\/(?P<version>\d+\.\d+(.\d+)?)$`; **template**: `{{version}}`
  - **git**: <https://github.com/apache/solr.git>; **regex**: `^releases\/solr\/(?P<version>\d+\.\d+(.\d+)?)$`; **template**: `{{version}}`
