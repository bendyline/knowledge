---
id: "eol-angular"
title: "Angular end-of-life and support dates"
aliases:
  - "Angular"
  - "angular"
eol:
  product: "angular"
  category: "framework"
---

# Angular end-of-life and support dates

> [Angular](https://angular.dev/) is a TypeScript-based free and open-source web application
> framework led from Google that was designed as a ground-up rewrite of AngularJS.

All major releases are typically supported for 18 months. This includes 6 months of active support,
with regular updates and patches, followed by 12 months of long-term support (LTS), with only
critical and security fixes. Only newly identified security vulnerabilities and regression fixes
are considered for LTS versions.

Angular follows [semantic versioning](https://semver.org). Major releases happen roughly every 6
months, with 1–3 minor releases for every major release. There is an
[update guide](https://angular.dev/update "Keeping your Angular projects up-to-date")
available.

Commercial support is available for all deprecated versions of Angular through the
[HeroDevs Never-Ending Support](https://www.herodevs.com/support/nes-angular) initiative.

*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 22 | 2026-06-03 | 2027-06-30 | 2028-06-30 | No | 22.3.3 | 2026-12-09 | <https://github.com/angular/angular/releases/tag/v22.3.3> |
| 21 | 2025-11-19 | 2026-06-03 | 2027-06-30 | No | 21.2.27 | 2026-12-02 | <https://github.com/angular/angular/releases/tag/v21.2.27> |
| 20 | 2025-05-28 | 2025-11-19 | 2026-11-28 | No | 20.3.36 | 2026-12-02 | <https://github.com/angular/angular/releases/tag/v20.3.36> |
| 19 | 2024-11-19 | 2025-05-28 | 2026-05-19 | No | 19.2.25 | 2026-06-02 | <https://github.com/angular/angular/releases/tag/v19.2.25> |
| 18 | 2024-05-22 | 2024-11-19 | 2025-11-21 | No | 18.2.14 | 2025-09-10 | <https://github.com/angular/angular/releases/tag/18.2.14> |
| 17 | 2023-11-08 | 2024-05-08 | 2025-05-15 | No | 17.3.12 | 2024-07-17 | <https://github.com/angular/angular/releases/tag/17.3.12> |
| 16 | 2023-05-03 | 2023-11-08 | 2024-11-08 | No | 16.2.12 | 2023-11-02 | <https://github.com/angular/angular/releases/tag/16.2.12> |
| 15 | 2022-11-16 | 2023-05-03 | 2024-05-18 | No | 15.2.10 | 2023-10-04 | <https://github.com/angular/angular/releases/tag/15.2.10> |
| 14 | 2022-06-02 | 2022-11-18 | 2023-11-18 | No | 14.3.0 | 2023-03-13 | <https://github.com/angular/angular/releases/tag/14.3.0> |
| 13 | 2021-11-03 | 2022-06-02 | 2023-05-04 | No | 13.4.0 | 2023-04-06 | <https://github.com/angular/angular/releases/tag/13.4.0> |
| 12 | 2021-05-13 | 2021-11-12 | 2022-11-12 | No | 12.2.17 | 2022-11-22 | <https://github.com/angular/angular/releases/tag/12.2.17> |
| 11 | 2020-11-11 | 2021-05-11 | 2022-05-11 | No | 11.2.14 | 2021-05-12 | <https://github.com/angular/angular/releases/tag/11.2.14> |
| 10 | 2020-06-24 | 2020-12-24 | 2021-12-24 | No | 10.2.5 | 2021-04-21 | <https://github.com/angular/angular/releases/tag/10.2.5> |
| 9 | 2020-02-06 | 2020-08-06 | 2021-08-06 | No | 9.1.13 | 2020-12-16 | <https://github.com/angular/angular/releases/tag/9.1.13> |

Changelog link template: `https://github.com/angular/angular/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2021-08-19
- **category**: framework
- **tags**: google javascript-runtime herodevs
- **iconSlug**: angular
- **permalink**: /angular
- **versionCommand**: ng version
- **releasePolicyLink**: <https://angular.dev/reference/releases>
- **eoasColumn**: true
- **eoesColumn**: Commercial Support

### Identifiers

- **purl**: `pkg:npm/%40angular/core`
- **purl**: `pkg:github/angular/angular`
- **cpe**: `cpe:/a:angular:angular`
- **cpe**: `cpe:2.3:a:angular:angular`

### Auto

- **methods**:
  - **git**: <https://github.com/angular/angular.git>
  - release_table: <https://angular.dev/reference/releases#actively-supported-versions>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^\^(?P<value>\d+)\.0\.0$`
      - **releaseDate**: Released
      - **eoas**: Active ends
      - **eol**: LTS ends
