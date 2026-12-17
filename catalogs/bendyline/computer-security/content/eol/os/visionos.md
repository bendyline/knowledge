---
id: "eol-visionos"
title: "Apple visionOS end-of-life and support dates"
aliases:
  - "Apple visionOS"
  - "visionos"
eol:
  product: "visionos"
  category: "os"
---

# Apple visionOS end-of-life and support dates

> Apple [visionOS](https://www.apple.com/os/visionos/) is an operating system specifically designed for Apple's spatial computing device, the Apple Vision Pro.
> It integrates elements from iOS, iPadOS, and macOS, enabling users to interact with digital content in a mixed reality environment.
> VisionOS supports new interaction paradigms such as eye-tracking, gesture control, and voice input.

Major versions of visionOS are released annually, with the previous major version losing support.

A detailed version history can be found on [Wikipedia](https://wikipedia.org/wiki/VisionOS#Version_history).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 27 | 2026-09-14 | No | 27.2.1 | 2026-11-09 | <https://developer.apple.com/documentation/visionos-release-notes/visionos-27-release-notes> |
| 26 | 2025-09-15 | 2026-09-14 | 26.6.1 | 2026-08-17 | <https://developer.apple.com/documentation/visionos-release-notes/visionos-26-release-notes> |
| 2 | 2024-09-16 | 2025-09-15 | 2.6 | 2025-07-29 | <https://developer.apple.com/documentation/visionos-release-notes/visionos-2-release-notes> |
| 1 | 2024-01-31 | 2024-09-16 | 1.3 | 2024-07-29 | <https://developer.apple.com/documentation/visionos-release-notes/visionos-release-notes> |

Changelog link template: `https://developer.apple.com/documentation/visionos-release-notes/visionos-__RELEASE_CYCLE__-release-notes`

## Product details

- **addedAt**: 2024-07-23
- **category**: os
- **tags**: apple
- **iconSlug**: apple
- **permalink**: /visionos

### Identifiers

- **cpe**: `cpe:/o:apple:visionos`
- **cpe**: `cpe:2.3:o:apple:visionos`

### Auto

- **methods**:
  - **apple**: visionos
    - **regex**:
      - `visionOS\s+(?P<version>\d+)`
      - `visionOS\s+(?P<version>\d+(?:\.\d+)+)`
