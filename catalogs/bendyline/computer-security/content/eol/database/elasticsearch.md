---
id: "eol-elasticsearch"
title: "Elasticsearch end-of-life and support dates"
aliases:
  - "Elasticsearch"
  - "elasticsearch"
eol:
  product: "elasticsearch"
  category: "database"
---

# Elasticsearch end-of-life and support dates

> Elasticsearch is a search engine that provides a distributed, multi-tenant-capable full-text search
> engine with an HTTP web interface and schema-free JSON documents.

Elasticsearch is part of the [Elastic Stack](https://www.elastic.co/elastic-stack/), also known as the
[ELK Stack](https://www.elastic.co/what-is/elk-stack). It shares the same support policy as the
other products in the Elastic Stack (Kibana, Logstash, Beats...).

Elastic Stack product releases follow [Semantic Versioning](https://semver.org/).
Elastic provides maintenance for each major release series for the longest of 30 months after the GA date of the major release
or 18 months after the GA date of the following major release.
For example, if version 1.0 was released on 10-Apr-2019 and version 2.0 was released on 10-Feb-2022.

- 30 months from 1.0 GA date is 10-Oct-2021
- 18 months from 2.0 GA date is 10-Aug-2023
- 1.x maintenance would end on 10-Aug-2023

End-of-life dates for Elasticsearch can be found on the [Elastic product EOL dates page](https://www.elastic.co/support/eol).
Support for various operating systems can also be found on the [Elastic support matrix page](https://www.elastic.co/support/matrix).
License information can be found on the [Elastic license page](https://www.elastic.co/pricing/faq/licensing).

*[GA]: General Availability
*[EOL]: End Of Life

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 9.6 | 2026-12-07 | No | 9.6.0 | 2026-12-07 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.6.0-release-notes> |
| 9.5 | 2026-08-04 | No | 9.5.7 | 2026-11-23 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.5.7-release-notes> |
| 9.4 | 2026-05-05 | 2026-12-07 | 9.4.10 | 2026-11-23 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.4.10-release-notes> |
| 9.3 | 2026-02-03 | 2026-08-04 | 9.3.8 | 2026-07-21 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.3.8-release-notes> |
| 9.2 | 2025-10-23 | 2026-05-05 | 9.2.8 | 2026-04-08 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.2.8-release-notes> |
| 9.1 | 2025-07-29 | 2026-02-03 | 9.1.10 | 2026-01-13 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.1.10-release-notes> |
| 8.19 | 2025-07-29 | 2027-07-15 | 8.19.26 | 2026-11-23 |  |
| 8.18 | 2025-04-15 | 2025-10-21 | 8.18.8 | 2025-10-06 |  |
| 9.0 | 2025-04-15 | 2025-10-23 | 9.0.8 | 2025-10-06 | <https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-9.0.8-release-notes> |
| 8.17 | 2024-12-12 | 2025-08-12 | 8.17.10 | 2025-08-12 |  |
| 8.16 | 2024-11-12 | 2025-04-15 | 8.16.6 | 2025-03-25 |  |
| 7 | 2019-04-10 | 2026-01-15 | 7.17.29 | 2025-06-24 |  |
| 6 | 2017-11-14 | 2022-02-10 | 6.8.23 | 2022-01-13 |  |

Changelog link template: `https://www.elastic.co/guide/en/elasticsearch/reference/{{'__LATEST__'|split:'.'|pop|join:'.'}}/release-notes-__LATEST__.html`

## Product details

- **addedAt**: 2019-06-16
- **category**: database
- **tags**: elastic java-runtime
- **iconSlug**: elasticsearch
- **permalink**: /elasticsearch
- **versionCommand**: \$ES_HOME/bin/elasticsearch -v
- **releasePolicyLink**: <https://www.elastic.co/support_policy>
- **eolColumn**: Support

### Identifiers

- **repology**: elasticsearch
- **purl**: `pkg:deb/debian/elasticsearch`
- **purl**: `pkg:deb/ubuntu/elasticsearch`
- **purl**: `pkg:rpm/amzn/elasticsearch`
- **purl**: `pkg:rpm/redhat/elasticsearch`
- **purl**: `pkg:rpm/centos/elasticsearch`
- **purl**: `pkg:github/elastic/elasticsearch`
- **purl**: `pkg:maven/org.elasticsearch/elasticsearch`
- **cpe**: `cpe:2.3:a:elastic:elasticsearch`
- **cpe**: `cpe:/a:elastic:elasticsearch`
- **cpe**: `cpe:2.3:a:elasticsearch:elasticsearch`
- **cpe**: `cpe:/a:elasticsearch:elasticsearch`

### Auto

- **methods**:
  - github_releases: elastic/elasticsearch
