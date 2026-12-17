---
id: "eol-checkmk"
title: "Checkmk end-of-life and support dates"
aliases:
  - "Checkmk"
  - "checkmk"
eol:
  product: "checkmk"
  category: "server-app"
---

# Checkmk end-of-life and support dates

> [Checkmk](https://checkmk.com/) is an infrastructure and application monitoring platform for monitoring servers, networks, cloud environments, containers, applications, and services.

Checkmk follows a regular release lifecycle with stable major releases typically published every 12 to 18 months. Each major release receives active maintenance followed by a passive maintenance period during which security fixes and selected bug fixes may continue to be provided.

Only the latest patch release within a supported major cycle receives updates, upgrading to the latest patch version within a supported release cycle is always recommended.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 2.5 | 2026-04-28 | 2028-04-28 | 2.5.0p22 | 2026-11-30 | <https://docs.checkmk.com/2.5.0/en/release_notes.html> |
| 2.4 | 2025-05-06 | 2027-05-06 | 2.4.0p42 | 2026-11-24 | <https://checkmk.com/company/newsroom/checkmk-24-integrates-opentelemetry-and-synthetic-testing> |
| 2.3 | 2024-04-29 | 2026-10-29 | 2.3.0p52 | 2026-10-26 | <https://checkmk.com/company/newsroom/checkmk-takes-application-monitoring-next-level-synthetic-monitoring> |
| 2.2 | 2023-05-23 | 2025-11-23 | 2.2.0p46 | 2026-06-12 | <https://docs.checkmk.com/2.2.0/en/release_notes.html> |
| 2.1 | 2022-05-24 | 2024-11-24 | 2.1.0p49 | 2024-11-20 | <https://docs.checkmk.com/2.1.0/en/cmk_versions.html> |
| 2.0 | 2021-03-09 | 2023-09-09 | 2.0.0p39 | 2023-09-25 | <https://docs.checkmk.com/2.1.0/en/cmk_versions.html> |

Changelog link template: `https://docs.checkmk.com/__RELEASE_CYCLE__.0/en/release_notes.html`

## Product details

- **addedAt**: 2026-06-01
- **category**: server-app
- **tags**: monitoring
- **iconSlug**: checkmk
- **permalink**: /checkmk
- **versionCommand**: omd version
- **releasePolicyLink**: <https://docs.checkmk.com/latest/en/cmk_versions.html>

### Auto

- **methods**:
  - **git**: <https://github.com/Checkmk/checkmk.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(?:p(?P<p>\d+))?$`; **template**: \{\{major\}\}.\{\{minor\}\}.\{\{patch\}\}\{% if p %\}p\{\{p\}\}\{% endif %\}

### Identifiers

- **purl**: `pkg:github/Checkmk/checkmk`
