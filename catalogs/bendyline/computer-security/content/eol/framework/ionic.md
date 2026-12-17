---
id: "eol-ionic"
title: "Ionic Framework end-of-life and support dates"
aliases:
  - "Ionic Framework"
  - "ionic"
  - "ionic-framework"
eol:
  product: "ionic"
  category: "framework"
---

# Ionic Framework end-of-life and support dates

> [The Ionic Framework](https://ionicframework.com) is an open source mobile UI toolkit for building
> modern cross-platform mobile apps from a single code base in Angular, React or Vue.

Only the latest version sees active development. The previous release gets critical bug and security
fixes for a limited time, documented on [this page](https://ionicframework.com/docs/reference/support#framework-maintenance-and-support-status)
(usually six months).

Extended Support is available along with the [Ionic Enterprise](https://ionic.io/enterprise) offering.

## [Compatibility Recommendations](https://ionicframework.com/docs/reference/support#compatibility-recommendations)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Maintenance | Extended support ends | Latest version | Latest release date | minAngularVersion | maxAngularVersion | supportedReactVersions | supportedVueVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | 2026-08-19 | No | No | No | 9.1.1 | 2026-12-16 | v18 | v22.x | v18+ | v3.5+ | <https://github.com/ionic-team/ionic-framework/releases/tag/v9.1.1> |
| 8 | 2024-04-17 | 2026-08-19 | 2027-02-19 | 2027-08-19 | 8.8.21 | 2026-11-20 | v16 | v20.x | v17+ | v3.0.6+ | <https://github.com/ionic-team/ionic-framework/releases/tag/v8.8.21> |
| 7 | 2023-03-29 | 2024-04-17 | 2024-10-17 | 2025-04-17 | 7.8.6 | 2024-04-24 | v14 | v17.x | v17+ | v3.0.6+ | <https://github.com/ionic-team/ionic-framework/releases/tag/v7.8.6> |
| 6 | 2021-12-08 | 2023-03-29 | 2023-09-29 | 2024-03-29 | 6.7.5 | 2023-06-08 | v12 | v15.x | v17+ | v3.0.6+ | <https://github.com/ionic-team/ionic-framework/releases/tag/v6.7.5> |
| 5 | 2020-02-11 | 2021-12-08 | 2022-06-08 | 2022-12-08 | 5.9.4 | 2022-04-27 | v8.2 | v12.x | v16.8+ | v3.0+ | <https://github.com/ionic-team/ionic-framework/releases/tag/v5.9.4> |
| 4 | 2019-01-23 | 2020-02-11 | 2020-08-11 | 2022-09-30 | 4.11.13 | 2020-10-01 | v8.2 | v11.x | v16.8+ | N/A | <https://github.com/ionic-team/ionic-framework/releases/tag/v4.11.13> |
| 3 | 2017-04-05 | 2019-01-23 | 2019-10-30 | 2020-08-11 | 3.9.3 | 2019-01-14 | v5.2.11 | v5.2.11 | N/A | N/A | <https://github.com/ionic-team/ionic-framework/releases/tag/v3.9.3> |
| 2 | 2017-01-24 | 2017-04-05 | 2017-04-05 | 2017-04-05 | 2.3.0 | 2017-03-17 | v2.x | v2.x | N/A | N/A | <https://github.com/ionic-team/ionic-framework/releases/tag/v2.3.0> |
| 1 | 2015-05-12 | 2017-01-25 | 2017-01-25 | 2017-01-25 | 1.3.2 | 2016-10-24 | v1.x | v1.x | N/A | N/A | <https://github.com/ionic-team/ionic-framework/releases/tag/v1.3.2> |

Changelog link template: `https://github.com/ionic-team/ionic-framework/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2022-12-30
- **category**: framework
- **tags**: javascript-runtime
- **iconSlug**: ionic
- **permalink**: /ionic
- **releasePolicyLink**: <https://ionicframework.com/docs/reference/support>
- **eoasColumn**: true
- **eolColumn**: Maintenance
- **eoesColumn**: true

### Alternate urls

- /ionic-framework

### Custom fields

- **name**: minAngularVersion; **display**: api-only; **label**: Min. Angular; **description**: Minimum required Angular version; **link**: <https://ionicframework.com/docs/reference/support#compatibility-recommendations>
- **name**: maxAngularVersion; **display**: api-only; **label**: Max Angular; **description**: Maximum required Angular version; **link**: <https://ionicframework.com/docs/reference/support#compatibility-recommendations>
- **name**: supportedReactVersions; **display**: api-only; **label**: React; **description**: Supported React versions; **link**: <https://ionicframework.com/docs/reference/support#compatibility-recommendations>
- **name**: supportedVueVersions; **display**: api-only; **label**: Vue; **description**: Supported Vue versions; **link**: <https://ionicframework.com/docs/reference/support#compatibility-recommendations>

### Identifiers

- **purl**: `pkg:github/ionic-team/ionic-framework`
- **purl**: `pkg:npm/%40ionic/core`

### Auto

- **methods**:
  - **git**: <https://github.com/ionic-team/ionic-framework.git>
  - release_table: <https://ionicframework.com/docs/reference/support#1>
    - **fields**:
      - **releaseCycle**: Framework
      - **minAngularVersion**: Minimum Angular Version
      - **maxAngularVersion**:
        - **column**: Maximum Angular Version
        - **regex**:
          - `^(?P<value>v\d+\.x).*$`
          - `^(?P<value>v\d+\.\d+.\d+).*$`
  - release_table: <https://ionicframework.com/docs/reference/support#2>
    - **fields**:
      - **releaseCycle**: Framework
      - **supportedReactVersions**: Required React Version
  - release_table: <https://ionicframework.com/docs/reference/support#compatibility-recommendations>
    - **fields**:
      - **releaseCycle**: Framework
      - **supportedVueVersions**: Required Vue Version
