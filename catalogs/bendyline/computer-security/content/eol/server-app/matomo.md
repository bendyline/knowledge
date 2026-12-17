---
id: "eol-matomo"
title: "Matomo end-of-life and support dates"
aliases:
  - "Matomo"
  - "matomo"
  - "piwik"
eol:
  product: "matomo"
  category: "server-app"
---

# Matomo end-of-life and support dates

> [Matomo](https://matomo.org/), [formerly known as Piwik](https://matomo.org/blog/2018/01/piwik-is-now-matomo/),
> is an open-source analytics platform. It is developed to track and analyze various components of
> digital activities including websites, servers, CMS, and online services.

Matomo only actively supports the latest version with new features, bug fixes, and security updates.
When a new major version is released, the previous major version enters the [Long-Term Support
(LTS)](https://matomo.org/faq/on-premise/matomo-long-term-support-lts/)
phase and only receives critical bug and security fixes for at least 12 months.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Long Term Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | 2026-11-23 | No | No | 6.0.1 | 2026-12-15 | <https://github.com/matomo-org/matomo/releases/tag/6.0.1> |
| 5 | 2023-12-18 | 2026-11-23 | 2027-11-23 | 5.14.4 | 2026-12-15 | <https://github.com/matomo-org/matomo/releases/tag/5.14.4> |
| 4 | 2020-11-24 | 2023-12-18 | 2024-12-19 | 4.16.2 | 2025-11-20 | <https://github.com/matomo-org/matomo/releases/tag/4.16.2> |
| 3 | 2016-12-19 | 2020-11-24 | 2021-12-01 | 3.14.1 | 2020-09-11 | <https://github.com/matomo-org/matomo/releases/tag/3.14.1> |
| 2 | 2013-12-17 | 2016-12-19 | 2017-12-18 | 2.18.1 | 2020-07-01 | <https://github.com/matomo-org/matomo/releases/tag/2.18.1> |
| 1 | 2010-08-28 | 2013-12-17 | 2013-12-17 | 1.12 | 2013-05-30 | <https://github.com/matomo-org/matomo/releases/tag/1.12> |

Changelog link template: `https://github.com/matomo-org/matomo/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2024-03-11
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: matomo
- **permalink**: /matomo
- **versionCommand**: console core\:version
- **releasePolicyLink**: <https://matomo.org/faq/new-to-piwik/faq_18925/>
- **eoasColumn**: true
- **eolColumn**: Long Term Support

### Alternate urls

- /piwik

### Auto

- **methods**:
  - **git**: <https://github.com/matomo-org/matomo.git>

### Identifiers

- **repology**: matomo
- **purl**: `pkg:docker/library/matomo`
- **purl**: `pkg:docker/bitnami/matomo`
- **purl**: `pkg:github/matomo-org/matomo`
- **cpe**: `cpe:2.3:a:matomo:matomo`
