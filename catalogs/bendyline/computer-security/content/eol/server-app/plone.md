---
id: "eol-plone"
title: "Plone end-of-life and support dates"
aliases:
  - "Plone"
  - "plone"
eol:
  product: "plone"
  category: "server-app"
---

# Plone end-of-life and support dates

> [Plone](https://plone.org) is an open-source content management system used to create,
> edit, and manage digital content, like websites, intranets, and custom solutions.

Plone adheres to [semver](https://semver.org/). Minor releases undergo two support phases:

- Maintenance Support: Includes bug fixes, security updates, and minor new features.
- Security Support: Limited to security fixes only.

The first minor release of a major (`x.0`) receives two years of maintenance support.
Following minor releases receive maintenance support until a new minor release is out.

All major releases receive five years of security support.
Minor releases receive security support as long as their major release is security-supported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Maintenance Support | Security Support | Latest version | Latest release date | pythonVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.2 | 2026-05-19 | No | 2028-06-30 | 6.2.4 | 2026-12-15 | 3.10-3.14 | <https://plone.org/download/releases/6.2.4> |
| 6.1 | 2025-02-07 | 2026-06-25 | 2027-12-31 | 6.1.7 | 2026-12-15 | 3.10-3.13 | <https://plone.org/download/releases/6.1.7> |
| 6.0 | 2022-12-12 | 2025-03-27 | 2027-12-31 | 6.0.17 | 2026-12-15 | 3.9-3.13 | <https://plone.org/download/releases/6.0.17> |
| 5.2 | 2019-07-10 | 2023-10-31 | 2024-10-31 | 5.2.15 | 2024-08-01 | 2.7, 3.8 | <https://plone.org/download/releases/5.2.15> |
| 5.1 | 2018-02-05 | 2020-10-02 | 2022-12-12 | 5.1.7 | 2020-10-02 | 2.7 | <https://plone.org/download/releases/5.1.7> |
| 5.0 | 2015-09-27 | 2019-02-07 | 2022-12-12 | 5.0.10 | 2019-02-07 | 2.7 | <https://plone.org/download/releases/5.0.10> |
| 4.3 | 2013-04-06 | 2020-08-28 | 2022-12-12 | 4.3.20 | 2020-08-28 | 2.7 | <https://plone.org/download/releases/4.3.20> |

Changelog link template: `https://plone.org/download/releases/__LATEST__`

## Product details

- **addedAt**: 2025-05-10
- **category**: server-app
- **tags**: python-runtime
- **permalink**: /plone
- **releasePolicyLink**: <https://plone.org/download/release-schedule>
- **eoasColumn**: Maintenance Support
- **eolColumn**: Security Support

### Custom fields

- **name**: pythonVersions; **display**: after-release-column; **label**: Python versions; **description**: Supported Python versions range

### Identifiers

- **purl**: `pkg:github/plone/products.cmfplone`
- **repology**: plone
- **cpe**: `cpe:2.3:a:plone:plone`

### Auto

- **methods**:
  - **git**: <https://github.com/plone/Products.CMFPlone.git>
  - release_table: <https://plone.org/download/release-schedule>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**: Series
      - **pythonVersions**: Python versions
      - **releaseDate**: Initial release
      - **eoas**: End of maintenance support
      - **eol**: End of security support
