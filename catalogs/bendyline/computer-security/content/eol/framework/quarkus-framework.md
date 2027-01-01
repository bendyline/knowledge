---
id: "eol-quarkus-framework"
title: "Quarkus end-of-life and support dates"
aliases:
  - "Quarkus"
  - "quarkus-framework"
  - "quarkus"
eol:
  product: "quarkus-framework"
  category: "framework"
---

# Quarkus end-of-life and support dates

> [Quarkus: Supersonic Subatomic Java](https://quarkus.io/) is a Kubernetes Native Java stack tailored for OpenJDK HotSpot and GraalVM,
> crafted from the best of breed Java libraries and standards.

The Quarkus team releases a `major.minor` version every 4 to 6 weeks, and a fix version targeting the latest version every week in between.
[Beginning with Quarkus 3.2](https://quarkus.io/blog/lts-releases/), a new LTS version is also published every 6 months.
For up-to-date release planning information, see [dedicated page](https://github.com/quarkusio/quarkus/wiki/Release-Planning).

Quarkus releases an LTS (Long-Term Support) version every six months.
LTS is designed for users who prioritize stability over new features.
These versions are maintained for one year and receive critical bug and CVE fixes.
An overlap period allows a smooth upgrade to the next LTS.
A new LTS version will be released every six months.
For each LTS, micro-releases will occur every two months (e.g., 3.20.1, 3.20.2).

Non-LTS minor versions are supported with bug fixes and security updates [until the next minor version](https://github.com/quarkusio/quarkus/discussions/29161).
LTS releases are supported for 12 months with critical bug fixes and security patches.

Red Hat provides a commercial build of Quarkus, [Red Hat build of Quarkus (RHBQ)](https://access.redhat.com/products/red-hat-build-quarkus/), with a longer support timeline.
The code base used for this build is the same as the one used for the community version,
but it comes with support, a [slower release cadence](https://access.redhat.com/support/policy/updates/jboss_notes#p_quarkus)
and [certified builds of Quarkus and its dependencies](https://code.quarkus.redhat.com/).
It requires a Red Hat subscription to run in production.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | \<abbr title="Red Hat build of Quarkus"\>RHBQ\</abbr\> | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4.0 | 2026-11-26 |  | 2027-01-01 |  | 4.0.2.1 | 2026-12-16 | <https://quarkus.io/blog/quarkus-4-0-released/> |
| 3.40 | 2026-09-30 | Yes | 2027-09-30 |  | 3.40.2.1 | 2026-12-15 | <https://quarkus.io/blog/quarkus-3-40-released/> |
| 3.39 | 2026-08-27 |  | 2026-09-30 |  | 3.39.5 | 2026-09-23 | <https://quarkus.io/blog/quarkus-3-39-released/> |
| 3.38 | 2026-07-29 |  | 2026-08-27 |  | 3.38.3 | 2026-08-19 | <https://quarkus.io/blog/quarkus-3-38-3-released/> |
| 3.37 | 2026-06-24 |  | 2026-07-29 |  | 3.37.4 | 2026-07-23 | <https://quarkus.io/blog/quarkus-3-37-1-released/> |
| 3.36 | 2026-05-27 |  | 2026-06-24 |  | 3.36.3 | 2026-06-18 | <https://quarkus.io/blog/quarkus-3-36-1-released/> |
| 3.35 | 2026-05-01 |  | 2026-05-27 |  | 3.35.4 | 2026-05-20 | <https://quarkus.io/blog/quarkus-3-35-released/> |
| 3.34 | 2026-03-25 |  | 2026-05-01 |  | 3.34.7 | 2026-05-04 | <https://quarkus.io/blog/quarkus-3-34-released/> |
| 3.33 | 2026-03-25 | Yes | 2027-03-25 | No | 3.33.5.1 | 2026-12-15 | <https://quarkus.io/blog/quarkus-3-33-released/> |
| 3.32 | 2026-02-26 |  | 2026-03-25 |  | 3.32.4 | 2026-03-18 | <https://quarkus.io/blog/quarkus-3-32-2-released/> |
| 3.31 | 2026-01-28 |  | 2026-02-26 |  | 3.31.4 | 2026-02-18 | <https://quarkus.io/blog/quarkus-3-31-released/> |
| 3.30 | 2025-11-26 |  | 2026-01-28 |  | 3.30.8 | 2026-01-23 | <https://github.com/quarkusio/quarkus/releases/tag/3.30.8> |
| 3.29 | 2025-10-29 |  | 2025-11-26 |  | 3.29.4 | 2025-11-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.29.4> |
| 3.28 | 2025-09-24 |  | 2025-10-29 |  | 3.28.5 | 2025-10-22 | <https://github.com/quarkusio/quarkus/releases/tag/3.28.5> |
| 3.27 | 2025-09-24 | Yes | 2026-09-24 | No | 3.27.6.1 | 2026-10-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.27.6.1> |
| 3.26 | 2025-08-28 |  | 2025-09-24 |  | 3.26.4 | 2025-09-17 | <https://github.com/quarkusio/quarkus/releases/tag/3.26.4> |
| 3.25 | 2025-07-30 |  | 2025-08-28 |  | 3.25.4 | 2025-08-20 | <https://github.com/quarkusio/quarkus/releases/tag/3.25.4> |
| 3.24 | 2025-06-25 |  | 2025-07-30 |  | 3.24.5 | 2025-07-23 | <https://github.com/quarkusio/quarkus/releases/tag/3.24.5> |
| 3.23 | 2025-05-28 |  | 2025-06-25 |  | 3.23.4 | 2025-06-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.23.4> |
| 3.22 | 2025-04-30 |  | 2025-05-28 |  | 3.22.3 | 2025-05-15 | <https://github.com/quarkusio/quarkus/releases/tag/3.22.3> |
| 3.21 | 2025-03-26 |  | 2025-04-30 |  | 3.21.4 | 2025-04-24 | <https://github.com/quarkusio/quarkus/releases/tag/3.21.4> |
| 3.20 | 2025-03-26 | Yes | 2026-03-28 | 2026-03-29 | 3.20.6.2 | 2026-06-17 | <https://github.com/quarkusio/quarkus/releases/tag/3.20.6.2> |
| 3.19 | 2025-02-26 |  | 2025-03-28 |  | 3.19.4 | 2025-03-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.19.4> |
| 3.18 | 2025-01-29 |  | 2025-02-26 |  | 3.18.4 | 2025-02-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.18.4> |
| 3.17 | 2024-11-27 |  | 2025-01-29 |  | 3.17.8 | 2025-01-22 | <https://github.com/quarkusio/quarkus/releases/tag/3.17.8> |
| 3.16 | 2024-10-30 |  | 2024-11-27 |  | 3.16.4 | 2024-11-20 | <https://github.com/quarkusio/quarkus/releases/tag/3.16.4> |
| 3.15 | 2024-09-25 | Yes | 2025-09-25 | 2025-09-26 | 3.15.7 | 2025-09-24 | <https://github.com/quarkusio/quarkus/releases/tag/3.15.7> |
| 3.14 | 2024-08-28 |  | 2024-09-25 |  | 3.14.4 | 2024-09-14 | <https://github.com/quarkusio/quarkus/releases/tag/3.14.4> |
| 3.13 | 2024-07-31 |  | 2024-08-28 |  | 3.13.3 | 2024-08-20 | <https://github.com/quarkusio/quarkus/releases/tag/3.13.3> |
| 3.12 | 2024-06-26 |  | 2024-07-31 |  | 3.12.3 | 2024-07-17 | <https://github.com/quarkusio/quarkus/releases/tag/3.12.3> |
| 3.11 | 2024-05-29 |  | 2024-06-26 |  | 3.11.3 | 2024-06-19 | <https://github.com/quarkusio/quarkus/releases/tag/3.11.3> |
| 3.10 | 2024-04-30 |  | 2024-05-29 |  | 3.10.2 | 2024-05-22 | <https://github.com/quarkusio/quarkus/releases/tag/3.10.2> |
| 3.9 | 2024-03-27 |  | 2024-04-30 |  | 3.9.5 | 2024-04-27 | <https://github.com/quarkusio/quarkus/releases/tag/3.9.5> |
| 3.8 | 2024-02-28 | Yes | 2025-02-28 | 2025-03-25 | 3.8.6.1 | 2025-02-27 | <https://github.com/quarkusio/quarkus/releases/tag/3.8.6.1> |
| 3.7 | 2024-01-31 |  | 2024-02-28 |  | 3.7.4 | 2024-02-21 | <https://github.com/quarkusio/quarkus/releases/tag/3.7.4> |
| 3.6 | 2023-11-29 |  | 2024-01-31 |  | 3.6.9 | 2024-01-31 | <https://github.com/quarkusio/quarkus/releases/tag/3.6.9> |
| 3.5 | 2023-10-25 |  | 2023-11-29 |  | 3.5.3 | 2023-11-21 | <https://github.com/quarkusio/quarkus/releases/tag/3.5.3> |
| 3.4 | 2023-09-20 |  | 2023-10-25 |  | 3.4.3 | 2023-10-13 | <https://github.com/quarkusio/quarkus/releases/tag/3.4.3> |
| 3.3 | 2023-08-23 |  | 2023-09-20 |  | 3.3.3 | 2023-09-14 | <https://github.com/quarkusio/quarkus/releases/tag/3.3.3> |
| 3.2 | 2023-07-05 | Yes | 2024-07-05 | 2024-08-28 | 3.2.12 | 2024-04-16 | <https://github.com/quarkusio/quarkus/releases/tag/3.2.12.Final> |
| 3.1 | 2023-05-31 |  | 2023-07-05 |  | 3.1.3 | 2023-06-29 | <https://github.com/quarkusio/quarkus/releases/tag/3.1.3.Final> |
| 3.0 | 2023-04-26 |  | 2023-05-31 |  | 3.0.4 | 2023-05-25 | <https://github.com/quarkusio/quarkus/releases/tag/3.0.4.Final> |
| 2.16 | 2023-01-25 |  | 2023-10-31 |  | 2.16.12 | 2023-10-17 | <https://github.com/quarkusio/quarkus/releases/tag/2.16.12.Final> |
| 2.15 | 2022-12-14 |  | 2023-01-25 |  | 2.15.3 | 2023-01-10 | <https://github.com/quarkusio/quarkus/releases/tag/2.15.3.Final> |
| 2.14 | 2022-11-09 |  | 2022-12-14 |  | 2.14.3 | 2022-12-06 | <https://github.com/quarkusio/quarkus/releases/tag/2.14.3.Final> |
| 2.13 | 2022-09-28 |  | 2022-11-07 | 2024-04-30 | 2.13.9 | 2023-11-22 | <https://github.com/quarkusio/quarkus/releases/tag/2.13.9.Final> |
| 2.12 | 2022-08-31 |  | 2022-09-21 |  | 2.12.3 | 2022-09-20 | <https://github.com/quarkusio/quarkus/releases/tag/2.12.3.Final> |
| 2.11 | 2022-07-27 |  | 2022-08-24 |  | 2.11.3 | 2022-08-24 | <https://github.com/quarkusio/quarkus/releases/tag/2.11.3.Final> |
| 2.10 | 2022-06-22 |  | 2022-07-26 |  | 2.10.4 | 2022-07-27 | <https://github.com/quarkusio/quarkus/releases/tag/2.10.4.Final> |
| 2.9 | 2022-05-11 |  | 2022-06-15 |  | 2.9.2 | 2022-05-25 | <https://github.com/quarkusio/quarkus/releases/tag/2.9.2.Final> |
| 2.8 | 2022-04-12 |  | 2022-05-06 |  | 2.8.3 | 2022-05-06 | <https://github.com/quarkusio/quarkus/releases/tag/2.8.3.Final> |
| 2.7 | 2022-02-02 |  | 2022-05-30 | 2023-06-14 | 2.7.7 | 2023-01-26 | <https://github.com/quarkusio/quarkus/releases/tag/2.7.7.Final> |
| 2.6 | 2021-12-22 |  | 2022-01-26 |  | 2.6.3 | 2022-01-20 | <https://github.com/quarkusio/quarkus/releases/tag/2.6.3.Final> |
| 2.5 | 2021-11-24 |  | 2021-12-17 |  | 2.5.4 | 2021-12-20 | <https://github.com/quarkusio/quarkus/releases/tag/2.5.4.Final> |
| 2.4 | 2021-10-27 |  | 2021-11-17 |  | 2.4.2 | 2021-11-12 | <https://github.com/quarkusio/quarkus/releases/tag/2.4.2.Final> |
| 2.3 | 2021-10-06 |  | 2021-10-20 |  | 2.3.1 | 2021-10-20 | <https://github.com/quarkusio/quarkus/releases/tag/2.3.1.Final> |
| 2.2 | 2021-08-31 |  | 2021-12-21 | 2022-07-18 | 2.2.5 | 2021-12-21 | <https://github.com/quarkusio/quarkus/releases/tag/2.2.5.Final> |
| 2.1 | 2021-07-29 |  | 2021-08-26 |  | 2.1.4 | 2021-08-26 | <https://github.com/quarkusio/quarkus/releases/tag/2.1.4.Final> |
| 2.0 | 2021-06-30 |  | 2021-07-22 |  | 2.0.3 | 2021-07-22 | <https://github.com/quarkusio/quarkus/releases/tag/2.0.3.Final> |
| 1 | 2019-11-25 |  | 2021-06-23 | 2021-11-20 | 1.13.7 | 2021-06-09 | <https://github.com/quarkusio/quarkus/releases/tag/1.13.7.Final> |
| 0 | 2018-12-12 |  | 2019-11-25 |  | 0.28.1 | 2019-11-04 | <https://github.com/quarkusio/quarkus/releases/tag/0.28.1> |

Changelog link template: `https://github.com/quarkusio/quarkus/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2022-11-08
- **category**: framework
- **tags**: java-runtime
- **iconSlug**: quarkus
- **permalink**: /quarkus-framework
- **releasePolicyLink**: <https://quarkus.io/security/>
- **eolColumn**: Support
- **eoesColumn**: \<abbr title="Red Hat build of Quarkus"\>RHBQ\</abbr\>

### Alternate urls

- /quarkus

### Identifiers

- **repology**: quarkus
- **cpe**: `cpe:/a:quarkus:quarkus`
- **cpe**: `cpe:2.3:a:quarkus:quarkus`
- **purl**: `pkg:maven/io.quarkus.platform/quarkus-bom`
- **purl**: `pkg:github/quarkusio/quarkus`

### Auto

- **methods**:
  - github_releases: quarkusio/quarkus; **regex**: ^(?\:Release )?(?P\<version\>\[1-9\]\[\\d\\.\]+)(\\.Final)?\$; **template**: `{{version}}`
