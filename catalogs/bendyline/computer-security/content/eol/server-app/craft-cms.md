---
id: "eol-craft-cms"
title: "Craft CMS end-of-life and support dates"
aliases:
  - "Craft CMS"
  - "craft-cms"
  - "craftcms"
  - "craft"
eol:
  product: "craft-cms"
  category: "server-app"
---

# Craft CMS end-of-life and support dates

> [Craft](https://craftcms.com/) is a flexible, user-friendly content management system.

Each major version receives two years of active support and maintenance. Critical security issues
are fixed for another one year (where possible).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 5 | 2024-03-26 | 2030-12-31 | 2031-12-31 | 5.12.10 | 2026-12-30 |
| 4 | 2022-05-04 | 2025-04-30 | 2026-04-30 | 4.18.10 | 2026-12-10 |
| 3 | 2018-04-04 | 2023-04-30 | 2024-04-30 | 3.9.15 | 2025-04-10 |
| 2 | 2014-04-01 | 2020-01-31 | 2022-01-31 | 2.9.2 | 2020-03-06 |

Changelog link template: `https://craftcms.com/docs/{{__RELEASE_CYCLE__}}.x/`

## Product details

- **addedAt**: 2023-06-10
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: craftcms
- **permalink**: /craft-cms
- **versionCommand**: composer show craftcms/cms \|grep versions
- **releasePolicyLink**: <https://craftcms.com/knowledge-base/supported-versions>
- **eoasColumn**: true

### Alternate urls

- /craftcms
- /craft

### Identifiers

- **purl**: `pkg:github/craftcms/cms`
- **cpe**: `cpe:2.3:a:craftcms:craft_cms`
- **cpe**: `cpe:/a:craftcms:craft_cms`

### Auto

- **methods**:
  - **git**: <https://github.com/craftcms/cms.git>
  - release_table: <https://craftcms.com/knowledge-base/supported-versions#1>
    - **fields**:
      - **releaseCycle**:
        - **column**: Major Version
        - **regex**: `^Craft\sCMS\s(?P<value>[0-9.]+)$`
      - **eoas**: Active Support Until
      - **eol**: Security Support Until
  - release_table: <https://craftcms.com/knowledge-base/supported-versions#2>
    - **fields**:
      - **releaseCycle**:
        - **column**: Major Version
        - **regex**: `^Craft\sCMS\s(?P<value>[0-9.]+)$`
      - **eoas**: Active Support Ended
      - **eol**: Security Support Ended
