---
id: "eol-bun"
title: "Bun end-of-life and support dates"
aliases:
  - "Bun"
  - "bun"
eol:
  product: "bun"
  category: "framework"
---

# Bun end-of-life and support dates

> [Bun](https://bun.com/) is an open-source JavaScript runtime that focuses on speed
> and comes with a bundler, test runner, and a Node.js-compatible package manager.

Bun does not have a clearly defined support policy.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1 | 2023-09-07 | No | 1.5.0 | 2026-12-18 | <https://github.com/oven-sh/bun/releases/tag/bun-v1.5.0> |

Changelog link template: `https://github.com/oven-sh/bun/releases/tag/bun-v__LATEST__`

## Product details

- **addedAt**: 2024-02-17
- **category**: framework
- **tags**: javascript-runtime
- **iconSlug**: bun
- **permalink**: /bun
- **versionCommand**: bun --version
- **releasePolicyLink**: <https://github.com/oven-sh/bun/releases>

### Identifiers

- **repology**: bun
- **purl**: `pkg:docker/oven/bun`
- **purl**: `pkg:github/oven-sh/bun`
- **purl**: `pkg:brew/oven-sh/bun/bun`
- **purl**: `pkg:npm/bun`
- **purl**: `pkg:scoop/bun`

### Auto

- **methods**:
  - **git**: <https://github.com/oven-sh/bun.git>; **regex**: `^bun-v(?P<version>\d+(\.\d+)+)$`; **template**: `{{version}}`
