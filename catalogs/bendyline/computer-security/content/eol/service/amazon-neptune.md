---
id: "eol-amazon-neptune"
title: "Amazon Neptune end-of-life and support dates"
aliases:
  - "Amazon Neptune"
  - "amazon-neptune"
  - "aws-neptune"
  - "neptune"
eol:
  product: "amazon-neptune"
  category: "service"
---

# Amazon Neptune end-of-life and support dates

> [Amazon Neptune](https://docs.aws.amazon.com/neptune/) is a fast, reliable, fully
> managed graph database service that makes it easy to build and run applications that work with
> highly connected datasets. It supports multiple property-graph query languages: Apache TinkerPop,
> Gremlin, openCypher, and SPARQL. Neptune powers graph use cases such as recommendation engines,
> fraud detection, knowledge graphs, drug discovery, and network security.

Neptune engine versions almost always reach their end-of-life at the end of a calendar quarter.
Exceptions occur only when important security or availability issues arise.

In general, Neptune engine versions continue to be available as follows:

- **Minor engine versions**: remain available for at least 6 months following their release.
- **Major engine versions**: remain available for at least 12 months following their release.

New engine versions are announced on the [Changes and Updates](https://docs.aws.amazon.com/neptune/latest/userguide/doc-history.html)
page, as well as [published via an RSS feed](https://docs.aws.amazon.com/neptune/latest/userguide/rssupdates.rss).
It takes several days for a new release to become available in every region.

At least 3 months before an engine version reaches its End-of-life, AWS sends an automated email
notification and posts the same message to the AWS Health Dashboard. This will include details about
the update (upgraded version, impact on clusters, recommended actions).

When an engine version reaches its end of life, customers can no longer create new clusters or
instances using that version, nor will autoscaling be able to create instances using that version.
An engine version that reaches its end of life will automatically be upgraded during a maintenance
window.

Legacy Engines are not considered Generally Available, and AWS guarantees no support for the same.
Databases running on a Legacy Engine are subject to Service Level Agreement (SLA) Exceptions.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | upgradeVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.5.0.1 | 2026-11-12 | No | 1.5.0.1 | 2026-11-12 | N/A | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.1.html> |
| 1.5.0.0 | 2026-10-13 | No | 1.5.0.0 | 2026-10-13 | 1.5.0.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.0.html> |
| 1.4.8.1 | 2026-09-30 | 2027-10-27 | 1.4.8.1 | 2026-10-06 | 1.5.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.1.html> |
| 1.4.7.1 | 2026-09-16 | 2027-06-03 | 1.4.7.1 | 2026-09-18 | 1.4.8.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.7.1.html> |
| 1.4.8.0 | 2026-07-27 | 2027-10-27 | 1.4.8.0 | 2026-07-27 | 1.4.8.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.0.html> |
| 1.4.7.0 | 2026-03-03 | 2027-06-03 | 1.4.7.0 | 2026-03-03 | 1.4.7.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.7.0.html> |
| 1.4.6.3 | 2025-12-18 | 2027-06-03 | 1.4.6.3 | 2025-12-18 | 1.4.7.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.3.html> |
| 1.4.6.2 | 2025-11-18 | 2027-06-03 | 1.4.6.2 | 2025-11-18 | 1.4.7.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.2.html> |
| 1.4.6.1 | 2025-09-18 | 2027-03-06 | 1.4.6.1 | 2025-09-18 | 1.4.6.2 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.1.html> |
| 1.4.6.0 | 2025-09-02 | 2027-03-06 | 1.4.6.0 | 2025-09-02 | 1.4.6.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.0.html> |
| 1.4.5.1 | 2025-06-30 | 2027-03-06 | 1.4.5.1 | 2025-06-30 | 1.4.6.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.5.1.html> |
| 1.4.5.0 | 2025-04-09 | 2027-03-06 | 1.4.5.0 | 2025-04-09 | 1.4.5.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.5.0.html> |
| 1.4.4.0 | 2025-02-24 | 2027-03-06 | 1.4.4.0 | 2025-02-24 | 1.4.5.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.4.0.html> |
| 1.4.3.0 | 2025-01-21 | 2027-03-06 | 1.4.3.0 | 2025-01-21 | 1.4.4.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.3.0.html> |
| 1.4.2.0 | 2024-12-19 | 2027-03-06 | 1.4.2.0 | 2024-12-19 | 1.4.3.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.2.0.html> |
| 1.4.1.0 | 2024-11-21 | 2027-03-06 | 1.4.1.0 | 2024-11-21 | 1.4.2.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.1.0.html> |
| 1.4.0.0 | 2024-11-06 | 2027-03-06 | 1.4.0.0 | 2024-11-06 | 1.4.1.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.0.0.html> |
| 1.3.4.0 | 2024-10-01 | 2027-03-06 | 1.3.4.0 | 2024-10-01 | 1.4.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.4.0.html> |
| 1.3.3.0 | 2024-08-05 | 2027-03-06 | 1.3.3.0 | 2024-08-05 | 1.3.4.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.3.0.html> |
| 1.2.1.2 | 2024-08-05 | 2026-12-04 | 1.2.1.2 | 2024-08-05 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.1.2.html> |
| 1.3.2.1 | 2024-06-20 | 2027-03-06 | 1.3.2.1 | 2024-06-20 | 1.3.3.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.2.1.html> |
| 1.3.2.0 | 2024-06-06 | 2027-03-06 | 1.3.2.0 | 2024-06-10 | 1.3.2.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.2.0.html> |
| 1.2.1.1 | 2024-03-11 | 2026-12-04 | 1.2.1.1 | 2024-03-11 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.1.1.html> |
| 1.3.1.0 | 2024-03-06 | 2027-03-06 | 1.3.1.0 | 2024-03-06 | 1.3.2.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.1.0.html> |
| 1.3.0.0 | 2023-11-15 | 2027-03-06 | 1.3.0.0 | 2023-11-15 | 1.3.2.1 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.3.0.0.html> |
| 1.2.1.0 | 2023-03-08 | 2026-12-04 | 1.2.1.0.R7 | 2023-10-06 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.1.0.R7.html> |
| 1.2.0.2 | 2022-11-20 | 2026-12-04 | 1.2.0.2.R6 | 2023-09-12 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.0.2.R6.html> |
| 1.2.0.1 | 2022-10-26 | 2026-12-04 | 1.2.0.1.R3 | 2023-09-27 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.0.1.R3.html> |
| 1.2.0.0 | 2022-07-21 | 2026-12-04 | 1.2.0.0.R4 | 2023-09-29 | 1.3.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.2.0.0.R4.html> |
| 1.1.1.0 | 2022-04-19 | 2026-12-04 | 1.1.1.0.R7 | 2023-01-23 | 1.2.1.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.1.1.0.R7.html> |
| 1.1.0.0 | 2021-11-19 | 2025-03-15 | 1.1.0.0.R3 | 2022-12-23 | 1.1.1.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.1.0.0.R3.html> |
| 1.0.5.1 | 2021-10-01 | 2023-01-30 | 1.0.5.1.R4 | 2022-05-16 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.5.1.R4.html> |
| 1.0.5.0 | 2021-07-27 | 2023-01-30 | 1.0.5.0.R5 | 2022-05-16 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.5.0.R5.html> |
| 1.0.4.2 | 2021-06-01 | 2023-01-30 | 1.0.4.2.R5 | 2021-08-16 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.4.2.R5.html> |
| 1.0.4.1 | 2020-12-08 | 2023-01-30 | 1.0.4.1.R1.1 | 2021-03-22 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.4.1.R1.1.html> |
| 1.0.4.0 | 2020-10-12 | 2023-01-30 | 1.0.4.0.R2 | 2021-02-24 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.4.0.R2.html> |
| 1.0.3.0 | 2020-08-03 | 2023-01-30 | 1.0.3.0.R3 | 2021-02-19 | 1.1.0.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.3.0.R3.html> |
| 1.0.2.2 | 2020-03-09 | 2022-07-29 | 1.0.2.2.R6 | 2021-02-19 | 1.0.3.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.2.2.R6.html> |
| 1.0.2.1 | 2019-11-22 | 2022-07-29 | 1.0.2.1.R6 | 2020-04-22 | 1.0.3.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.2.1.R6.html> |
| 1.0.2.0 | 2019-11-08 | 2020-05-19 | 1.0.2.0.R3 | 2020-05-05 | 1.0.3.0 | <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.0.2.0.R3.html> |

Changelog link template: `https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-__LATEST__.html`

## Product details

- **addedAt**: 2023-07-01
- **category**: service
- **tags**: amazon
- **iconSlug**: amazonaws
- **permalink**: /amazon-neptune
- **versionCommand**: aws neptune describe-db-clusters --db-cluster-identifier your-neptune-db-identifier --filters Name=engine,Values=neptune
- **releasePolicyLink**: <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html>

### Alternate urls

- /aws-neptune
- /neptune

### Custom fields

- **name**: upgradeVersion; **display**: after-latest-column; **label**: Upgrade to

### Auto

- **methods**:
  - json_versions: <https://docs.aws.amazon.com/neptune/latest/userguide/toc-contents.json>; **selector**: `$..contents[*]`
    - **name**:
      - **selector**: `$.title`
      - **regex**: ^(?\:Maintenance )?\[Rr\]elease:? (?P\<value\>.+) \\(\\d\{4\}-\\d\{2\}-\\d\{2\}\\)\$
    - **date**:
      - **selector**: `$.title`
      - **regex**: ^(?\:Maintenance )?\[Rr\]elease:? .+ \\((?P\<value\>\\d\{4\}-\\d\{2\}-\\d\{2\})\\)\$
  - release_table: <https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - regex_exclude: `^1\.0\.1\..+$`
      - **eol**: End of life
      - **upgradeVersion**: Upgrade to:
