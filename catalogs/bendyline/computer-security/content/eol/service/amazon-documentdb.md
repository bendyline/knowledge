---
id: "eol-amazon-documentdb"
title: "Amazon DocumentDB end-of-life and support dates"
aliases:
  - "Amazon DocumentDB"
  - "amazon-documentdb"
eol:
  product: "amazon-documentdb"
  category: "service"
---

# Amazon DocumentDB end-of-life and support dates

> [Amazon DocumentDB](https://aws.amazon.com/documentdb/) is a MongoDB-compatible proprietary NoSQL database service managed by Amazon Web Services (AWS).

Amazon DocumentDB does not follow the same support lifecycles as MongoDB and MongoDB's end-of-life schedule does not apply to Amazon DocumentDB.
Supported releases are documented in [Amazon DocumentDB documentation](https://docs.aws.amazon.com/documentdb/latest/devguide/docdb-version-support-dates.html).

You can continue running a version past its end of standard support date for an Extended Support fee.
For more information, see [Amazon DocumentDB Extended Support documentation](https://docs.aws.amazon.com/documentdb/latest/devguide/extended-support.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Standard Support | Extended Support |
| --- | --- | --- | --- | --- |
| 8.0 | 2025-11-14 |  | No | No |
| 5.0 | 2023-03-01 | Yes | No | No |
| 4.0 | 2020-11-09 |  | No | No |
| 3.6 | 2019-01-09 |  | 2026-03-30 | 2029-03-30 |

## Product details

- **addedAt**: 2025-08-18
- **category**: service
- **tags**: amazon database
- **iconSlug**: amazondocumentdb
- **permalink**: /amazon-documentdb
- **latestColumn**: false
- **eolColumn**: Standard Support
- **eoesColumn**: Extended Support
- **staleReleaseThresholdDays**: 2200

### Auto

- **methods**:
  - release_table: <https://docs.aws.amazon.com/documentdb/latest/developerguide/docdb-version-support-dates.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Engine version
        - **regex**: ^Version (?P\<value\>\\d+\\.\\d+)\$
      - **releaseDate**: Release date
      - **eol**: End of standard support
      - **eoes**: End of Extended Support
