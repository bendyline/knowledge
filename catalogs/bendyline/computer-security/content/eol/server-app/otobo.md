---
id: "eol-otobo"
title: "OTOBO end-of-life and support dates"
aliases:
  - "OTOBO"
  - "otobo"
eol:
  product: "otobo"
  category: "server-app"
---

# OTOBO end-of-life and support dates

> [OTOBO](https://otobo.io/) is a free and open-source ticketing system forked from OTRS Community
> Edition.
> It is mainly targeted at IT and departmental services, such as customer service, HR, and facility
> management.

Every OTOBO release is supported for a minimum of three years and a minimum of 6 months after the
release of the next but one major/minor release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 11.1 | 2026-10-26 | No | 11.1.2 | 2026-12-10 |
| 11.0 | 2024-05-13 | No | 11.0.19 | 2026-12-10 |
| 10.1 | 2022-03-02 | 2027-05-01 | 10.1.20 | 2026-12-10 |
| 10.0 | 2020-07-13 | 2026-01-01 | 10.0.27 | 2025-10-23 |

Changelog link template: `https://github.com/RotherOSS/otobo/blob/rel-{{"__RELEASE_CYCLE__" | replace:'.','_'}}/CHANGES.md`

## Product details

- **addedAt**: 2026-03-12
- **category**: server-app
- **permalink**: /otobo
- **releasePolicyLink**: <https://otobo.io/en/service-management-platform/otobo-download/>

### Identifiers

- **purl**: `pkg:docker/rotheross/otobo`
- **purl**: `pkg:github/rotheross/otobo`

### Auto

- **methods**:
  - **git**: <https://github.com/RotherOSS/otobo.git>; **regex**: `^rel-(?P<major>\d+)_(?P<minor>\d+)_(?P<patch>\d+)$`
