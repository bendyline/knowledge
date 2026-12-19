---
id: "eol-bazel"
title: "Bazel end-of-life and support dates"
aliases:
  - "Bazel"
  - "bazel"
eol:
  product: "bazel"
  category: "app"
---

# Bazel end-of-life and support dates

> [Bazel](https://bazel.build/) is a fast, scalable, multi-language and extensible build system.

Bazel follows [Semantic Versioning](https://semver.org/).

- A major release contains features that are not backward compatible with the previous release. Each major Bazel version is an LTS release.
- A minor release contains backward-compatible bug fixes and features back-ported from the main branch.
- A patch release contains critical bug fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | 2026-01-20 | Yes | No | 2028-12-31 | 9.4.0 | 2026-12-18 | <https://github.com/bazelbuild/bazel/releases/tag/9.4.0> |
| 8 | 2024-12-09 | Yes | 2026-01-20 | 2027-12-31 | 8.9.0 | 2026-11-19 | <https://github.com/bazelbuild/bazel/releases/tag/8.9.0> |
| 7 | 2023-12-11 | Yes | 2024-12-09 | 2026-12-31 | 7.7.3 | 2026-11-19 | <https://github.com/bazelbuild/bazel/releases/tag/7.7.3> |
| 6 | 2022-12-19 | Yes | 2023-12-11 | 2025-12-31 | 6.6.0 | 2026-01-21 | <https://github.com/bazelbuild/bazel/releases/tag/6.6.0> |
| 5 | 2022-01-19 | Yes | 2022-12-19 | 2025-01-31 | 5.4.1 | 2023-04-19 | <https://github.com/bazelbuild/bazel/releases/tag/5.4.1> |
| 4 | 2021-01-21 | Yes | 2022-01-19 | 2024-01-31 | 4.2.4 | 2023-04-20 | <https://github.com/bazelbuild/bazel/releases/tag/4.2.4> |

Changelog link template: `https://github.com/bazelbuild/bazel/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2023-12-15
- **category**: app
- **tags**: google build-tool java-runtime
- **iconSlug**: bazel
- **permalink**: /bazel
- **versionCommand**: bazel --version
- **releasePolicyLink**: <https://bazel.build/release>
- **eoasColumn**: true

### Identifiers

- **repology**: bazel
- **purl**: `pkg:github/bazelbuild/bazel`
- **purl**: `pkg:oci/bazel?repository_url=cgr.dev/chainguard`
- **cpe**: `cpe:/a:google:bazel`
- **cpe**: `cpe:2.3:a:google:bazel`

### Auto

- **methods**:
  - **git**: <https://github.com/bazelbuild/bazel.git>
  - release_table: <https://bazel.build/release>
    - **fields**:
      - **releaseCycle**:
        - **column**: LTS release
        - **regex**: ^Bazel (?P\<value\>\\d+)\$
      - **eol**: End of support
