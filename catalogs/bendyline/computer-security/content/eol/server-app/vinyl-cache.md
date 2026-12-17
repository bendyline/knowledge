---
id: "eol-vinyl-cache"
title: "Vinyl Cache end-of-life and support dates"
aliases:
  - "Vinyl Cache"
  - "vinyl-cache"
eol:
  product: "vinyl-cache"
  category: "server-app"
---

# Vinyl Cache end-of-life and support dates

> [Vinyl Cache](https://vinyl-cache.org/index.html) (formerly known as “Varnish Cache”) is a web application accelerator also known as a caching HTTP reverse proxy.

A new minor version is released every 6 months.

A list of security vulnerabilities is [available here](https://vinyl-cache.org/security/index.html).
You can also subscribe to the [vinyl-announce](https://vinyl-cache.org/lists/mailman/listinfo/vinyl-announce)
mailing list.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 9.1 | 2026-09-16 | 2026-10-29 | No | 9.1.1 | 2026-12-10 | <https://vinyl-cache.org/releases/rel9.1.1.html> |
| 9.0 | 2026-03-16 |  | 2027-03-16 | 9.0.3 | 2026-12-10 | <https://vinyl-cache.org/releases/rel9.0.3.html> |
| 8.0 | 2025-09-15 |  | 2026-09-15 | 8.0.2 | 2026-05-18 | <https://vinyl-cache.org/releases/rel8.0.2.html> |
| 7.7 | 2025-03-17 |  | 2026-03-15 | 7.7.3 | 2025-08-20 | <https://vinyl-cache.org/releases/rel7.7.3.html> |
| 7.6 | 2024-09-13 |  | 2025-09-15 | 7.6.5 | 2025-08-20 | <https://vinyl-cache.org/releases/rel7.6.5.html> |
| 7.5 | 2024-03-18 |  | 2025-03-15 | 7.5.0 | 2024-03-18 | <https://vinyl-cache.org/releases/rel7.5.0.html> |
| 7.4 | 2023-09-15 |  | 2024-09-15 | 7.4.3 | 2024-03-18 | <https://vinyl-cache.org/releases/rel7.4.3.html> |
| 7.3 | 2023-03-15 |  | 2024-03-15 | 7.3.2 | 2024-03-18 | <https://vinyl-cache.org/releases/rel7.3.2.html> |
| 7.2 | 2022-09-15 |  | 2023-09-15 | 7.2.1 | 2022-10-11 | <https://vinyl-cache.org/releases/rel7.2.1.html> |
| 7.1 | 2022-03-15 |  | 2023-03-15 | 7.1.2 | 2022-10-10 | <https://vinyl-cache.org/releases/rel7.1.2.html> |
| 7.0 | 2021-09-15 |  | 2022-09-15 | 7.0.3 | 2022-08-05 | <https://vinyl-cache.org/releases/rel7.0.3.html> |
| 6.0 | 2018-03-15 | Yes | 2027-04-15 | 6.0.18 | 2026-05-18 | <https://vinyl-cache.org/releases/rel6.0.18.html> |

Changelog link template: `https://vinyl-cache.org/releases/rel__LATEST__.html`

## Product details

- **addedAt**: 2022-07-05
- **category**: server-app
- **tags**: web-server
- **permalink**: /vinyl-cache
- **versionCommand**: vinyld -V
- **releasePolicyLink**: <https://vinyl-cache.org/releases/index.html>

### Identifiers

- **repology**: varnish
- **purl**: `pkg:brew/varnish`
- **purl**: `pkg:docker/library/varnish`
- **cpe**: `cpe:2.3:a:varnish_cache_project:varnish_cache`
- **cpe**: `cpe:/a:varnish_cache_project:varnish_cache`

### Auto

- **methods**:
  - release_table: <https://vinyl-cache.org/releases/index.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: ^(Vinyl\|Varnish) Cache (?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\\.(?P\<patch\>\\d+)\$
        - **template**: `{{major}}.{{minor}}`
      - **eol**: EOL Date
  - version_table: <https://vinyl-cache.org/releases/index.html>; name_column: Release; **regex**: ^(Vinyl\|Varnish) Cache (?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\\.(?P\<patch\>\\d+)\$; **template**: `{{major}}.{{minor}}.{{patch}}`; date_column: Date
