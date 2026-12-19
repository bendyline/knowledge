---
id: "eol-haproxy"
title: "HAProxy end-of-life and support dates"
aliases:
  - "HAProxy"
  - "haproxy"
eol:
  product: "haproxy"
  category: "server-app"
---

# HAProxy end-of-life and support dates

> [HAProxy](https://www.haproxy.org/) is a free, fast, and reliable reverse-proxy offering high
> availability, load balancing, and proxying for TCP and HTTP-based applications. It is particularly
> suited for very high traffic websites and powers a significant portion of the world's most visited
> ones.

## Release Cadence and Versioning

The HAProxy core team maintains multiple versions in parallel. Two major versions
are released every year. The first digit usually indicates a breaking change (config format etc.)
but in practice rarely changes. The second digit indicates new features. Both constitute a branch.
One extra number appears after these digits to indicate the bug fix release.

Fixes are backported to older releases with extreme care not to break anything. For this reason,
it is highly recommended to stay on the latest version within a release cycle.

## Support Policy

**LTS**: Branches with an even number are designated as "LTS" and are maintained for 5
years after their release. During this time they receive fixes for bugs that are discovered
after the release. These branches are aimed at general users who seek extreme stability and do not
want to perform upgrades too often but still want to receive fixes.

**Stable**: Branches with an odd number are only called "stable" and they are aimed at highly skilled users who
prefer to upgrade often to benefit from modern features, and who are also able to roll back in case
of problems. These versions are maintained between 12 and 18 months. The duration is short and
purposely not strict so that the maintenance cycle is decided with users based on feedback, and so
that these versions do not end up in embedded products. It may happen that a few features are
backported to these versions if there is some reasonable demand and the operation is considered
riskless enough.

EOL dates on [HAProxy](https://www.haproxy.org/) website are formatted as `YYYY-Qn`, with `YYYY`
being the year, and `Qn` the quarter of that year. This is intentional and more can be read about it
[on the HAProxy mailing list](https://www.mail-archive.com/haproxy@formilux.org/msg41669.html).
This page takes a conservative approach, using the start of quarter as the EOL date
(`YYYY-01-01` for Q1, `YYYY-04-01` for Q2, `YYYY-07-01` for Q3, `YYYY-10-01` for Q4). The EOL date
will then be adjusted if a new version is released after that initial date.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 3.5 | 2026-12-02 |  | 2028-01-01 | 3.5.1 | 2026-12-17 | <https://www.haproxy.org/download/3.5/src/CHANGELOG> |
| 3.4 | 2026-06-03 | Yes | 2031-04-01 | 3.4.10 | 2026-12-17 | <https://www.haproxy.org/download/3.4/src/CHANGELOG> |
| 3.3 | 2025-11-26 |  | 2027-01-01 | 3.3.20 | 2026-12-17 | <https://www.haproxy.org/download/3.3/src/CHANGELOG> |
| 3.2 | 2025-05-28 | Yes | 2030-04-01 | 3.2.29 | 2026-12-17 | <https://www.haproxy.org/download/3.2/src/CHANGELOG> |
| 3.1 | 2024-11-26 |  | 2026-01-01 | 3.1.17 | 2026-03-19 | <https://www.haproxy.org/download/3.1/src/CHANGELOG> |
| 3.0 | 2024-05-29 | Yes | 2029-04-01 | 3.0.33 | 2026-12-17 | <https://www.haproxy.org/download/3.0/src/CHANGELOG> |
| 2.9 | 2023-12-05 |  | 2025-03-21 | 2.9.15 | 2025-03-21 | <https://www.haproxy.org/download/2.9/src/CHANGELOG> |
| 2.8 | 2023-05-31 | Yes | 2028-04-01 | 2.8.34 | 2026-12-17 | <https://www.haproxy.org/download/2.8/src/CHANGELOG> |
| 2.7 | 2022-12-01 |  | 2024-04-05 | 2.7.12 | 2024-04-05 | <https://www.haproxy.org/download/2.7/src/CHANGELOG> |
| 2.6 | 2022-05-31 | Yes | 2027-04-01 | 2.6.38 | 2026-12-17 | <https://www.haproxy.org/download/2.6/src/CHANGELOG> |
| 2.5 | 2021-11-23 |  | 2023-05-02 | 2.5.14 | 2023-05-02 | <https://www.haproxy.org/download/2.5/src/CHANGELOG> |
| 2.4 | 2021-05-14 | Yes | 2026-04-01 | 2.4.36 | 2026-07-03 | <https://www.haproxy.org/download/2.4/src/CHANGELOG> |
| 2.3 | 2020-11-05 |  | 2022-07-27 | 2.3.21 | 2022-07-27 | <https://www.haproxy.org/download/2.3/src/CHANGELOG> |
| 2.2 | 2020-07-07 | Yes | 2025-04-23 | 2.2.34 | 2025-04-23 | <https://www.haproxy.org/download/2.2/src/CHANGELOG> |
| 2.1 | 2019-11-25 |  | 2021-03-18 | 2.1.12 | 2021-03-18 | <https://www.haproxy.org/download/2.1/src/CHANGELOG> |
| 2.0 | 2019-06-16 |  | 2024-04-05 | 2.0.35 | 2024-04-05 | <https://www.haproxy.org/download/2.0/src/CHANGELOG> |
| 1.9 | 2018-12-19 |  | 2020-07-31 | 1.9.16 | 2020-07-31 | <https://www.haproxy.org/download/1.9/src/CHANGELOG> |
| 1.8 | 2017-11-26 |  | 2022-12-09 | 1.8.31 | 2022-12-09 | <https://www.haproxy.org/download/1.8/src/CHANGELOG> |
| 1.7 | 2016-11-25 |  | 2021-10-01 | 1.7.14 | 2021-03-31 | <https://www.haproxy.org/download/1.7/src/CHANGELOG> |
| 1.6 | 2015-10-13 |  | 2020-10-01 | 1.6.16 | 2021-03-19 | <https://www.haproxy.org/download/1.6/src/CHANGELOG> |
| 1.5 | 2014-06-19 |  | 2020-01-10 | 1.5.19 | 2016-12-25 | <https://www.haproxy.org/download/1.5/src/CHANGELOG> |
| 1.4 | 2010-02-26 |  | 2020-01-10 | 1.4.27 | 2016-03-14 | <https://www.haproxy.org/download/1.4/src/CHANGELOG> |
| 1.3 | 2006-06-29 |  | 2016-03-14 | 1.3.28 | 2016-03-14 | <https://www.haproxy.org/download/1.3/src/CHANGELOG> |
| 1.2 | 2003-11-09 |  | 2011-08-06 | 1.2.18 | 2008-05-25 | <https://www.haproxy.org/download/1.2/src/CHANGELOG> |
| 1.1 | 2002-03-10 |  | 2006-01-29 | 1.1.34 | 2006-01-29 | <https://www.haproxy.org/download/1.1/src/CHANGELOG> |
| 1.0 | 2001-12-16 |  | 2001-12-30 | 1.0.2 | 2001-12-30 | None |

Changelog link template: `https://www.haproxy.org/download/__RELEASE_CYCLE__/src/CHANGELOG`

## Product details

- **addedAt**: 2021-12-19
- **category**: server-app
- **tags**: web-server
- **permalink**: /haproxy
- **versionCommand**: haproxy -v
- **releasePolicyLink**: <https://www.haproxy.org/>

### Auto

- **methods**:
  - **haproxy**: <https://www.haproxy.org/download/>

### Identifiers

- **repology**: haproxy
- **purl**: `pkg:generic/haproxy`
- **purl**: `pkg:deb/debian/haproxy`
- **purl**: `pkg:deb/ubuntu/haproxy`
- **purl**: `pkg:rpm/amzn/haproxy`
- **purl**: `pkg:rpm/redhat/haproxy`
- **purl**: `pkg:rpm/centos/haproxy`
- **purl**: `pkg:apk/alpine/haproxy`
- **cpe**: `cpe:2.3:a:haproxy:haproxy`
