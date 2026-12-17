---
id: "eol-electron"
title: "Electron end-of-life and support dates"
aliases:
  - "Electron"
  - "electron"
eol:
  product: "electron"
  category: "framework"
---

# Electron end-of-life and support dates

> [Electron](https://www.electronjs.org/) is a framework for building desktop applications using
> JavaScript, HTML, and CSS. By embedding Chromium and Node.js into its binary, Electron allows you
> to maintain one JavaScript codebase and create cross-platform apps that work on Windows, macOS,
> and Linux.

The latest [_three_ stable major versions are currently supported](https://www.electronjs.org/blog/8-week-cadence).
Only the latest minor release in each major version is supported. A new major stable version is
released every 8 weeks.

All supported releases get fixes that were previously merged to main backported, though this may be
on a case-by-case basis for some older supported releases. When an API is changed or removed in a
way that breaks existing functionality, the previous functionality will be supported for a minimum
of two major versions when possible before being removed.

The Chromium version of Electron is usually bumped within one or two weeks after a new stable
Chromium version gets released. This estimate is not guaranteed and depends on the amount of work
involved with upgrading. Only the stable channel of Chromium is used. If an important fix is in
Chromium's beta or dev channel, it is back-ported.

## End-of-life

When a release branch reaches the end of its support cycle, the series will be deprecated in NPM and
a final end-of-support release will be made. This release will add a warning to inform that an
unsupported version of Electron is in use.

## Other Links

- A list of [officially supported platforms](https://github.com/electron/electron/#platform-support)
- [Best Practices for building secure Electron applications](https://www.electronjs.org/docs/latest/tutorial/security)
- [Versioning Policy](https://www.electronjs.org/docs/latest/tutorial/electron-versioning)
- [Release Timelines](https://www.electronjs.org/docs/latest/tutorial/electron-timelines)
- List of [Breaking Changes](https://www.electronjs.org/docs/latest/breaking-changes)
- [Electron Releases](https://releases.electronjs.org/) website.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | chromeVersion | nodeVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 45 | 2026-10-20 | 2027-04-27 | 45.8.0 | 2026-12-16 | M156 | 24 | <https://releases.electronjs.org/release/v45.8.0> |
| 44 | 2026-08-24 | 2027-03-02 | 44.13.1 | 2026-12-16 | M152 | 24 | <https://releases.electronjs.org/release/v44.13.1> |
| 43 | 2026-06-29 | 2027-01-05 | 43.10.0 | 2026-12-16 | M150 | 24 | <https://releases.electronjs.org/release/v43.10.0> |
| 42 | 2026-05-05 | 2026-10-20 | 42.11.18 | 2026-10-21 | M148 | 24 | <https://releases.electronjs.org/release/v42.11.18> |
| 41 | 2026-03-10 | 2026-08-24 | 41.10.7 | 2026-08-25 | M146 | 24 | <https://releases.electronjs.org/release/v41.10.7> |
| 40 | 2026-01-15 | 2026-07-01 | 40.10.6 | 2026-07-01 | M144 | 24 | <https://releases.electronjs.org/release/v40.10.6> |
| 39 | 2025-10-27 | 2026-05-05 | 39.8.10 | 2026-05-05 | M142 | 22 | <https://releases.electronjs.org/release/v39.8.10> |
| 38 | 2025-09-02 | 2026-03-10 | 38.8.6 | 2026-03-11 | M140 | 22 | <https://releases.electronjs.org/release/v38.8.6> |
| 37 | 2025-06-23 | 2026-01-15 | 37.10.3 | 2025-11-26 | M138 | 22 | <https://releases.electronjs.org/release/v37.10.3> |
| 36 | 2025-04-28 | 2025-10-27 | 36.9.5 | 2025-10-15 | M136 | 22 | <https://releases.electronjs.org/release/v36.9.5> |
| 35 | 2025-03-03 | 2025-09-02 | 35.7.5 | 2025-08-19 | M134 | 22 | <https://releases.electronjs.org/release/v35.7.5> |
| 34 | 2025-01-14 | 2025-06-23 | 34.5.8 | 2025-06-04 | M132 | 20 | <https://releases.electronjs.org/release/v34.5.8> |
| 33 | 2024-10-14 | 2025-04-28 | 33.4.11 | 2025-04-26 | M130 | 20 | <https://releases.electronjs.org/release/v33.4.11> |
| 32 | 2024-08-19 | 2025-03-03 | 32.3.3 | 2025-03-03 | M128 | 20 | <https://releases.electronjs.org/release/v32.3.3> |
| 31 | 2024-06-10 | 2025-01-14 | 31.7.7 | 2025-01-14 | M126 | 20 | <https://releases.electronjs.org/release/v31.7.7> |
| 30 | 2024-04-15 | 2024-10-14 | 30.5.1 | 2024-09-13 | M124 | 20 | <https://releases.electronjs.org/release/v30.5.1> |
| 29 | 2024-02-19 | 2024-08-19 | 29.4.6 | 2024-08-17 | M122 | 20 | <https://releases.electronjs.org/release/v29.4.6> |
| 28 | 2023-12-04 | 2024-06-10 | 28.3.3 | 2024-05-23 | M120 | 18 | <https://releases.electronjs.org/release/v28.3.3> |
| 27 | 2023-10-09 | 2024-04-16 | 27.3.11 | 2024-04-16 | M118 | 18 | <https://releases.electronjs.org/release/v27.3.11> |
| 26 | 2023-08-14 | 2024-02-19 | 26.6.10 | 2024-02-19 | M116 | 18 | <https://releases.electronjs.org/release/v26.6.10> |
| 25 | 2023-05-29 | 2023-12-05 | 25.9.8 | 2023-12-06 | M114 | 18 | <https://releases.electronjs.org/release/v25.9.8> |
| 24 | 2023-04-03 | 2023-10-11 | 24.8.8 | 2023-10-11 | M112 | 18 | <https://releases.electronjs.org/release/v24.8.8> |
| 23 | 2023-02-06 | 2023-08-16 | 23.3.13 | 2023-08-16 | M110 | 18 | <https://releases.electronjs.org/release/v23.3.13> |
| 22 | 2022-11-29 | 2023-10-09 | 22.3.27 | 2023-10-09 | M108 | 16 | <https://releases.electronjs.org/release/v22.3.27> |
| 21 | 2022-09-26 | 2023-04-04 | 21.4.4 | 2023-04-04 | M106 | 16 | <https://releases.electronjs.org/release/v21.4.4> |
| 20 | 2022-08-01 | 2023-02-08 | 20.3.12 | 2023-02-09 | M104 | 16 | <https://releases.electronjs.org/release/v20.3.12> |
| 19 | 2022-05-23 | 2022-11-30 | 19.1.9 | 2022-11-30 | M102 | 16 | <https://releases.electronjs.org/release/v19.1.9> |
| 18 | 2022-03-28 | 2022-09-27 | 18.3.15 | 2022-09-27 | M100 | 16 | <https://releases.electronjs.org/release/v18.3.15> |
| 17 | 2022-01-31 | 2022-08-01 | 17.4.11 | 2022-08-01 | M98 | 16 | <https://releases.electronjs.org/release/v17.4.11> |
| 16 | 2021-11-15 | 2022-05-24 | 16.2.8 | 2022-05-24 | M96 | 16 | <https://releases.electronjs.org/release/v16.2.8> |
| 15 | 2021-09-21 | 2022-05-24 | 15.5.7 | 2022-05-24 | M94 | 16 | <https://releases.electronjs.org/release/v15.5.7> |
| 14 | 2021-08-30 | 2022-03-29 | 14.2.9 | 2022-03-30 | M93 | 14 | <https://releases.electronjs.org/release/v14.2.9> |
| 13 | 2021-05-24 | 2022-02-01 | 13.6.9 | 2022-02-01 | M91 | 14 | <https://releases.electronjs.org/release/v13.6.9> |
| 12 | 2021-03-01 | 2021-11-15 | 12.2.3 | 2021-11-15 | M89 | 14 | <https://releases.electronjs.org/release/v12.2.3> |
| 11 | 2020-11-16 | 2021-08-31 | 11.5.0 | 2021-08-31 | M87 | 12 | <https://releases.electronjs.org/release/v11.5.0> |
| 10 | 2020-08-24 | 2021-05-24 | 10.4.7 | 2021-05-24 | M85 | 12 | <https://releases.electronjs.org/release/v10.4.7> |
| 9 | 2020-05-18 | 2021-03-03 | 9.4.4 | 2021-03-03 | M83 | 12 | <https://releases.electronjs.org/release/v9.4.4> |
| 8 | 2020-02-03 | 2020-11-18 | 8.5.5 | 2020-11-18 | M80 | 12 | <https://releases.electronjs.org/release/v8.5.5> |
| 7 | 2019-10-21 | 2020-08-25 | 7.3.3 | 2020-08-25 | M78 | 12 | <https://releases.electronjs.org/release/v7.3.3> |
| 6 | 2019-07-29 | 2020-05-18 | 6.1.12 | 2020-05-18 | M76 | 12 | <https://releases.electronjs.org/release/v6.1.12> |
| 5 | 2019-04-23 | 2020-02-03 | 5.0.13 | 2019-12-17 | M73 | 12 | <https://releases.electronjs.org/release/v5.0.13> |
| 4 | 2018-12-20 | 2019-10-21 | 4.2.12 | 2019-10-16 | M69 | 10 | <https://releases.electronjs.org/release/v4.2.12> |
| 3 | 2018-09-18 | 2019-07-30 | 3.1.13 | 2019-07-31 | M66 | 10 | <https://releases.electronjs.org/release/v3.1.13> |
| 2 | 2018-05-01 | 2019-04-23 | 2.0.18 | 2019-03-08 | M61 | 8 | <https://releases.electronjs.org/release/v2.0.18> |

Changelog link template: `https://releases.electronjs.org/release/v__LATEST__`

## Product details

- **addedAt**: 2021-12-31
- **category**: framework
- **tags**: javascript-runtime linux-foundation
- **iconSlug**: electron
- **permalink**: /electron
- **versionCommand**: npm show electron version
- **releasePolicyLink**: <https://www.electronjs.org/docs/latest/tutorial/electron-timelines>
- **eolColumn**: Supported

### Custom fields

- **name**: chromeVersion; **display**: after-release-column; **label**: Chrome; **description**: Corresponding Chrome version used in the Electron release
- **name**: nodeVersion; **display**: after-release-column; **label**: Node; **description**: Corresponding Node version used in the Electron release

### Identifiers

- **repology**: electron
- **cpe**: `cpe:/a:electronjs:electron`
- **cpe**: `cpe:2.3:a:electronjs:electron`

### Auto

- **methods**:
  - **npm**: electron
  - release_table: <https://releases.electronjs.org/schedule>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>\d+)\.0\.0$`
      - **releaseDate**: Stable
      - **eol**: End of Life
      - **chromeVersion**: Chromium
      - **nodeVersion**:
        - **column**: Node.js
        - **regex**: `^v(?P<value>\d+).+$`
