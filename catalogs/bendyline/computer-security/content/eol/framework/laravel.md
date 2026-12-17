---
id: "eol-laravel"
title: "Laravel end-of-life and support dates"
aliases:
  - "Laravel"
  - "laravel"
eol:
  product: "laravel"
  category: "framework"
---

# Laravel end-of-life and support dates

> [Laravel](https://laravel.com/) is a free, open-source PHP web framework, created by Taylor Otwell
> and intended for the development of web applications following the model–view–controller (MVC)
> architectural pattern and based on Symfony.

{: .warning }

> This page is tracking the [Laravel framework](https://github.com/laravel/framework), not the
> [Laravel application](https://github.com/laravel/laravel) which is just the starter application.

Laravel and its other first-party packages follow Semantic Versioning. Major framework releases are
released every year (~Q1), while minor and patch releases may be released as often as every week.
Minor and patch releases should never contain breaking changes.

For all Laravel releases, bug fixes are provided for 18 months and security fixes are provided for
2 years. For all additional libraries, including Lumen, only the latest major release receives bug
fixes. In addition, please review the database versions supported by Laravel.

## PHP Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog | supportedPhpVersions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 13 | 2026-03-17 |  | 2027-09-30 | 2028-03-17 | 13.48.0 | 2026-12-16 | <https://laravel.com/framework/docs/13.x/releases> | 8.3 - 8.6 |
| 12 | 2025-02-24 |  | 2026-08-13 | 2027-02-24 | 12.77.0 | 2026-12-10 | <https://laravel.com/framework/docs/12.x/releases> | 8.2 - 8.5 |
| 11 | 2024-03-12 |  | 2025-09-03 | 2026-03-12 | 11.57.2 | 2026-11-24 | <https://laravel.com/framework/docs/11.x/releases> | 8.2 - 8.4 |
| 10 | 2023-02-14 |  | 2024-08-06 | 2025-02-04 | 10.50.5 | 2026-11-24 | <https://laravel.com/framework/docs/10.x/releases> | 8.1 - 8.3 |
| 9 | 2022-02-08 |  | 2023-08-08 | 2024-02-06 | 9.52.24 | 2026-11-24 | <https://laravel.com/framework/docs/9.x/releases> | 8.0 - 8.2 |
| 8 | 2020-09-08 |  | 2022-07-26 | 2023-01-24 | 8.83.29 | 2024-11-20 | <https://laravel.com/framework/docs/8.x/releases> | 7.3 - 8.1 |
| 7 | 2020-03-03 |  | 2020-10-06 | 2021-03-03 | 7.30.7 | 2024-11-12 | <https://laravel.com/framework/docs/7.x/releases> | 7.2 - 8.0 |
| 6 | 2019-09-03 | Yes | 2022-01-25 | 2022-09-06 | 6.20.45 | 2024-11-12 | <https://laravel.com/framework/docs/6.x/releases> | 7.2 - 8.0 |
| 5.8 | 2019-02-26 |  | 2019-08-26 | 2020-02-26 | 5.8.38 | 2020-04-14 | <https://laravel.com/framework/docs/5.8/releases> | 7.1 - 7.3 |
| 5.5 | 2017-08-30 | Yes | 2019-08-30 | 2020-08-30 | 5.5.50 | 2020-08-18 | <https://laravel.com/framework/docs/5.5/releases> | 7.0 - 7.1 |

Changelog link template: `https://laravel.com/framework/docs/__RELEASE_CYCLE__.x/releases`

## Product details

- **addedAt**: 2019-05-27
- **category**: framework
- **tags**: php-runtime
- **iconSlug**: laravel
- **permalink**: /laravel
- **versionCommand**: composer show laravel/framework\|grep versions
- **releasePolicyLink**: <https://laravel.com/framework/docs/releases#support-policy>
- **eoasColumn**: true

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions

### Identifiers

- **purl**: `pkg:composer/laravel/framework`
- **purl**: `pkg:docker/bitnami/laravel`
- **purl**: `pkg:github/laravel/framework`
- **repology**: `php:laravel-framework`
- **cpe**: `cpe:2.3:a:laravel:laravel`

### Auto

- **methods**:
  - **git**: <https://github.com/laravel/framework.git>
  - release_table: <https://laravel.com/php/docs/releases>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - regex_exclude: `^1[2-9]$`
      - **eoas**:
        - **column**: Bug Fixes Until
        - **regex**: ^(?P\<month\>\\w+) (?P\<day\>\\d+)\\w+, (?P\<year\>\\d+)\$
        - **template**: \{\{ month \}\} \{\{ day \}\}, \{\{ year \}\}
      - **eol**:
        - **column**: Security Fixes Until
        - **regex**: ^(?P\<month\>\\w+) (?P\<day\>\\d+)\\w+, (?P\<year\>\\d+)\$
        - **template**: \{\{ month \}\} \{\{ day \}\}, \{\{ year \}\}
      - **supportedPhpVersions**: PHP (\*)
