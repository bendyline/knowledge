---
id: "eol-rust"
title: "Rust end-of-life and support dates"
aliases:
  - "Rust"
  - "rust"
  - "rustlang"
  - "rust-lang"
eol:
  product: "rust"
  category: "lang"
---

# Rust end-of-life and support dates

> [Rust](https://www.rust-lang.org/) is an open source multi-paradigm, general-purpose programming language
> that emphasizes performance, type safety, and concurrency.
> It enforces memory safety, meaning that all references point to valid memory,
> without requiring the use of automated memory management techniques such as garbage collection

A new stable release is produced every six weeks. Only the latest stable release receives patches.
Each new stable release spends the preceding six-week period as the Beta release.

## [Rust Editions](https://doc.rust-lang.org/edition-guide/editions/index.html)

Rust uses editions to make backwards-incompatible changes.
Editions are a mechanism for opt-in changes that may otherwise pose a backwards compatibility risk.
Since editions are opt-in, existing crates won't use the changes unless they explicitly migrate to the new edition.
Each crate chooses its edition within its Cargo.toml file.
Editions are skin-deep, and as a result - you can always use an older edition alongside a supported version of the compiler.
Editions are expected to be [released every three years](https://rust-lang.github.io/rfcs/3501-edition-2024.html).

The following Rust editions exist:

- [Rust 2015](https://doc.rust-lang.org/edition-guide/rust-2015/index.html),
  the default edition from Rust 1.0.
- [Rust 2018](https://doc.rust-lang.org/edition-guide/rust-2018/index.html),
  which added [path and module system](https://doc.rust-lang.org/edition-guide/rust-2018/path-changes.html) changes
  and was released alongside [1.31 in December 2018](https://blog.rust-lang.org/2018/12/06/Rust-1.31-and-rust-2018.html).
- [Rust 2021](https://doc.rust-lang.org/edition-guide/rust-2021/index.html),
  [released alongside 1.56](https://blog.rust-lang.org/2021/10/21/Rust-1.56.0.html) in October 2021.
- [Rust 2024](https://blog.rust-lang.org/2025/02/20/Rust-1.85.0.html),
  released alongside 1.85 in February 2025.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 1.101 | 2026-12-24 | No | 1.101.0 | 2026-12-24 | <https://github.com/rust-lang/rust/releases/tag/1.101.0> |
| 1.100 | 2026-11-12 | 2026-12-24 | 1.100.1 | 2026-11-27 | <https://github.com/rust-lang/rust/releases/tag/1.100.1> |
| 1.99 | 2026-10-01 | 2026-11-12 | 1.99.1 | 2026-10-15 | <https://github.com/rust-lang/rust/releases/tag/1.99.1> |
| 1.98 | 2026-08-20 | 2026-10-01 | 1.98.1 | 2026-09-03 | <https://github.com/rust-lang/rust/releases/tag/1.98.1> |
| 1.97 | 2026-07-09 | 2026-08-20 | 1.97.1 | 2026-07-16 | <https://github.com/rust-lang/rust/releases/tag/1.97.1> |
| 1.96 | 2026-05-28 | 2026-07-09 | 1.96.1 | 2026-06-30 | <https://doc.rust-lang.org/stable/releases.html#version-1961-2026-06-30> |
| 1.95 | 2026-04-16 | 2026-05-28 | 1.95.0 | 2026-04-16 | <https://doc.rust-lang.org/stable/releases.html#version-1950-2026-04-16> |
| 1.94 | 2026-03-06 | 2026-04-16 | 1.94.1 | 2026-03-26 | <https://github.com/rust-lang/rust/releases/tag/1.94.1> |
| 1.93 | 2026-01-22 | 2026-03-06 | 1.93.1 | 2026-02-12 | <https://github.com/rust-lang/rust/releases/tag/1.93.1> |
| 1.92 | 2025-12-11 | 2026-01-22 | 1.92.0 | 2025-12-11 | <https://github.com/rust-lang/rust/releases/tag/1.92.0> |
| 1.91 | 2025-10-30 | 2025-12-11 | 1.91.1 | 2025-11-10 | <https://github.com/rust-lang/rust/releases/tag/1.91.1> |
| 1.90 | 2025-09-18 | 2025-10-30 | 1.90.0 | 2025-09-18 | <https://github.com/rust-lang/rust/releases/tag/1.90.0> |
| 1.89 | 2025-08-07 | 2025-09-18 | 1.89.0 | 2025-08-07 | <https://github.com/rust-lang/rust/releases/tag/1.89.0> |
| 1.88 | 2025-06-26 | 2025-08-07 | 1.88.0 | 2025-06-26 | <https://github.com/rust-lang/rust/releases/tag/1.88.0> |
| 1.87 | 2025-05-15 | 2025-06-26 | 1.87.0 | 2025-05-15 | <https://github.com/rust-lang/rust/releases/tag/1.87.0> |
| 1.86 | 2025-04-03 | 2025-05-15 | 1.86.0 | 2025-04-03 | <https://github.com/rust-lang/rust/releases/tag/1.86.0> |
| 1.85 | 2025-02-20 | 2025-04-03 | 1.85.1 | 2025-03-18 | <https://github.com/rust-lang/rust/releases/tag/1.85.1> |
| 1.84 | 2025-01-09 | 2025-02-20 | 1.84.1 | 2025-01-30 | <https://github.com/rust-lang/rust/releases/tag/1.84.1> |
| 1.83 | 2024-11-28 | 2025-01-09 | 1.83.0 | 2024-11-28 | <https://github.com/rust-lang/rust/releases/tag/1.83.0> |
| 1.82 | 2024-10-17 | 2024-11-28 | 1.82.0 | 2024-10-17 | <https://github.com/rust-lang/rust/releases/tag/1.82.0> |
| 1.81 | 2024-09-05 | 2024-10-17 | 1.81.0 | 2024-09-05 | <https://github.com/rust-lang/rust/releases/tag/1.81.0> |
| 1.80 | 2024-07-25 | 2024-09-05 | 1.80.1 | 2024-08-08 | <https://github.com/rust-lang/rust/releases/tag/1.80.1> |
| 1.79 | 2024-06-13 | 2024-07-25 | 1.79.0 | 2024-06-13 | <https://github.com/rust-lang/rust/releases/tag/1.79.0> |
| 1.78 | 2024-05-02 | 2024-06-13 | 1.78.0 | 2024-05-02 | <https://github.com/rust-lang/rust/releases/tag/1.78.0> |
| 1.77 | 2024-03-21 | 2024-05-02 | 1.77.2 | 2024-04-09 | <https://github.com/rust-lang/rust/releases/tag/1.77.2> |
| 1.76 | 2024-02-08 | 2024-03-21 | 1.76.0 | 2024-02-08 | <https://github.com/rust-lang/rust/releases/tag/1.76.0> |
| 1.75 | 2023-12-28 | 2024-02-08 | 1.75.0 | 2023-12-28 | <https://github.com/rust-lang/rust/releases/tag/1.75.0> |
| 1.74 | 2023-11-16 | 2023-12-28 | 1.74.1 | 2023-12-07 | <https://github.com/rust-lang/rust/releases/tag/1.74.1> |
| 1.73 | 2023-10-05 | 2023-11-17 | 1.73.0 | 2023-10-05 | <https://github.com/rust-lang/rust/releases/tag/1.73.0> |
| 1.72 | 2023-08-24 | 2023-10-06 | 1.72.1 | 2023-09-19 | <https://github.com/rust-lang/rust/releases/tag/1.72.1> |
| 1.71 | 2023-07-13 | 2023-08-25 | 1.71.1 | 2023-08-03 | <https://github.com/rust-lang/rust/releases/tag/1.71.1> |
| 1.70 | 2023-06-01 | 2023-07-14 | 1.70.0 | 2023-06-01 | <https://github.com/rust-lang/rust/releases/tag/1.70.0> |
| 1.69 | 2023-04-20 | 2023-06-02 | 1.69.0 | 2023-04-20 | <https://github.com/rust-lang/rust/releases/tag/1.69.0> |
| 1.68 | 2023-03-09 | 2023-04-21 | 1.68.2 | 2023-03-28 | <https://github.com/rust-lang/rust/releases/tag/1.68.2> |
| 1.67 | 2023-01-26 | 2023-03-10 | 1.67.1 | 2023-02-09 | <https://github.com/rust-lang/rust/releases/tag/1.67.1> |
| 1.66 | 2022-12-15 | 2023-01-27 | 1.66.1 | 2023-01-10 | <https://github.com/rust-lang/rust/releases/tag/1.66.1> |
| 1.65 | 2022-11-03 | 2022-12-16 | 1.65.0 | 2022-11-03 | <https://github.com/rust-lang/rust/releases/tag/1.65.0> |
| 1.64 | 2022-09-22 | 2022-11-04 | 1.64.0 | 2022-09-22 | <https://github.com/rust-lang/rust/releases/tag/1.64.0> |
| 1.63 | 2022-08-11 | 2022-09-23 | 1.63.0 | 2022-08-11 | <https://github.com/rust-lang/rust/releases/tag/1.63.0> |
| 1.62 | 2022-06-30 | 2022-09-12 | 1.62.1 | 2022-07-19 | <https://github.com/rust-lang/rust/releases/tag/1.62.1> |
| 1.61 | 2022-05-19 | 2022-07-01 | 1.61.0 | 2022-05-19 | <https://github.com/rust-lang/rust/releases/tag/1.61.0> |
| 1.60 | 2022-04-07 | 2022-05-20 | 1.60.0 | 2022-04-07 | <https://github.com/rust-lang/rust/releases/tag/1.60.0> |
| 1.59 | 2022-02-24 | 2022-04-08 | 1.59.0 | 2022-02-24 | <https://github.com/rust-lang/rust/releases/tag/1.59.0> |
| 1.58 | 2022-01-13 | 2022-02-25 | 1.58.1 | 2022-01-20 | <https://github.com/rust-lang/rust/releases/tag/1.58.1> |
| 1.57 | 2021-12-02 | 2022-01-14 | 1.57.0 | 2021-12-02 | <https://github.com/rust-lang/rust/releases/tag/1.57.0> |
| 1.56 | 2021-10-21 | 2021-12-03 | 1.56.1 | 2021-11-01 | <https://github.com/rust-lang/rust/releases/tag/1.56.1> |
| 1.55 | 2021-09-09 | 2021-10-22 | 1.55.0 | 2021-09-09 | <https://github.com/rust-lang/rust/releases/tag/1.55.0> |
| 1.54 | 2021-07-29 | 2021-09-10 | 1.54.0 | 2021-07-29 | <https://github.com/rust-lang/rust/releases/tag/1.54.0> |
| 1.53 | 2021-06-17 | 2021-07-30 | 1.53.0 | 2021-06-17 | <https://github.com/rust-lang/rust/releases/tag/1.53.0> |
| 1.52 | 2021-05-06 | 2021-06-18 | 1.52.1 | 2021-05-10 | <https://github.com/rust-lang/rust/releases/tag/1.52.1> |
| 1.51 | 2021-03-25 | 2021-05-07 | 1.51.0 | 2021-03-25 | <https://github.com/rust-lang/rust/releases/tag/1.51.0> |
| 1.50 | 2021-02-11 | 2021-03-26 | 1.50.0 | 2021-02-11 | <https://github.com/rust-lang/rust/releases/tag/1.50.0> |
| 1.49 | 2020-12-31 | 2021-02-12 | 1.49.0 | 2020-12-31 | <https://github.com/rust-lang/rust/releases/tag/1.49.0> |
| 1.48 | 2020-11-19 | 2021-01-01 | 1.48.0 | 2020-11-19 | <https://github.com/rust-lang/rust/releases/tag/1.48.0> |
| 1.47 | 2020-10-08 | 2020-11-20 | 1.47.0 | 2020-10-08 | <https://github.com/rust-lang/rust/releases/tag/1.47.0> |
| 1.46 | 2020-08-27 | 2020-10-08 | 1.46.0 | 2020-08-27 | <https://github.com/rust-lang/rust/releases/tag/1.46.0> |
| 1.45 | 2020-07-16 | 2020-08-28 | 1.45.2 | 2020-08-03 | <https://github.com/rust-lang/rust/releases/tag/1.45.2> |
| 1.44 | 2020-06-04 | 2020-07-17 | 1.44.1 | 2020-06-18 | <https://github.com/rust-lang/rust/releases/tag/1.44.1> |
| 1.43 | 2020-04-23 | 2020-06-05 | 1.43.1 | 2020-05-07 | <https://github.com/rust-lang/rust/releases/tag/1.43.1> |
| 1.42 | 2020-03-12 | 2020-04-24 | 1.42.0 | 2020-03-12 | <https://github.com/rust-lang/rust/releases/tag/1.42.0> |
| 1.41 | 2020-01-30 | 2020-03-13 | 1.41.1 | 2020-02-27 | <https://github.com/rust-lang/rust/releases/tag/1.41.1> |
| 1.40 | 2019-12-19 | 2020-01-31 | 1.40.0 | 2019-12-19 | <https://github.com/rust-lang/rust/releases/tag/1.40.0> |
| 1.39 | 2019-11-07 | 2019-12-20 | 1.39.0 | 2019-11-07 | <https://github.com/rust-lang/rust/releases/tag/1.39.0> |
| 1.38 | 2019-09-26 | 2019-11-08 | 1.38.0 | 2019-09-26 | <https://github.com/rust-lang/rust/releases/tag/1.38.0> |
| 1.37 | 2019-08-15 | 2019-09-27 | 1.37.0 | 2019-08-15 | <https://github.com/rust-lang/rust/releases/tag/1.37.0> |
| 1.36 | 2019-07-04 | 2019-08-16 | 1.36.0 | 2019-07-04 | <https://github.com/rust-lang/rust/releases/tag/1.36.0> |
| 1.35 | 2019-05-23 | 2019-07-04 | 1.35.0 | 2019-05-23 | <https://github.com/rust-lang/rust/releases/tag/1.35.0> |
| 1.34 | 2019-04-11 | 2019-05-24 | 1.34.2 | 2019-05-14 | <https://github.com/rust-lang/rust/releases/tag/1.34.2> |
| 1.33 | 2019-02-28 | 2019-04-12 | 1.33.0 | 2019-02-28 | <https://github.com/rust-lang/rust/releases/tag/1.33.0> |
| 1.32 | 2019-01-17 | 2019-03-01 | 1.32.0 | 2019-01-17 | <https://github.com/rust-lang/rust/releases/tag/1.32.0> |
| 1.31 | 2018-12-06 | 2019-01-18 | 1.31.1 | 2018-12-20 | <https://github.com/rust-lang/rust/releases/tag/1.31.1> |
| 1.30 | 2018-10-25 | 2018-12-07 | 1.30.1 | 2018-11-08 | <https://github.com/rust-lang/rust/releases/tag/1.30.1> |
| 1.29 | 2018-09-13 | 2018-10-26 | 1.29.2 | 2018-10-12 | <https://github.com/rust-lang/rust/releases/tag/1.29.2> |

Changelog link template: `https://github.com/rust-lang/rust/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2023-12-07
- **category**: lang
- **tags**: rust-foundation
- **iconSlug**: rust
- **permalink**: /rust
- **releasePolicyLink**: <https://rust-lang.github.io/rustup/concepts/channels.html>
- **eolColumn**: Supported
- **versionCommand**: rustc --version

### Alternate urls

- /rustlang
- /rust-lang

### Auto

- **methods**:
  - **git**: <https://github.com/rust-lang/rust.git>

### Identifiers

- **purl**: `pkg:github/rust-lang/rust`
- **repology**: rust
- **cpe**: `cpe:2.3:a:rust-lang:rust`
