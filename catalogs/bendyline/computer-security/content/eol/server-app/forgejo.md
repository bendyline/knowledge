---
id: "eol-forgejo"
title: "Forgejo end-of-life and support dates"
aliases:
  - "Forgejo"
  - "forgejo"
eol:
  product: "forgejo"
  category: "server-app"
---

# Forgejo end-of-life and support dates

> [Forgejo](https://forgejo.org/) is a self-hosted lightweight software forge.

Stable releases are released every quarter and receive support for three months.
Long-term support releases are published in the first quarter of every year
and receive critical bugfixes and security support for one year and three months.

The Forgejo security team publishes advance notice of upcoming security
releases on the [security-announcements issue tracker](https://codeberg.org/forgejo/security-announcements/issues).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 17.0 | 2026-10-15 |  | 2027-01-28 | 17.0.4 | 2026-12-17 | <https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.4> |
| 16.0 | 2026-07-16 |  | 2026-10-29 | 16.0.7 | 2026-10-26 | <https://codeberg.org/forgejo/forgejo/releases/tag/v16.0.7> |
| 15.0 | 2026-04-16 | Yes | 2027-07-15 | 15.0.14 | 2026-12-17 | <https://codeberg.org/forgejo/forgejo/releases/tag/v15.0.14> |
| 14.0 | 2026-01-15 |  | 2026-04-30 | 14.0.5 | 2026-04-29 | <https://codeberg.org/forgejo/forgejo/releases/tag/v14.0.5> |
| 13.0 | 2025-10-16 |  | 2026-01-29 | 13.0.5 | 2026-01-16 | <https://codeberg.org/forgejo/forgejo/releases/tag/v13.0.5> |
| 12.0 | 2025-07-17 |  | 2025-10-16 | 12.0.4 | 2025-09-19 | <https://codeberg.org/forgejo/forgejo/releases/tag/v12.0.4> |
| 11.0 | 2025-04-16 | Yes | 2026-07-16 | 11.0.16 | 2026-07-09 | <https://codeberg.org/forgejo/forgejo/releases/tag/v11.0.16> |
| 10.0 | 2025-01-16 |  | 2025-04-16 | 10.0.3 | 2025-03-22 | <https://codeberg.org/forgejo/forgejo/releases/tag/v10.0.3> |
| 9.0 | 2024-10-16 |  | 2025-01-16 | 9.0.3 | 2024-12-12 | <https://codeberg.org/forgejo/forgejo/releases/tag/v9.0.3> |
| 8.0 | 2024-07-30 |  | 2024-10-16 | 8.0.3 | 2024-09-06 | <https://codeberg.org/forgejo/forgejo/releases/tag/v8.0.3> |
| 7.0 | 2024-04-23 | Yes | 2025-07-17 | 7.0.16 | 2025-07-10 | <https://codeberg.org/forgejo/forgejo/releases/tag/v7.0.16> |

Changelog link template: `https://codeberg.org/forgejo/forgejo/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-12-09
- **category**: server-app
- **iconSlug**: forgejo
- **permalink**: /forgejo
- **versionCommand**: forgejo --version
- **releasePolicyLink**: <https://forgejo.org/docs/latest/admin/upgrade/#release-life-cycle>

### Auto

- **methods**:
  - **git**: <https://codeberg.org/forgejo/forgejo.git>
  - release_table: <https://forgejo.org/docs/latest/admin/release-schedule/>; **selector**: main table; header_selector: thead tr; rows_selector: tbody tr
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Release Date
      - **eol**: End Of Life

### Identifiers

- **repology**: forgejo
- **cpe**: `cpe:2.3:a:forgejo:forgejo`
