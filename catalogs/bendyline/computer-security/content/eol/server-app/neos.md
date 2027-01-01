---
id: "eol-neos"
title: "Neos end-of-life and support dates"
aliases:
  - "Neos"
  - "neos"
  - "neoscms"
eol:
  product: "neos"
  category: "server-app"
---

# Neos end-of-life and support dates

> [Neos](https://www.neos.io) is a highly extensible web-based content management system (CMS) written in PHP.

## Release schedule

Neos releases follow Semantic Versioning, and the team strives for a regular Neos release every four months:

- Three minor releases per year, with patch level releases as needed in between
- Major releases happen yearly, assuming there will be breaking changes
- Each release receives bug fixes for at least 1 year (extended by previous LTS) and security fixes for 1 additional year (at least 2 in total)
- Each Long-Term Support (LTS) version receives bug fixes for 2 years and security fixes for 1 additional year (3 in total)

## [PHP Support](https://docs.neos.io/guide/installation-development-setup/system-requirements)

| Version   |    PHP    |
| ------- --| --------- |
| 9.x       | 8.2 - 8.5 |
| 8.3 (LTS) | 8.0 - 8.3 |

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 9.2 | 2026-10-09 |  | 2027-10-01 | 2028-10-01 | 9.2.2 | 2026-12-01 |
| 9.1 | 2025-12-17 |  | 2027-04-01 | 2028-04-01 | 9.1.12 | 2026-12-01 |
| 8.4 | 2025-10-10 | Yes | 2027-04-01 | 2028-04-01 | 8.4.10 | 2026-12-01 |
| 9.0 | 2025-04-03 |  | 2027-04-01 | 2028-04-01 | 9.0.20 | 2026-12-01 |
| 8.3 | 2023-04-24 | Yes | 2026-09-01 | 2027-09-01 | 8.3.37 | 2026-12-01 |
| 8.2 | 2022-12-01 | No | 2024-03-31 | 2025-03-31 | 8.2.14 | 2024-04-19 |
| 8.1 | 2022-09-02 | No | 2024-03-31 | 2025-03-31 | 8.1.14 | 2024-04-19 |
| 8.0 | 2022-04-01 | No | 2024-03-31 | 2025-03-31 | 8.0.19 | 2024-04-19 |
| 7.3 | 2021-12-08 | Yes | 2024-03-31 | 2025-03-31 | 7.3.21 | 2024-04-19 |

Changelog link template: `https://neos.readthedocs.io/en/__RELEASE_CYCLE__/Appendixes/ChangeLogs/{{"__LATEST__" | replace:'.',''}}.html`

## Product details

- **addedAt**: 2024-06-11
- **category**: server-app
- **tags**: php-runtime
- **permalink**: /neos
- **versionCommand**: ./flow
- **releasePolicyLink**: <https://www.neos.io/features/release-process.html>
- **eoasColumn**: true

### Alternate urls

- /neoscms

### Identifiers

- **purl**: `pkg:composer/neos/neos`
- **purl**: `pkg:github/neos/neos`
- **cpe**: `cpe:2.3:a:neos:neos_cms`

### Auto

- **methods**:
  - **git**: <https://github.com/neos/neos.git>
