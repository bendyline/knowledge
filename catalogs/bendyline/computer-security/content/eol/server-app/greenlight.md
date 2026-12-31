---
id: "eol-greenlight"
title: "Greenlight end-of-life and support dates"
aliases:
  - "Greenlight"
  - "greenlight"
eol:
  product: "greenlight"
  category: "server-app"
---

# Greenlight end-of-life and support dates

> [Greenlight](https://docs.bigbluebutton.org/greenlight/v3/install/) is an open-source web user interface for
> BigBlueButton.

Greenlight supported versions are documented on <https://github.com/bigbluebutton/greenlight/security>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3 | 2023-02-16 | No | 3.9.5 | 2026-12-29 | <https://github.com/bigbluebutton/greenlight/releases/tag/release-3.9.5> |
| 2 | 2018-09-14 | 2023-09-11 | 2.14.10 | 2024-05-03 | <https://github.com/bigbluebutton/greenlight/releases/tag/release-2.14.10> |

Changelog link template: `https://github.com/bigbluebutton/greenlight/releases/tag/release-__LATEST__`

## Product details

- **addedAt**: 2025-03-01
- **category**: server-app
- **iconSlug**: bigbluebutton
- **permalink**: /greenlight

### Identifiers

- **purl**: `pkg:github/bigbluebutton/greenlight`
- **cpe**: `cpe:2.3:a:bigbluebutton:greenlight`

### Auto

- **methods**:
  - **git**: <https://github.com/bigbluebutton/greenlight.git>; **regex**: `^release-(?P<major>\d+)\.(?P<minor>\d+)(\.(?P<patch>\d+)(\.(?P<tiny>\d+))?)?$`
