---
id: "eol-vuetify"
title: "Vuetify end-of-life and support dates"
aliases:
  - "Vuetify"
  - "vuetify"
eol:
  product: "vuetify"
  category: "framework"
---

# Vuetify end-of-life and support dates

> [Vuetify](https://vuetifyjs.com/) is an open-source Vue Component Framework. It is a collection
> of consistently styled UI components with features such as dynamic themes, global defaults,
> application layouts, and more.

Each major release is supported with critical and security fixes for [a minimum of 18 months](https://vuetifyjs.com/introduction/long-term-support/)
from the date of release of the last minor version in a given cycle, which marks the start of LTS.

Commercial support for Vuetify 2.x is available through the [HeroDevs Never-Ending Support](https://www.herodevs.com/support/vuetify-nes) initiative.
For more information, see [Vuetify 2 docs](https://v2.vuetifyjs.com/en/about/eol/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 2026-02-23 |  | No | No |  | 4.4.1 | 2026-12-15 | <https://github.com/vuetifyjs/vuetify/releases/tag/v4.4.1> |
| 3 | 2022-11-01 |  | 2026-07-27 | 2027-07-27 |  | 3.13.8 | 2026-11-17 | <https://github.com/vuetifyjs/vuetify/releases/tag/v3.13.8> |
| 2 | 2019-07-23 |  | 2023-07-05 | 2025-01-23 | No | 2.7.2 | 2024-02-14 | <https://github.com/vuetifyjs/vuetify/releases/tag/v2.7.2> |
| 1 | 2019-02-05 | 2019-07-31 | 2019-07-31 | 2020-07-31 |  | 1.5.24 | 2020-03-03 | <https://github.com/vuetifyjs/vuetify/releases/tag/v1.5.24> |

Changelog link template: `https://github.com/vuetifyjs/vuetify/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-03-31
- **category**: framework
- **tags**: herodevs javascript-runtime
- **iconSlug**: vuetify
- **permalink**: /vuetify
- **versionCommand**: npm list vuetify
- **releasePolicyLink**: <https://vuetifyjs.com/introduction/long-term-support/>
- **eoasColumn**: true
- **eoesColumn**: Commercial Support

### Identifiers

- **purl**: `pkg:npm/vuetify`
- **cpe**: `cpe:2.3:a:vuetifyjs:vuetify`
- **cpe**: `cpe:/a:vuetifyjs:vuetify`

### Auto

- **methods**:
  - **npm**: vuetify
  - release_table: <https://vuetifyjs.com/introduction/long-term-support/>; render_javascript: true; render_javascript_wait_until: networkidle
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^Vuetify (?P\<value\>\\d+).\*\$
      - **releaseDate**:
        - **column**: Initial Release Date
        - **regex**: ^(?P\<month\>\\w+) (?P\<day\>\\d+)(st\|nd\|rd\|th)?,? (?P\<year\>\\d\{4\}).\*\$
        - **template**: \{\{month\}\} \{\{day\}\} \{\{year\}\}
      - **eoas**:
        - **column**: LTS Start Date
        - **regex**: ^(?P\<month\>\\w+) (?P\<day\>\\d+)(st\|nd\|rd\|th)?,? (?P\<year\>\\d\{4\}).\*\$
        - **template**: \{\{month\}\} \{\{day\}\} \{\{year\}\}
      - **eol**:
        - **column**: LTS End Date
        - **regex**: ^(?P\<month\>\\w+) (?P\<day\>\\d+)(st\|nd\|rd\|th)?,? (?P\<year\>\\d\{4\}).\*\$
        - **template**: \{\{month\}\} \{\{day\}\} \{\{year\}\}
