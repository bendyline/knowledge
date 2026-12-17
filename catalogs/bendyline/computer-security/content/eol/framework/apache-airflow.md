---
id: "eol-apache-airflow"
title: "Apache Airflow end-of-life and support dates"
aliases:
  - "Apache Airflow"
  - "apache-airflow"
  - "airflow"
eol:
  product: "apache-airflow"
  category: "framework"
---

# Apache Airflow end-of-life and support dates

> [Apache Airflow](https://airflow.apache.org/) is a platform to programmatically author, schedule
> and monitor workflows.

Apache Airflow follows semantic versioning for all packages. Specific rules by package types can
be found in <https://github.com/apache/airflow?tab=readme-ov-file#semantic-versioning>.

Apache Airflow follows a lifecycle with two distinct phases. The first one is the _Active support_
phase, which comes with new features as well as bug and security fixes. It is followed by the
_Limited support_ phase, which comes only with critical bug and security fixes. Dates for each
phase are documented on <https://github.com/apache/airflow#version-life-cycle>.

[Python and Kubernetes compatibility](https://github.com/apache/airflow#support-for-python-and-kubernetes-versions)
is usually maintained until EOL of upstream provider versions.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Support | Limited Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 3.4 | 2026-11-07 | No | No | 3.4.1 | 2026-12-11 |
| 3.3 | 2026-07-06 | 2026-11-07 | 2026-11-07 | 3.3.2 | 2026-09-17 |
| 3.2 | 2026-04-07 | 2026-07-06 | 2026-07-06 | 3.2.2 | 2026-05-29 |
| 3.1 | 2025-09-25 | 2026-04-07 | 2026-04-07 | 3.1.8 | 2026-03-11 |
| 3.0 | 2025-04-22 | 2025-09-25 | 2025-09-25 | 3.0.6 | 2025-08-29 |
| 2 | 2020-12-17 | 2025-10-22 | 2026-04-22 | 2.11.2 | 2026-03-14 |
| 1.10 | 2018-08-27 | 2020-12-17 | 2021-06-17 | 1.10.15 | 2021-03-17 |
| 1.9 | 2018-01-02 | 2018-08-27 | 2018-08-27 | 1.9.0 | 2018-01-02 |
| 1.8 | 2017-05-09 | 2018-01-03 | 2018-01-03 | 1.8.2 | 2017-09-04 |
| 1.7 | 2016-03-28 | 2017-03-19 | 2017-03-19 | 1.7.1.2 | 2017-05-20 |

Changelog link template: `https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html#airflow-{{'__LATEST__'|replace:'.','-'}}-__LATEST_RELEASE_DATE__`

## Product details

- **addedAt**: 2022-08-22
- **category**: framework
- **tags**: apache python-runtime
- **iconSlug**: apacheairflow
- **permalink**: /apache-airflow
- **versionCommand**: airflow version
- **releasePolicyLink**: <https://github.com/apache/airflow#version-life-cycle>
- **eoasColumn**: Active Support
- **eolColumn**: Limited Support

### Alternate urls

- /airflow

### Identifiers

- **repology**: apache-airflow
- **purl**: `pkg:docker/apache/airflow`
- **purl**: `pkg:docker/bitnami/airflow`
- **purl**: `pkg:oci/airflow?repository_url=cgr.dev/chainguard`
- **purl**: `pkg:pypi/apache-airflow`
- **cpe**: `cpe:2.3:a:apache:airflow`

### Auto

- **methods**:
  - **pypi**: apache-airflow
  - release_table: <https://github.com/apache/airflow#version-life-cycle>; render_javascript: true
    - **fields**:
      - **releaseCycle**: Version
      - **eoas**: Limited Maintenance
      - **eol**: EOL/Terminated
