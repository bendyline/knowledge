---
id: "eol-deno"
title: "Deno end-of-life and support dates"
aliases:
  - "Deno"
  - "deno"
eol:
  product: "deno"
  category: "framework"
---

# Deno end-of-life and support dates

> [Deno](https://deno.com) is a JavaScript, TypeScript, and WebAssembly runtime with
> secure defaults and a great developer experience. It's built on V8, Rust, and Tokio.

> {: .warning }
> The Deno team [announced a transition to runtime maintenance](https://deno.com/blog/cloudflare),
> with monthly bug-fix and security releases for one year after the announcement,
> followed by the planned end of runtime development by the Deno team. The runtime remains open source.

> {: .warning }
> [LTS support discontinued](https://docs.deno.com/runtime/fundamentals/stability_and_releases/#long-term-support-(lts)) after April 30, 2026 (EOL for v2.5);
> there will be no LTS releases or maintenance beyond that date.

Deno follows [SemVer](https://semver.org/).

Deno [has release channels](https://docs.deno.com/runtime/fundamentals/stability_and_releases/#release-channels), such as `stable`, which can be used as version aliases.

As of Deno 1.0.0, the `Deno` namespace APIs are stable. The Deno maintainers we will strive to make code working under 1.0.0 continue to work in future versions.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.9 | 2026-06-25 |  | No | 2.9.10 | 2026-12-22 | <https://github.com/denoland/deno/releases/tag/v2.9.10> |
| 2.8 | 2026-05-22 |  | 2026-06-25 | 2.8.3 | 2026-06-11 | <https://github.com/denoland/deno/releases/tag/v2.8.3> |
| 2.7 | 2026-02-25 |  | 2026-05-22 | 2.7.14 | 2026-04-28 | <https://github.com/denoland/deno/releases/tag/v2.7.14> |
| 2.6 | 2025-12-10 |  | 2026-02-25 | 2.6.10 | 2026-02-17 | <https://github.com/denoland/deno/releases/tag/v2.6.10> |
| 2.5 | 2025-09-10 | 2025-11-01 | 2026-04-30 | 2.5.7 | 2026-01-27 | <https://github.com/denoland/deno/releases/tag/v2.5.7> |
| 2.4 | 2025-07-01 |  | 2025-09-10 | 2.4.5 | 2025-08-21 | <https://github.com/denoland/deno/releases/tag/v2.4.5> |
| 2.3 | 2025-04-30 |  | 2025-07-01 | 2.3.7 | 2025-06-23 | <https://github.com/denoland/deno/releases/tag/v2.3.7> |
| 2.2 | 2025-02-18 | 2025-05-01 | 2025-10-31 | 2.2.15 | 2025-09-30 | <https://github.com/denoland/deno/releases/tag/v2.2.15> |
| 2.1 | 2024-11-21 | 2025-02-01 | 2025-04-30 | 2.1.14 | 2025-09-29 | <https://github.com/denoland/deno/releases/tag/v2.1.14> |
| 2.0 | 2024-10-08 |  | 2024-11-21 | 2.0.6 | 2024-11-10 | <https://github.com/denoland/deno/releases/tag/v2.0.6> |
| 1 | 2020-04-13 |  | 2024-10-09 | 1.46.3 | 2024-09-04 | <https://github.com/denoland/deno/releases/tag/v1.46.3> |

Changelog link template: `https://github.com/denoland/deno/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-02-16
- **category**: framework
- **tags**: javascript-runtime
- **iconSlug**: deno
- **permalink**: /deno
- **versionCommand**: deno --version
- **releasePolicyLink**: <https://docs.deno.com/runtime/fundamentals/stability_and_releases/>

### Identifiers

- **repology**: deno
- **purl**: `pkg:brew/deno`
- **purl**: `pkg:cargo/deno`
- **purl**: `pkg:docker/denoland/deno`
- **purl**: `pkg:github/denoland/deno`
- **purl**: `pkg:npm/deno`
- **purl**: `pkg:oci/deno?repository_url=ghcr.io/denoland`
- **cpe**: `cpe:/a:deno:deno`
- **cpe**: `cpe:2.3:a:deno:deno`

### Auto

- **methods**:
  - **git**: <https://github.com/denoland/deno.git>
