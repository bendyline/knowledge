---
id: "eol-ghc"
title: "Glasgow Haskell Compiler (GHC) end-of-life and support dates"
aliases:
  - "Glasgow Haskell Compiler (GHC)"
  - "ghc"
  - "haskell"
eol:
  product: "ghc"
  category: "lang"
---

# Glasgow Haskell Compiler (GHC) end-of-life and support dates

> [Haskell](https://www.haskell.org/) is a general-purpose, statically typed, purely functional
> programming language with type inference and lazy evaluation. The [Glasgow Haskell
> Compiler](https://www.haskell.org/ghc/) (GHC) is a state-of-the-art optimizing compiler for
> Haskell. It includes an interactive REPL, several profilers, alternative codegen backends, and
> supports x86, AArch64, PowerPC, s390x, RiscV, WASM architectures.

Version support policy of GHC is defined informally, as a working convention that can be found
documented on [GHC wiki](https://gitlab.haskell.org/ghc/ghc/-/wikis/working-conventions/releases).

{: .note-title }

> Upcoming Change
>
> [Starting with GHC 9.14](https://www.haskell.org/ghc/blog/20250702-ghc-release-schedules.html)
> , there will be preannounced major versions designated as LTS. The first LTS release will be 9.14.
> LTS releases will have minimum two years of support from release, in the form of bugfix minor version bumps.
> No new features will be backported to LTS releases. There will be six months of support period
> overlap between subsequent LTS releases.

## Terminology

Because GHC is a _bootstrapping compiler_ (meaning, it is written mostly in Haskell and compiles
itself), there are versioning considerations not quite covered with SemVer.

GHC defines:

- **Major release** - `x.y.1` where `y` is even.
- **Minor release** - `x.y.z` where `y` is even and `z ≥ 2`.

The case `x.y.z` with `y` odd is reserved for development purposes. These versions are termed
_snapshots_ and are never announced for general availability.

## Release policies

- **Minor releases** generally do not introduce new interfaces, compiler feature additions or
  removals, nor major updates in libraries shipped with compiler. They only fix bugs or performance
  issues in the previous release on that branch.

- **Target [platforms](https://gitlab.haskell.org/ghc/ghc/-/wikis/platforms)** are segregated into
  tiers 1, 2, and 3; and releases are gated on being in working condition on all Tier 1 platforms.
  Every effort is made to fix bugs in Tier 2/3 platforms, but those are not treated as release
  blockers.

- **Source distributions** are provided to distribution packagers a week in advance, before the official
  binaries release is announced.

- **Two-release policy**. Every release of GHC must be bootstrappable with the most recent minor
  release of the two most-recent major releases of GHC.

## Release schedule

Major releases are made twice a year.

Minor releases are made throughout the year, with no fixed schedule.

Every release is preceded by one or more release candidates, announced on GHC mailing lists.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Further releases planned | Recommended for use | Latest version | Latest release date | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9.14 | 2025-12-19 | Yes | No | No | 9.14.2 | 2026-12-01 | <https://downloads.haskell.org/ghc/9.14.2/docs/users_guide/9.14.2-notes.html> |  |
| 9.12 | 2024-11-15 |  | Yes | No | 9.12.5 | 2026-12-13 | <https://downloads.haskell.org/ghc/9.12.5/docs/users_guide/9.12.5-notes.html> |  |
| 9.10 | 2024-05-10 |  | No | No | 9.10.3 | 2025-09-11 | <https://downloads.haskell.org/ghc/9.10.3/docs/users_guide/9.10.3-notes.html> | 730 |
| 9.8 | 2023-10-09 |  | Yes | No | 9.8.4 | 2024-12-02 | <https://downloads.haskell.org/ghc/9.8.4/docs/users_guide/9.8.4-notes.html> | 7300 |
| 9.6 | 2023-03-10 |  | Yes | No | 9.6.7 | 2025-03-24 | <https://downloads.haskell.org/ghc/9.6.7/docs/users_guide/9.6.7-notes.html> | 7300 |
| 9.4 | 2022-08-07 |  | Yes | Yes | 9.4.8 | 2023-11-10 | <https://downloads.haskell.org/ghc/9.4.8/docs/users_guide/9.4.8-notes.html> |  |
| 9.2 | 2021-10-29 |  | Yes | Yes | 9.2.8 | 2023-05-26 | <https://downloads.haskell.org/~ghc/9.2.8/docs/html/users_guide/9.2.8-notes.html> |  |
| 9.0 | 2021-02-03 |  | Yes | Yes | 9.0.2 | 2021-12-25 | <https://downloads.haskell.org/~ghc/9.0.2/docs/html/users_guide/9.0.2-notes.html> |  |
| 8.10 | 2020-03-22 |  | Yes | Yes | 8.10.7 | 2021-08-27 | <https://downloads.haskell.org/~ghc/8.10.7/docs/html/users_guide/8.10.7-notes.html> |  |
| 8.8 | 2019-08-25 |  | Yes | Yes | 8.8.4 | 2020-07-15 | <https://downloads.haskell.org/~ghc/8.8.4/docs/html/users_guide/8.8.4-notes.html> |  |
| 8.6 | 2018-09-21 |  | Yes | Yes | 8.6.5 | 2019-04-23 | <https://downloads.haskell.org/~ghc/8.6.5/docs/html/users_guide/8.6.5-notes.html> |  |
| 8.4 | 2018-03-08 |  | Yes | Yes | 8.4.4 | 2018-10-14 | <https://downloads.haskell.org/~ghc/8.4.4/docs/html/users_guide/8.4.4-notes.html> |  |
| 8.2 | 2017-07-21 |  | Yes | Yes | 8.2.2 | 2017-07-22 | <https://downloads.haskell.org/~ghc/8.2.2/docs/html/users_guide/8.2.2-notes.html> |  |
| 8.0 | 2016-05-17 |  | Yes | Yes | 8.0.2 | 2017-01-11 | <https://downloads.haskell.org/~ghc/8.0.2/docs/html/users_guide/8.0.2-notes.html> |  |

Changelog link template: `https://downloads.haskell.org/ghc/__LATEST__/docs/users_guide/__LATEST__-notes.html`

## Product details

- **addedAt**: 2024-12-26
- **iconSlug**: haskell
- **category**: lang
- **permalink**: /ghc
- **versionCommand**: ghc --version
- **releasePolicyLink**: <https://gitlab.haskell.org/ghc/ghc/-/wikis/GHC-status>
- **eoasColumn**: Further releases planned
- **eolColumn**: Recommended for use

### Alternate urls

- /haskell

### Identifiers

- **repology**: ghc
- **repology**: `haskell:ghc`

### Auto

- **methods**:
  - **git**: <https://gitlab.haskell.org/ghc/ghc.git>; **regex**: `^ghc-(?P<major>\d+)[.](?P<minor>\d+)[.](?P<patch>\d+)-release$`; **template**: `{{major}}.{{minor}}.{{patch}}`
  - **ghc-wiki**: <https://gitlab.haskell.org/api/v4/projects/1/wikis/GHC-Status>
