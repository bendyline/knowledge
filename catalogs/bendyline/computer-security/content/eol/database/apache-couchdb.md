---
id: "eol-apache-couchdb"
title: "Apache CouchDB end-of-life and support dates"
aliases:
  - "Apache CouchDB"
  - "apache-couchdb"
  - "couchdb"
eol:
  product: "apache-couchdb"
  category: "database"
---

# Apache CouchDB end-of-life and support dates

> [Apache CouchDB](https://couchdb.apache.org/) is an (Apache Licensed) open-source
> (see [`apache/couchdb`](https://github.com/apache/couchdb)), document-oriented
> NoSQL database implemented in Erlang.
> CouchDB uses various formats and protocols to store, transfer, and
> process data, with JSON as its primary data storage format.

CouchDB maintains the two most recent releases for CVEs. Older versions are
not supported, but they may publish further backports at their discretion.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.5 | 2025-05-05 | No | 3.5.4 | 2026-12-08 | <https://docs.couchdb.org/en/stable/whatsnew/3.5.html> |
| 3.4 | 2024-09-20 | No | 3.4.3 | 2025-03-17 | <https://docs.couchdb.org/en/stable/whatsnew/3.4.html> |
| 3.3 | 2022-12-28 | 2025-05-05 | 3.3.3 | 2023-12-04 | <https://docs.couchdb.org/en/stable/whatsnew/3.3.html> |
| 3.2 | 2021-10-08 | 2024-09-20 | 3.2.3 | 2023-04-24 | <https://docs.couchdb.org/en/stable/whatsnew/3.2.html> |
| 3.1 | 2020-05-04 | 2022-12-28 | 3.1.2 | 2021-09-30 | <https://docs.couchdb.org/en/stable/whatsnew/3.1.html> |
| 3.0 | 2020-02-24 | 2021-10-08 | 3.0.1 | 2020-05-04 | <https://docs.couchdb.org/en/stable/whatsnew/3.0.html> |
| 2.3 | 2018-12-05 | 2020-05-04 | 2.3.1 | 2019-07-26 | <https://docs.couchdb.org/en/stable/whatsnew/2.3.html> |
| 2.2 | 2018-08-07 | 2020-02-24 | 2.2.0 | 2018-08-07 | <https://docs.couchdb.org/en/stable/whatsnew/2.2.html> |
| 2.1 | 2017-08-04 | 2018-12-05 | 2.1.2 | 2018-07-11 | <https://docs.couchdb.org/en/stable/whatsnew/2.1.html> |
| 2.0 | 2016-09-19 | 2018-08-07 | 2.0.0 | 2016-09-20 | <https://docs.couchdb.org/en/stable/whatsnew/2.0.html> |
| 1 | 2010-07-09 | 2018-08-07 | 1.7.2 | 2018-07-10 | <https://docs.couchdb.org/en/stable/whatsnew/1.7.html> |

Changelog link template: `https://docs.couchdb.org/en/stable/whatsnew/__RELEASE_CYCLE__.html`

## Product details

- **addedAt**: 2024-08-10
- **category**: database
- **tags**: apache erlang-runtime
- **iconSlug**: apachecouchdb
- **permalink**: /apache-couchdb
- **releasePolicyLink**: <https://docs.couchdb.org/en/stable/cve/index.html>
- **versionCommand**: curl -s <http://localhost:5984/> \| jq -r '.version'
- **staleReleaseThresholdDays**: 730

### Alternate urls

- /couchdb

### Identifiers

- **purl**: `pkg:github/apache/couchdb`
- **purl**: `pkg:docker/apache/couchdb`
- **purl**: `pkg:docker/library/couchdb`
- **purl**: `pkg:docker/bitnami/couchdb`
- **purl**: `pkg:docker/rapidfort/couchdb-official`
- **repology**: couchdb
- **cpe**: `cpe:2.3:a:apache:couchdb`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/couchdb.git>
