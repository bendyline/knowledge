---
id: "eol-strapi"
title: "Strapi end-of-life and support dates"
aliases:
  - "Strapi"
  - "strapi"
eol:
  product: "strapi"
  category: "framework"
---

# Strapi end-of-life and support dates

> [Strapi](https://strapi.io/) is an open-source headless CMS built with JavaScript/TypeScript.
> It is fully customizable and provides a content management API for web and mobile applications.

Strapi uses major version numbers as release cycles.
The [security policy](https://github.com/strapi/strapi/blob/develop/SECURITY.md) documents which versions receive active support and security fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5 | 2024-09-18 | Yes | No | No | 5.67.0 | 2026-12-16 | <https://github.com/strapi/strapi/releases/tag/v5.67.0> |
| 4 | 2021-11-30 |  | 2025-10-01 | 2026-06-09 | 4.26.2 | 2026-06-09 | <https://github.com/strapi/strapi/releases/tag/v4.26.2> |
| 3 | 2020-05-26 |  | 2022-02-16 | 2022-02-16 | 3.6.11 | 2022-11-22 | <https://github.com/strapi/strapi/releases/tag/v3.6.11> |

Changelog link template: `https://github.com/strapi/strapi/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-07-01
- **category**: framework
- **tags**: javascript-runtime
- **iconSlug**: strapi
- **permalink**: /strapi
- **versionCommand**: yarn strapi version
- **releasePolicyLink**: <https://github.com/strapi/strapi/blob/develop/SECURITY.md>
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:github/strapi/strapi`
- **purl**: `pkg:npm/%40strapi/strapi`

### Auto

- **methods**:
  - **git**: <https://github.com/strapi/strapi.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
  - **npm**: @strapi/strapi
