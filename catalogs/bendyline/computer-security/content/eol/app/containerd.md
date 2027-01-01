---
id: "eol-containerd"
title: "containerd end-of-life and support dates"
aliases:
  - "containerd"
eol:
  product: "containerd"
  category: "app"
---

# containerd end-of-life and support dates

> [containerd](https://containerd.io/) is an industry-standard container runtime with an emphasis on
> simplicity, robustness, and portability. It is available as a daemon for Linux and Windows.
> It manages the complete container lifecycle of its host system, from image transfer and storage to
> container execution and supervision to low-level storage to network attachments and beyond.

containerd follows [SemVer](https://containerd.io/releases/#releases). There is usually a new minor
release every year.

Minor non-LTS releases are actively supported for at least one year with bug and security fixes.
After that, support may be extended for an additional undefined period with security fixes only.

Some minor releases are designated as Long-Term Support (LTS) releases. These are supported for at
least three years with bug and security fixes, as well as patches to support its longer term
maintainability (such as dependency updates or even sometime feature backports to support new
Kubernetes releases). There is at least a 6-month overlap between the end of life of an LTS release
and the initial version of the next LTS release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active Support | Extended Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.4 | 2026-09-16 |  | 2027-05-15 | 2027-05-16 | 2.4.4 | 2026-12-22 | <https://github.com/containerd/containerd/releases/tag/v2.4.4> |
| 2.3 | 2026-04-30 | Yes | 2028-04-30 | 2028-04-30 | 2.3.9 | 2026-12-22 | <https://github.com/containerd/containerd/releases/tag/v2.3.9> |
| 2.2 | 2025-11-05 |  | 2026-11-06 | 2026-11-06 | 2.2.10 | 2026-10-13 | <https://github.com/containerd/containerd/releases/tag/v2.2.10> |
| 2.1 | 2025-05-07 |  | 2026-05-05 | 2026-07-03 | 2.1.9 | 2026-06-18 | <https://github.com/containerd/containerd/releases/tag/v2.1.9> |
| 2.0 | 2024-11-05 | Yes | 2025-11-07 | 2027-03-01 | 2.0.15 | 2026-12-22 | <https://github.com/containerd/containerd/releases/tag/v2.0.15> |
| 1.7 | 2023-03-10 | Yes | 2025-05-05 | 2026-09-30 | 1.7.36 | 2026-09-24 | <https://github.com/containerd/containerd/releases/tag/v1.7.36> |
| 1.6 | 2022-02-15 | Yes | 2023-09-10 | 2025-08-23 | 1.6.39 | 2025-07-22 | <https://github.com/containerd/containerd/releases/tag/v1.6.39> |
| 1.5 | 2021-05-03 |  | 2022-08-15 | 2023-02-28 | 1.5.18 | 2023-02-15 | <https://github.com/containerd/containerd/releases/tag/v1.5.18> |
| 1.4 | 2020-08-17 |  | 2021-11-03 | 2022-03-03 | 1.4.13 | 2022-03-02 | <https://github.com/containerd/containerd/releases/tag/v1.4.13> |
| 1.3 | 2019-09-26 |  | 2021-03-04 | 2021-03-04 | 1.3.10 | 2021-03-04 | <https://github.com/containerd/containerd/releases/tag/v1.3.10> |
| 1.2 | 2018-10-24 |  | 2020-03-26 | 2020-10-15 | 1.2.14 | 2020-10-15 | <https://github.com/containerd/containerd/releases/tag/v1.2.14> |
| 1.1 | 2018-04-23 |  | 2019-10-23 | 2019-10-23 | 1.1.8 | 2019-09-26 | <https://github.com/containerd/containerd/releases/tag/v1.1.8> |
| 1.0 | 2017-12-05 |  | 2018-12-05 | 2018-12-05 | 1.0.3 | 2018-04-02 | <https://github.com/containerd/containerd/releases/tag/v1.0.3> |

Changelog link template: `https://github.com/containerd/containerd/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2024-03-10
- **category**: app
- **tags**: linux-foundation
- **iconSlug**: containerd
- **permalink**: /containerd
- **versionCommand**: containerd --version
- **releasePolicyLink**: <https://containerd.io/releases/>
- **eoasColumn**: Active Support
- **eolColumn**: Extended Support

### Identifiers

- **purl**: `pkg:github/containerd/containerd`
- **repology**: containerd
- **cpe**: `cpe:2.3:a:linuxfoundation:containerd`
- **cpe**: `cpe:/a:linuxfoundation:containerd`

### Auto

- **methods**:
  - **git**: <https://github.com/containerd/containerd.git>
  - release_table: <https://containerd.io/releases/>
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^(?P<value>[1-9]\d*\.\d+)$`
      - **releaseDate**: Start
      - **eol**: End of Life
