---
id: "eol-livewire"
title: "Livewire end-of-life and support dates"
aliases:
  - "Livewire"
  - "livewire"
eol:
  product: "livewire"
  category: "framework"
---

# Livewire end-of-life and support dates

> [Livewire](https://livewire.laravel.com/) is a full-stack framework for Laravel that makes building dynamic interfaces simple, without leaving the comfort of standard PHP and Blade.

{: .note }

> Livewire follows the release rhythm of the broader Laravel ecosystem. Active development and bug fixes are primarily targeted at the latest major release, with previous major releases reaching End-of-Life when a new major version is launched.

## Compatibility Matrix

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | supportedPhpVersions | supportedLaravelVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 2026-01-14 | No | 4.4.12 | 2026-12-07 | 8.1 - 8.6 | 10 - 13 | <https://github.com/livewire/livewire/releases/tag/v4.4.12> |
| 3 | 2023-08-20 | No | 3.8.14 | 2026-12-07 | 8.1 - 8.6 | 10 - 13 | <https://github.com/livewire/livewire/releases/tag/v3.8.14> |
| 2 | 2020-09-08 | 2023-08-20 | 2.12.8 | 2024-07-13 | 7.2.5 - 8.2 | 7 - 10 | <https://github.com/livewire/livewire/releases/tag/v2.12.8> |
| 1 | 2020-02-14 | 2020-09-08 | 1.3.9 | 2021-08-12 | 7.2 - 8.0 | 5.6 - 8 | <https://github.com/livewire/livewire/releases/tag/v1.3.9> |

Changelog link template: `https://github.com/livewire/livewire/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-10-26
- **category**: framework
- **tags**: php-runtime
- **iconSlug**: livewire
- **permalink**: /livewire
- **versionCommand**: composer show livewire/livewire\|grep versions
- **releasePolicyLink**: <https://livewire.laravel.com/docs/quickstart>
- **eolColumn**: Support

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions
- **name**: supportedLaravelVersions; **display**: api-only; **label**: Laravel; **description**: Supported Laravel versions

### Identifiers

- **purl**: `pkg:composer/livewire/livewire`
- **purl**: `pkg:github/livewire/livewire`
- **repology**: `php:livewire`

### Auto

- **methods**:
  - **git**: <https://github.com/livewire/livewire.git>
    - **fields**:
      - **releaseCycle**: `v(?P<major>\d+)\.`
