---
id: "eol-pgadmin"
title: "pgAdmin end-of-life and support dates"
aliases:
  - "pgAdmin"
  - "pgadmin"
  - "pgadmin4"
eol:
  product: "pgadmin"
  category: "server-app"
---

# pgAdmin end-of-life and support dates

> [pgAdmin](https://www.pgadmin.org/) is an open source administration and development platform for PostgreSQL,
> usable as a desktop application or deployed as a web application. This page covers pgAdmin 4.

pgAdmin follows a rolling release policy: only the latest release is supported, and there are no back branches or
long-term stable versions. A new release ships about every four weeks and fixes go into the next release rather than
being backported, so even within the current major version only the newest release is supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 9 | 2025-02-06 | No | 9.20 | 2026-12-10 |
| 8 | 2023-11-23 | 2025-02-06 | 8.14 | 2024-12-12 |
| 7 | 2023-04-13 | 2023-11-23 | 7.8 | 2023-10-19 |
| 6 | 2021-10-07 | 2023-04-13 | 6.21 | 2023-03-15 |
| 5 | 2021-02-25 | 2021-10-07 | 5.7 | 2021-09-09 |
| 4 | 2019-01-10 | 2021-02-25 | 4.30 | 2021-01-28 |
| 3 | 2018-04-13 | 2019-01-10 | 3.6 | 2018-11-29 |
| 2 | 2017-10-05 | 2018-04-13 | 2.1 | 2018-01-10 |
| 1 | 2016-09-27 | 2017-10-05 | 1.6 | 2017-07-11 |

Changelog link template: `https://www.pgadmin.org/docs/pgadmin4/latest/release_notes_{{"__LATEST__" | replace:'.','_'}}.html`

## Product details

- **addedAt**: 2026-10-12
- **category**: server-app
- **tags**: python-runtime
- **permalink**: /pgadmin
- **releasePolicyLink**: <https://www.pgadmin.org/support/>
- **eolColumn**: Supported

### Alternate urls

- /pgadmin4

### Identifiers

- **cpe**: `cpe:/a:pgadmin:pgadmin_4`
- **cpe**: `cpe:2.3:a:pgadmin:pgadmin_4`
- **repology**: pgadmin4

### Auto

- **methods**:
  - github_tags: pgadmin-org/pgadmin4; **regex**: `^REL-(?P<major>\d+)_(?P<minor>\d+)(_(?P<patch>\d+))?$`
