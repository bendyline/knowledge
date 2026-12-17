---
id: "eol-varnish"
title: "Varnish end-of-life and support dates"
aliases:
  - "Varnish"
  - "varnish"
  - "varnish-cache"
eol:
  product: "varnish"
  category: "server-app"
---

# Varnish end-of-life and support dates

> [Varnish](https://www.varnish.org/) is a web application accelerator also known as a caching HTTP
> reverse proxy. It is a downstream distribution of [Vinyl Cache](/vinyl-cache) (formerly known as
> "Varnish Cache").

A new minor version is released every 6 months. Regular releases are supported for 1 year, while
LTS releases are supported for longer.

A list of security vulnerabilities is [available here](https://www.varnish.org/security/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 9.1 | 2026-09-23 | Yes | 2028-04-30 | 9.1.0 | 2026-09-23 | <https://github.com/varnish/varnish/releases/tag/varnish-9.1.0> |
| 9.0 | 2026-03-16 |  | 2027-04-30 | 9.0.4 | 2026-09-16 | <https://github.com/varnish/varnish/releases/tag/varnish-9.0.4> |
| 8.0 | 2025-09-15 |  | 2026-09-15 | 8.0.2 | 2026-05-18 | <https://github.com/varnish/varnish/releases/tag/varnish-8.0.2> |
| 6.0 | 2018-03-15 | Yes | 2027-04-30 | 6.0.18 | 2026-05-18 | <https://github.com/varnish/varnish/releases/tag/varnish-6.0.18> |

Changelog link template: `https://github.com/varnish/varnish/releases/tag/varnish-__LATEST__`

## Product details

- **addedAt**: 2026-11-26
- **category**: server-app
- **tags**: web-server
- **permalink**: /varnish
- **versionCommand**: varnishd -V
- **releasePolicyLink**: <https://www.varnish.org/releases/>

### Alternate urls

- /varnish-cache

### Identifiers

- **repology**: varnish
- **purl**: `pkg:brew/varnish`
- **purl**: `pkg:docker/library/varnish`
- **cpe**: `cpe:2.3:a:varnish_cache_project:varnish_cache`
- **cpe**: `cpe:/a:varnish_cache_project:varnish_cache`

### Auto

- **methods**:
  - release_table: <https://www.varnish.org/releases/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: ^(?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\\.(?P\<patch\>\\d+)( \\(LTS\\))?\$
        - **template**: `{{major}}.{{minor}}`
      - **eol**: EOL Date
  - version_table: <https://www.varnish.org/releases/>; name_column: Release; **regex**: ^(?P\<major\>\\d+)\\.(?P\<minor\>\\d+)\\.(?P\<patch\>\\d+)( \\(LTS\\))?\$; **template**: `{{major}}.{{minor}}.{{patch}}`; date_column: Date
