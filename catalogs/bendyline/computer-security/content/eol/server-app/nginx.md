---
id: "eol-nginx"
title: "nginx end-of-life and support dates"
aliases:
  - "nginx"
eol:
  product: "nginx"
  category: "server-app"
---

# nginx end-of-life and support dates

> [NGINX](https://nginx.org/) is an HTTP and reverse proxy server, a mail proxy server, and a
> generic TCP/UDP proxy server.

## Versioning Scheme

The open-source NGINX project maintains two branches: mainline and stable.

- **mainline**: Mainline is the active development branch where the latest features and bug fixes
  get added. It is denoted by an odd number in the second part of the version number, for example
  1.21.0.
- **stable**: Stable receives fixes for high‑severity bugs but is not updated with new features.
  It is denoted by an even number in the second part of the version number, for example 1.22.0.
  The stable branch never receives new functionality during its lifecycle and typically receives
  just one or two updates, for critical bug fixes.

Every April, the current stable branch is retired, after which no further bug fixes are made.
The current mainline branch is forked to create the next stable branch.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1.31 | 2026-05-13 | No | 1.31.11 | 2026-12-09 | <https://nginx.org/en/CHANGES> |
| 1.30 | 2026-04-14 | No | 1.30.9 | 2026-12-09 | <https://nginx.org/en/CHANGES-1.30> |
| 1.29 | 2025-06-24 | 2026-05-13 | 1.29.8 | 2026-04-07 | <https://nginx.org/en/CHANGES> |
| 1.28 | 2025-04-23 | 2026-04-14 | 1.28.3 | 2026-03-24 | <https://nginx.org/en/CHANGES-1.28> |
| 1.27 | 2024-05-28 | 2025-06-24 | 1.27.5 | 2025-04-16 | <https://nginx.org/en/CHANGES> |
| 1.26 | 2024-04-23 | 2025-04-23 | 1.26.3 | 2025-02-05 | <https://nginx.org/en/CHANGES-1.26> |
| 1.25 | 2023-05-23 | 2024-05-29 | 1.25.5 | 2024-04-16 | <https://nginx.org/en/CHANGES> |
| 1.24 | 2023-04-11 | 2024-04-23 | 1.24.0 | 2023-04-11 | <https://nginx.org/en/CHANGES-1.24> |
| 1.23 | 2022-06-21 | 2023-05-23 | 1.23.4 | 2023-03-28 | <https://nginx.org/en/CHANGES> |
| 1.22 | 2022-05-24 | 2023-04-11 | 1.22.1 | 2022-10-19 | <https://nginx.org/en/CHANGES-1.22> |
| 1.21 | 2021-05-25 | 2022-06-21 | 1.21.6 | 2022-01-25 | <https://nginx.org/en/CHANGES> |
| 1.20 | 2021-04-20 | 2022-05-24 | 1.20.2 | 2021-11-16 | <https://nginx.org/en/CHANGES-1.20> |
| 1.19 | 2020-05-26 | 2021-05-25 | 1.19.10 | 2021-04-13 | <https://nginx.org/en/CHANGES> |
| 1.18 | 2020-04-21 | 2021-04-20 | 1.18.0 | 2020-04-21 | <https://nginx.org/en/CHANGES-1.18> |
| 1.17 | 2019-05-21 | 2020-05-26 | 1.17.10 | 2020-04-14 | <https://nginx.org/en/CHANGES> |
| 1.16 | 2019-04-23 | 2020-04-20 | 1.16.1 | 2019-08-13 | <https://nginx.org/en/CHANGES-1.16> |
| 1.15 | 2018-06-05 | 2019-05-21 | 1.15.12 | 2019-04-16 | <https://nginx.org/en/CHANGES> |
| 1.14 | 2018-04-17 | 2019-04-23 | 1.14.2 | 2018-12-04 | <https://nginx.org/en/CHANGES-1.14> |
| 1.13 | 2017-04-25 | 2018-06-05 | 1.13.12 | 2018-04-10 | <https://nginx.org/en/CHANGES> |
| 1.12 | 2017-04-12 | 2018-04-17 | 1.12.2 | 2017-10-17 | <https://nginx.org/en/CHANGES-1.12> |
| 1.11 | 2016-05-24 | 2017-04-25 | 1.11.13 | 2017-04-04 | <https://nginx.org/en/CHANGES> |
| 1.10 | 2016-04-26 | 2017-04-12 | 1.10.3 | 2017-01-31 | <https://nginx.org/en/CHANGES-1.10> |
| 1.9 | 2015-04-28 | 2016-05-24 | 1.9.15 | 2016-04-19 | <https://nginx.org/en/CHANGES> |
| 1.8 | 2015-04-21 | 2016-04-26 | 1.8.1 | 2016-01-26 | <https://nginx.org/en/CHANGES-1.8> |
| 1.7 | 2014-04-24 | 2015-04-28 | 1.7.12 | 2015-04-07 | <https://nginx.org/en/CHANGES> |
| 1.6 | 2014-04-24 | 2015-04-21 | 1.6.3 | 2015-04-07 | <https://nginx.org/en/CHANGES-1.6> |
| 1.5 | 2013-05-07 | 2014-04-24 | 1.5.13 | 2014-04-08 | <https://nginx.org/en/CHANGES> |
| 1.4 | 2013-04-24 | 2014-04-24 | 1.4.7 | 2014-03-18 | <https://nginx.org/en/CHANGES-1.4> |
| 1.3 | 2012-05-15 | 2013-05-07 | 1.3.16 | 2013-04-16 | <https://nginx.org/en/CHANGES> |
| 1.2 | 2012-04-23 | 2013-04-24 | 1.2.9 | 2013-05-13 | <https://nginx.org/en/CHANGES-1.2> |
| 1.1 | 2011-08-01 | 2012-05-15 | 1.1.19 | 2012-04-12 | <https://nginx.org/en/CHANGES> |
| 1.0 | 2011-04-12 | 2012-04-23 | 1.0.15 | 2012-04-12 | <https://nginx.org/en/CHANGES-1.0> |

Changelog link template: `https://nginx.org/en/CHANGES-__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2022-01-13
- **category**: server-app
- **tags**: web-server
- **iconSlug**: nginx
- **permalink**: /nginx
- **versionCommand**: nginx -v
- **releasePolicyLink**: <https://web.archive.org/web/20240404205903/https://www.nginx.com/blog/nginx-1-18-1-19-released/#NGINX-Versioning-Explained>

### Identifiers

- **repology**: nginx
- **purl**: `pkg:generic/nginx`
- **purl**: `pkg:deb/debian/nginx`
- **purl**: `pkg:deb/ubuntu/nginx`
- **purl**: `pkg:rpm/amzn/nginx`
- **purl**: `pkg:rpm/redhat/nginx`
- **purl**: `pkg:rpm/centos/nginx`
- **purl**: `pkg:apk/alpine/nginx`
- **purl**: `pkg:rpm/opensuse/nginx`
- **purl**: `pkg:github/nginx/nginx`
- **cpe**: `cpe:2.3:a:f5:nginx`

### Auto

- **methods**:
  - **git**: <https://github.com/nginx/nginx.git>; **regex**: `^release-(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
