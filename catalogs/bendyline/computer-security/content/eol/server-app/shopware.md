---
id: "eol-shopware"
title: "Shopware end-of-life and support dates"
aliases:
  - "Shopware"
  - "shopware"
eol:
  product: "shopware"
  category: "server-app"
---

# Shopware end-of-life and support dates

> [Shopware](https://shopware.com) is an MIT licensed e-commerce platform written in PHP and
> developed by shopware AG.

Shopware follows [semantic versioning](https://developer.shopware.com/release-notes/#types-of-releases),
but starting with Shopware 6 the versioning scheme has been changed to a four-digit version number:
`6.major.minor.patch` (the `6.` prefix indicating _Shopware 6_). There is one major release per year,
one minor release every first Monday of the month, and patch when needed.

Only the latest minor release is actively supported with bug and security fixes. Older versions
only receive security fixes via the [Shopware Security Plugin](https://store.shopware.com/en/swag575294366635f/shopware-security-plugin.html)
and not via direct patch update. Finally, the last minor version of a major cycle gets extended
support with selective bug fixes and security updates.

Shopware 5 [was discontinued at the end of July 2024](https://www.shopware.com/en/news/shopware-5-how-it-continues/).
Commercial Long-Term Support can be purchased through [the third-party vendor
safefive](https://safefive.de/en/why-safefive/).

## [PHP Compatibility](https://docs.shopware.com/en/shopware-6-en/first-steps/system-requirements)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Security Support | Latest version | Latest release date | Changelog | supportedPhpVersions | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6.7 | 2025-06-17 | No | 2031-06-01 | 6.7.17.1 | 2026-12-11 | <https://github.com/shopware/shopware/releases/tag/v6.7.17.1> | 8.2 - 8.5 |  |
| 6.6 | 2024-03-21 | 2025-06-17 | 2029-06-01 | 6.6.10.34 | 2026-12-15 | <https://github.com/shopware/shopware/releases/tag/v6.6.10.34> | 8.2 - 8.5 |  |
| 6.5 | 2023-05-03 | 2024-03-28 | 2027-06-01 | 6.5.8.19 | 2026-06-02 | <https://github.com/shopware/shopware/releases/tag/v6.5.8.19> | 8.1 - 8.3 | 500 |
| 5.7 | 2021-05-26 | Yes | 2024-07-31 | 5.7.20 | 2025-06-05 | <https://github.com/shopware5/shopware/releases/tag/v5.7.20> | N/A |  |
| 6.4 | 2021-05-04 | 2023-05-03 | 2025-05-14 | 6.4.20.2 | 2023-05-05 | <https://github.com/shopware/shopware/releases/tag/v6.4.20.2> | 7.4 - 8.3 |  |
| 6.3 | 2020-08-03 | 2021-05-04 | Yes | 6.3.5.4 | 2021-04-19 | <https://github.com/shopware/shopware/releases/tag/v6.3.5.4> | 7.2 - 7.4 |  |
| 6.2 | 2020-05-18 | 2020-08-03 | Yes | 6.2.3 | 2020-07-13 | <https://github.com/shopware/shopware/releases/tag/v6.2.3> | 7.2 - 7.4 |  |
| 6.1 | 2020-01-13 | 2020-05-19 | Yes | 6.1.6 | 2020-05-14 | <https://github.com/shopware/shopware/releases/tag/v6.1.6> | 7.2 - 7.4 |  |
| 5.6 | 2019-08-09 | 2021-06-14 | Yes | 5.6.10 | 2021-05-04 | <https://github.com/shopware5/shopware/releases/tag/v5.6.10> | N/A |  |
| 5.5 | 2018-09-17 | 2019-08-12 | Yes | 5.5.10 | 2019-06-05 | <https://github.com/shopware5/shopware/releases/tag/v5.5.10> | N/A |  |
| 5.4 | 2018-02-26 | 2018-09-18 | Yes | 5.4.6 | 2018-07-18 | <https://github.com/shopware5/shopware/releases/tag/v5.4.6> | N/A |  |
| 5.3 | 2017-07-31 | 2018-02-28 | Yes | 5.3.7 | 2018-01-17 | <https://github.com/shopware5/shopware/releases/tag/v5.3.7> | N/A |  |
| 5.2 | 2016-07-01 | 2017-07-31 | Yes | 5.2.27 | 2017-07-10 | <https://github.com/shopware5/shopware/releases/tag/v5.2.27> | N/A |  |
| 5.1 | 2015-10-19 | 2016-07-04 | Yes | 5.1.6 | 2016-05-23 | <https://github.com/shopware5/shopware/releases/tag/v5.1.6> | N/A |  |
| 5.0 | 2015-04-27 | 2015-10-21 | Yes | 5.0.4 | 2015-09-16 | <https://github.com/shopware5/shopware/releases/tag/v5.0.4> | N/A |  |

Changelog link template: `https://github.com/shopware/shopware/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-04-19
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: shopware
- **permalink**: /shopware
- **versionCommand**: php bin/console --version
- **releasePolicyLink**: <https://developer.shopware.com/release-notes/>
- **eoasColumn**: true
- **eolColumn**: Security Support

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions; **link**: <https://docs.shopware.com/en/shopware-6-en/first-steps/system-requirements>

### Identifiers

- **purl**: `pkg:github/shopware/shopware`
- **purl**: `pkg:github/shopware5/shopware`
- **cpe**: `cpe:/a:shopware:shopware`
- **cpe**: `cpe:2.3:a:shopware:shopware`

### Auto

- **methods**:
  - **git**: <https://github.com/shopware/shopware.git>
  - **git**: <https://github.com/shopware5/shopware.git>
  - json_releases: <https://raw.githubusercontent.com/shopware/shopware/refs/heads/trunk/releases.json>; **selector**: \$\[?(@.extended_eol != false)\]
    - **fields**:
      - **releaseCycle**:
        - **selector**: version
        - **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.\d+\.0$`
        - **template**: `{{major}}.{{minor}}`
      - **eol**: security_eol
