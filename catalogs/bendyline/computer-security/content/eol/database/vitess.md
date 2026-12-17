---
id: "eol-vitess"
title: "Vitess end-of-life and support dates"
aliases:
  - "Vitess"
  - "vitess"
eol:
  product: "vitess"
  category: "database"
---

# Vitess end-of-life and support dates

> [Vitess](https://vitess.io/) is a database clustering system for horizontal scaling of MySQL.

A new major version of Vitess is released every four months. Each major version is supported
for one year with high severity bugs (such as data loss or outages) and security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 24 | 2026-04-30 | 2027-04-30 | 24.0.6 | 2026-12-02 | <https://github.com/vitessio/vitess/releases/tag/v24.0.6> |
| 23 | 2025-11-04 | 2026-11-04 | 23.0.9 | 2026-12-02 | <https://github.com/vitessio/vitess/releases/tag/v23.0.9> |
| 22 | 2025-04-29 | 2026-04-29 | 22.0.4 | 2026-02-26 | <https://github.com/vitessio/vitess/releases/tag/v22.0.4> |
| 21 | 2024-10-29 | 2025-10-29 | 21.0.6 | 2025-11-05 | <https://github.com/vitessio/vitess/releases/tag/v21.0.6> |
| 20 | 2024-06-27 | 2025-06-27 | 20.0.8 | 2025-06-18 | <https://github.com/vitessio/vitess/releases/tag/v20.0.8> |
| 19 | 2024-03-06 | 2025-03-06 | 19.0.10 | 2025-02-12 | <https://github.com/vitessio/vitess/releases/tag/v19.0.10> |
| 18 | 2023-11-06 | 2024-11-07 | 18.0.8 | 2024-11-06 | <https://github.com/vitessio/vitess/releases/tag/v18.0.8> |
| 17 | 2023-06-27 | 2024-06-27 | 17.0.7 | 2024-05-08 | <https://github.com/vitessio/vitess/releases/tag/v17.0.7> |
| 16 | 2023-02-28 | 2024-02-28 | 16.0.7 | 2023-12-20 | <https://github.com/vitessio/vitess/releases/tag/v16.0.7> |
| 15 | 2022-10-25 | 2023-10-25 | 15.0.5 | 2023-10-03 | <https://github.com/vitessio/vitess/releases/tag/v15.0.5> |
| 14 | 2022-06-28 | 2023-06-28 | 14.0.5 | 2023-03-30 | <https://github.com/vitessio/vitess/releases/tag/v14.0.5> |
| 13 | 2022-02-22 | 2023-02-22 | 13.0.3 | 2022-09-01 | <https://github.com/vitessio/vitess/releases/tag/v13.0.3> |

Changelog link template: `https://github.com/vitessio/vitess/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-02-24
- **category**: database
- **tags**: linux-foundation
- **iconSlug**: vitess
- **permalink**: /vitess
- **versionCommand**: vtctl --version
- **releasePolicyLink**: <https://github.com/vitessio/enhancements/blob/main/veps/vep-5.md>
- **eolColumn**: Support

### Auto

- **methods**:
  - **git**: <https://github.com/vitessio/vitess.git>

### Identifiers

- **purl**: `pkg:github/vitessio/vitess`
- **purl**: `pkg:docker/vitess/lite`
- **repology**: vitess
- **cpe**: `cpe:2.3:a:linuxfoundation:vitess`
