---
id: "eol-julia"
title: "Julia end-of-life and support dates"
aliases:
  - "Julia"
  - "julia"
  - "julialang"
  - "julia-lang"
eol:
  product: "julia"
  category: "lang"
---

# Julia end-of-life and support dates

> [Julia](https://julialang.org) is an open-source programming language designed for technical computing,
> combining the high performance of compiled languages with the flexibility and approachability of dynamic, interpreted ones.

Julia releases minor versions approximately every 4–5 months.
Each minor version is supported until the next is released, with patch updates provided as needed, approximately monthly.
Long-Term Support (LTS) versions are selected occasionally from minor releases and are supported for an extended period,
receiving critical bug fixes and security updates.

For more details, see the [Julia release process](https://julialang.org/blog/2019/08/release-process/) blog post,
or the summary from the FAQ: [Do I want to use the Stable, LTS, or nightly version of Julia?](https://docs.julialang.org/en/v1/manual/faq/#Do-I-want-to-use-the-Stable,-LTS,-or-nightly-version-of-Julia?),
as well as the information in the [Downloads page](https://julialang.org/downloads/).

Release notes are kept in the `NEWS.md` file in the git tag for each release, with older release notes being added to the `HISTORY.md` file.
The version of [`NEWS.md` in the `master` branch](https://github.com/JuliaLang/julia/blob/master/NEWS.md) of the Julia repository
lists the changes that will be included in the next minor version.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.13 | 2026-09-10 |  | No | 1.13.6 | 2026-12-28 | <https://github.com/JuliaLang/julia/blob/v1.13.6/NEWS.md> |
| 1.12 | 2025-10-08 |  | 2026-09-10 | 1.12.7 | 2026-08-15 | <https://github.com/JuliaLang/julia/blob/v1.12.7/NEWS.md> |
| 1.11 | 2024-10-07 |  | 2025-10-08 | 1.11.9 | 2026-02-05 | <https://github.com/JuliaLang/julia/blob/v1.11.9/NEWS.md> |
| 1.10 | 2023-12-25 | 2024-10-08 | No | 1.10.14 | 2026-11-20 | <https://github.com/JuliaLang/julia/blob/v1.10.14/NEWS.md> |
| 1.6 | 2021-03-24 | 2021-12-01 | 2024-10-08 | 1.6.7 | 2022-07-19 | <https://github.com/JuliaLang/julia/blob/v1.6.7/NEWS.md> |
| 1.0 | 2018-08-08 | 2019-01-22 | 2021-12-01 | 1.0.5 | 2019-09-09 | <https://github.com/JuliaLang/julia/blob/v1.0.5/NEWS.md> |

Changelog link template: `https://github.com/JuliaLang/julia/blob/v__LATEST__/NEWS.md`

## Product details

- **addedAt**: 2025-01-30
- **category**: lang
- **iconSlug**: julia
- **permalink**: /julia
- **versionCommand**: julia --version
- **releasePolicyLink**: <https://julialang.org/blog/2019/08/release-process/>

### Alternate urls

- /julialang
- /julia-lang

### Auto

- **methods**:
  - **git**: <https://github.com/JuliaLang/julia.git>

### Identifiers

- **purl**: `pkg:github/julialang/julia`
- **repology**: julia
- **cpe**: `cpe:2.3:a:julialang:julia`
