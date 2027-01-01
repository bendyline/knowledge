---
id: "eol-logstash"
title: "Logstash end-of-life and support dates"
aliases:
  - "Logstash"
  - "logstash"
eol:
  product: "logstash"
  category: "server-app"
---

# Logstash end-of-life and support dates

> [Logstash](https://www.elastic.co/logstash/) is a tool to collect, process, and forward events and
> log messages.

Logstash is part of the [Elastic Stack](https://www.elastic.co/elastic-stack/), also known as the
[ELK Stack](https://www.elastic.co/what-is/elk-stack). It shares the same support policy as the
other products in the Elastic Stack (Elasticsearch, Kibana, Beats...).

Elastic Stack product releases follow [Semantic Versioning](https://semver.org/).
Elastic provides maintenance for each major release series for the longest of 30 months after the GA date of the major release
or 18 months after the GA date of the following major release.
For example, if version 1.0 was released on 10-Apr-2019 and version 2.0 was released on 10-Feb-2022.

- 30 months from 1.0 GA date is 10-Oct-2021
- 18 months from 2.0 GA date is 10-Aug-2023
- 1.x maintenance would end on 10-Aug-2023

End-of-life dates for Logstash can be found on the [Elastic product EOL dates page](https://www.elastic.co/support/eol).
Support for various operating systems can also be found on the [Elastic support matrix page](https://www.elastic.co/support/matrix).

*[GA]: General Availability
*[EOL]: End Of Life

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 9.6 | 2026-12-07 | No | 9.6.0 | 2026-12-07 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.6.0-release-notes> |
| 9.5 | 2026-08-04 | No | 9.5.9 | 2026-12-22 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.5.9-release-notes> |
| 9.4 | 2026-05-05 | 2026-12-07 | 9.4.10 | 2026-11-23 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.4.10-release-notes> |
| 9.3 | 2026-02-03 | 2026-08-04 | 9.3.8 | 2026-07-21 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.3.8-release-notes> |
| 9.2 | 2025-10-23 | 2026-05-05 | 9.2.8 | 2026-04-08 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.2.8-release-notes> |
| 9.1 | 2025-07-29 | 2026-02-03 | 9.1.10 | 2026-01-13 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.1.10-release-notes> |
| 8.19 | 2025-07-29 | 2027-07-15 | 8.19.27 | 2026-12-22 |  |
| 8.18 | 2025-04-15 | 2025-10-21 | 8.18.8 | 2025-10-06 |  |
| 9.0 | 2025-04-15 | 2025-10-23 | 9.0.8 | 2025-10-06 | <https://www.elastic.co/docs/release-notes/logstash#logstash-9.0.8-release-notes> |
| 8.17 | 2024-12-12 | 2025-08-12 | 8.17.10 | 2025-08-12 | <https://www.elastic.co/guide/en/logstash/8.17/logstash-8-17-10.html> |
| 7 | 2019-04-05 | 2026-01-15 | 7.17.29 | 2025-06-24 | <https://www.elastic.co/guide/en/logstash/7.17/logstash-7-17-29.html> |
| 6 | 2017-11-08 | 2022-02-10 | 6.8.23 | 2022-01-13 | <https://www.elastic.co/guide/en/logstash/6.8/logstash-6-8-23.html> |

Changelog link templates (evaluated by endoflife.date):

- 8.19: `https://www.elastic.co/guide/en/logstash/8.19/logstash-{{'__LATEST__'|replace:'.','-'}}.html`
- 8.18: `https://www.elastic.co/guide/en/logstash/8.18/logstash-{{'__LATEST__'|replace:'.','-'}}.html`

Changelog link template: `https://www.elastic.co/docs/release-notes/logstash#logstash-__LATEST__-release-notes`

## Product details

- **addedAt**: 2022-12-20
- **category**: server-app
- **tags**: elastic
- **iconSlug**: logstash
- **permalink**: /logstash
- **releasePolicyLink**: <https://www.elastic.co/support_policy>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/elastic/logstash`
- **repology**: logstash
- **cpe**: `cpe:/a:elastic:logstash`
- **cpe**: `cpe:2.3:a:elastic:logstash`

### Auto

- **methods**:
  - github_releases: elastic/logstash
