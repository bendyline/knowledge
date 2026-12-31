---
id: "eol-kiali"
title: "Kiali end-of-life and support dates"
aliases:
  - "Kiali"
  - "kiali"
eol:
  product: "kiali"
  category: "server-app"
---

# Kiali end-of-life and support dates

> [Kiali](https://kiali.io/) is a console for Istio service mesh. Kiali can be quickly installed
> as an Istio add-on, or trusted as a part of your production environment.

Kiali releases a new minor version approximately every 3 weeks and has no release cycle of its own:
security updates are provided only for the Kiali versions used by a supported version of Istio or of
Red Hat OpenShift Service Mesh (OSSM). End of life dates above therefore follow the
[Istio release each cycle was tested against](https://kiali.io/docs/installation/installation-guide/prerequisites/#version-compatibility).

Cycles bundled with OSSM keep receiving patch releases under Red Hat's OSSM lifecycle, which is why
their latest patch release can be more recent than their end of life date.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | supportedIstioVersions | ossmVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.36 | 2026-12-07 |  | 2027-06-30 | 2.36.1 | 2026-12-14 | 1.30 - 1.32 |  | <https://github.com/kiali/kiali/releases/tag/v2.36.1> |
| 2.35 | 2026-11-15 |  | 2027-06-30 | 2.35.1 | 2026-12-02 | 1.30 - 1.32 |  | <https://github.com/kiali/kiali/releases/tag/v2.35.1> |
| 2.34 | 2026-10-25 |  | 2027-06-30 | 2.34.1 | 2026-11-02 | 1.30 - 1.32 |  | <https://github.com/kiali/kiali/releases/tag/v2.34.1> |
| 2.33 | 2026-10-04 |  | 2027-03-31 | 2.33.3 | 2026-12-18 | 1.29 - 1.31 | 3.5 | <https://github.com/kiali/kiali/releases/tag/v2.33.3> |
| 2.32 | 2026-09-13 |  | 2027-03-31 | 2.32.0 | 2026-09-13 | 1.29 - 1.31 |  | <https://github.com/kiali/kiali/releases/tag/v2.32.0> |
| 2.31 | 2026-08-23 |  | 2027-03-31 | 2.31.0 | 2026-08-23 | 1.29 - 1.31 |  | <https://github.com/kiali/kiali/releases/tag/v2.31.0> |
| 2.30 | 2026-08-02 |  | 2026-12-31 | 2.30.0 | 2026-08-02 | 1.28 - 1.30 |  | <https://github.com/kiali/kiali/releases/tag/v2.30.0> |
| 2.29 | 2026-07-12 |  | 2026-12-31 | 2.29.0 | 2026-07-12 | 1.28 - 1.30 |  | <https://github.com/kiali/kiali/releases/tag/v2.29.0> |
| 2.28 | 2026-06-22 |  | 2026-12-31 | 2.28.0 | 2026-06-22 | 1.28 - 1.30 |  | <https://github.com/kiali/kiali/releases/tag/v2.28.0> |
| 2.27 | 2026-06-01 |  | 2026-12-31 | 2.27.8 | 2026-12-08 | 1.28 - 1.30 | 3.4 | <https://github.com/kiali/kiali/releases/tag/v2.27.8> |
| 2.26 | 2026-05-11 |  | 2026-12-31 | 2.26.1 | 2026-05-27 | 1.28 - 1.30 |  | <https://github.com/kiali/kiali/releases/tag/v2.26.1> |
| 2.25 | 2026-04-20 |  | 2026-10-31 | 2.25.0 | 2026-04-20 | 1.27 - 1.29 |  | <https://github.com/kiali/kiali/releases/tag/v2.25.0> |
| 2.24 | 2026-03-30 |  | 2026-10-31 | 2.24.0 | 2026-03-30 | 1.27 - 1.29 |  | <https://github.com/kiali/kiali/releases/tag/v2.24.0> |
| 2.23 | 2026-03-09 |  | 2026-10-31 | 2.23.0 | 2026-03-09 | 1.27 - 1.29 |  | <https://github.com/kiali/kiali/releases/tag/v2.23.0> |
| 2.22 | 2026-02-16 |  | 2026-10-31 | 2.22.14 | 2026-12-08 | 1.27 - 1.29 | 3.3 | <https://github.com/kiali/kiali/releases/tag/v2.22.14> |
| 2.21 | 2026-01-26 |  | 2026-10-31 | 2.21.0 | 2026-01-26 | 1.27 - 1.29 |  | <https://github.com/kiali/kiali/releases/tag/v2.21.0> |
| 2.20 | 2025-12-22 |  | 2026-07-01 | 2.20.0 | 2025-12-22 | 1.26 - 1.28 |  | <https://github.com/kiali/kiali/releases/tag/v2.20.0> |
| 2.19 | 2025-11-24 |  | 2026-07-01 | 2.19.0 | 2025-11-24 | 1.26 - 1.28 |  | <https://github.com/kiali/kiali/releases/tag/v2.19.0> |
| 2.18 | 2025-11-03 |  | 2026-07-01 | 2.18.0 | 2025-11-03 | 1.26 - 1.28 |  | <https://github.com/kiali/kiali/releases/tag/v2.18.0> |
| 2.17 | 2025-10-13 |  | 2026-07-01 | 2.17.18 | 2026-12-03 | 1.26 - 1.28 | 3.2 | <https://github.com/kiali/kiali/releases/tag/v2.17.18> |
| 2.16 | 2025-09-22 |  | 2026-04-07 | 2.16.0 | 2025-09-22 | 1.25 - 1.27 |  | <https://github.com/kiali/kiali/releases/tag/v2.16.0> |
| 2.15 | 2025-09-02 |  | 2026-04-07 | 2.15.0 | 2025-09-02 | 1.25 - 1.27 |  | <https://github.com/kiali/kiali/releases/tag/v2.15.0> |
| 2.14 | 2025-08-11 |  | 2026-04-07 | 2.14.0 | 2025-08-11 | 1.25 - 1.27 |  | <https://github.com/kiali/kiali/releases/tag/v2.14.0> |
| 2.13 | 2025-07-21 |  | 2026-04-07 | 2.13.0 | 2025-07-21 | 1.24 - 1.27 |  | <https://github.com/kiali/kiali/releases/tag/v2.13.0> |
| 2.12 | 2025-06-30 |  | 2026-04-07 | 2.12.0 | 2025-06-30 | 1.24 - 1.27 |  | <https://github.com/kiali/kiali/releases/tag/v2.12.0> |
| 2.11 | 2025-06-09 |  | 2025-12-22 | 2.11.21 | 2026-12-03 | 1.24 - 1.26 | 3.1 | <https://github.com/kiali/kiali/releases/tag/v2.11.21> |
| 2.10 | 2025-05-19 |  | 2025-12-22 | 2.10.0 | 2025-05-19 | 1.24 - 1.26 |  | <https://github.com/kiali/kiali/releases/tag/v2.10.0> |
| 2.9 | 2025-04-28 |  | 2025-12-22 | 2.9.0 | 2025-04-28 | 1.24 - 1.26 |  | <https://github.com/kiali/kiali/releases/tag/v2.9.0> |
| 2.8 | 2025-04-07 |  | 2025-09-30 | 2.8.0 | 2025-04-07 | 1.23 - 1.25 |  | <https://github.com/kiali/kiali/releases/tag/v2.8.0> |
| 2.7 | 2025-03-17 |  | 2025-09-30 | 2.7.1 | 2025-03-18 | 1.23 - 1.25 |  | <https://github.com/kiali/kiali/releases/tag/v2.7.1> |
| 2.6 | 2025-02-24 |  | 2025-09-30 | 2.6.0 | 2025-02-24 | 1.23 - 1.25 |  | <https://github.com/kiali/kiali/releases/tag/v2.6.0> |
| 2.5 | 2025-02-03 |  | 2025-09-30 | 2.5.0 | 2025-02-03 | 1.22 - 1.25 |  | <https://github.com/kiali/kiali/releases/tag/v2.5.0> |
| 2.4 | 2025-01-13 |  | 2025-06-24 | 2.4.25 | 2026-10-07 | 1.22 - 1.24 | 3.0 | <https://github.com/kiali/kiali/releases/tag/v2.4.25> |
| 2.3 | 2024-12-23 |  | 2025-06-24 | 2.3.0 | 2024-12-23 | 1.24 |  | <https://github.com/kiali/kiali/releases/tag/v2.3.0> |
| 2.2 | 2024-12-02 |  | 2025-06-24 | 2.2.0 | 2024-12-02 | 1.24 |  | <https://github.com/kiali/kiali/releases/tag/v2.2.0> |
| 2.1 | 2024-11-11 |  | 2025-06-24 | 2.1.1 | 2024-12-04 | 1.24 |  | <https://github.com/kiali/kiali/releases/tag/v2.1.1> |
| 2.0 | 2024-10-21 |  | 2025-06-24 | 2.0.0 | 2024-10-21 | 1.24 |  | <https://github.com/kiali/kiali/releases/tag/v2.0.0> |
| 1.89 | 2024-08-19 |  | Yes | 1.89.8 | 2024-11-05 |  |  | <https://github.com/kiali/kiali/releases/tag/v1.89.8> |
| 1.73 | 2023-08-28 | Yes | Yes | 1.73.33 | 2026-06-18 | 1.18 | 2.5 - 2.6 | <https://github.com/kiali/kiali/releases/tag/v1.73.33> |

Changelog link template: `https://github.com/kiali/kiali/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-09-14
- **category**: server-app
- **permalink**: /kiali
- **versionCommand**: kiali version
- **releasePolicyLink**: <https://github.com/kiali/kiali?tab=security-ov-file#supported-versions>

### Custom fields

- **name**: supportedIstioVersions; **display**: after-release-column; **label**: Istio; **description**: Supported Istio versions; **link**: <https://kiali.io/docs/installation/installation-guide/prerequisites/#version-compatibility>
- **name**: ossmVersion; **display**: after-release-column; **label**: OSSM; **description**: Corresponding Red Hat OpenShift Service Mesh versions; **link**: <https://kiali.io/docs/installation/installation-guide/prerequisites/#openshift-service-mesh-version-compatibility>

### Identifiers

- **repology**: kiali
- **purl**: `pkg:docker/kiali/kiali`
- **purl**: `pkg:github/kiali/kiali`

### Auto

- **methods**:
  - **git**: <https://github.com/kiali/kiali.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
