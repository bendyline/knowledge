---
id: "eol-amazon-opensearch"
title: "Amazon OpenSearch end-of-life and support dates"
aliases:
  - "Amazon OpenSearch"
  - "amazon-opensearch"
  - "amazon-opensearch-service"
  - "aws-opensearch"
eol:
  product: "amazon-opensearch"
  category: "service"
---

# Amazon OpenSearch end-of-life and support dates

> [Amazon OpenSearch](https://aws.amazon.com/opensearch-service/) is a managed service from Amazon Web Services
> that makes it easy to deploy, operate, and scale OpenSearch clusters in the AWS Cloud.

{: .note }

> Amazon Elasticsearch Service was renamed to Amazon OpenSearch Service in September 2021.
> This page only tracks OpenSearch engine releases.
> Elasticsearch engine releases are tracked at [Amazon Elasticsearch](/amazon-elasticsearch).
> The upstream project is tracked at [OpenSearch](/opensearch).

New OpenSearch versions typically become available on the managed service within a few months of their open-source general availability.

Extended support charges apply automatically when a domain runs a version for which standard support has ended.
To avoid charges, upgrade to a version still under standard support.
See [Standard and extended support](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html#choosing-version) for details.

Domains running legacy Elasticsearch OSS engine versions (1.5 through 7.10) can be upgraded to OpenSearch.
The upgrade from Elasticsearch 7.x to OpenSearch 1.x is supported as an in-place upgrade.
See [Upgrading domains](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/version-migration.html) for the supported upgrade paths.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Standard Support | Extended Support |
| --- | --- | --- | --- |
| 3.9 | 2026-11-23 | No | No |
| 3.7 | 2026-07-30 | No | No |
| 3.5 | 2026-03-18 | No | No |
| 3.3 | 2025-11-24 | No | No |
| 3.1 | 2025-09-09 | No | No |
| 2.19 | 2025-04-30 | 2027-11-07 | 2030-11-07 |
| 2.17 | 2024-11-13 | 2027-11-07 | 2028-11-07 |
| 2.15 | 2024-10-11 | 2027-11-07 | 2028-11-07 |
| 2.13 | 2024-05-21 | 2027-11-07 | 2028-11-07 |
| 2.11 | 2023-11-17 | 2027-11-07 | 2028-11-07 |
| 2.9 | 2023-10-02 | 2025-11-07 | 2027-11-07 |
| 2.7 | 2023-07-10 | 2025-11-07 | 2027-11-07 |
| 2.5 | 2023-03-13 | 2025-11-07 | 2027-11-07 |
| 2.3 | 2022-11-15 | 2025-11-07 | 2027-11-07 |
| 1.3 | 2022-08-16 | 2027-11-07 | 2030-11-07 |
| 1.2 | 2022-04-04 | 2025-11-07 | 2027-11-07 |
| 1.1 | 2022-01-04 | 2025-11-07 | 2027-11-07 |
| 1.0 | 2021-09-08 | 2025-11-07 | 2027-11-07 |

## Product details

- **addedAt**: 2026-03-09
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazonaws
- **permalink**: /amazon-opensearch
- **releasePolicyLink**: <https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html#choosing-version>
- **latestColumn**: false
- **eolColumn**: Standard Support
- **eoesColumn**: Extended Support
- **staleReleaseThresholdDays**: 1000

### Alternate urls

- /amazon-opensearch-service
- /aws-opensearch
