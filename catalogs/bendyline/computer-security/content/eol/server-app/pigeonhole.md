---
id: "eol-pigeonhole"
title: "Pigeonhole end-of-life and support dates"
aliases:
  - "Pigeonhole"
  - "pigeonhole"
  - "dovecot-pigeonhole"
eol:
  product: "pigeonhole"
  category: "server-app"
---

# Pigeonhole end-of-life and support dates

> [Pigeonhole](https://pigeonhole.dovecot.org/) is the project that adds support for the Sieve
> language and the ManageSieve protocol to the [Dovecot](https://dovecot.org/) Secure IMAP Server.

Pigeonhole does not follow a documented release policy for its own.
It follows the same cycle as [Dovecot](/dovecot) does, even if that means to do a release without changes to keep version numbers synced.
Since v2.4.0 (released in 2025) the version numbering scheme is also aligned to match Dovecot's scheme.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.4 | 2025-01-24 | No | 2.4.5 | 2026-08-28 |  | <https://github.com/dovecot/pigeonhole/releases/tag/2.4.5> |
| 0.5 | 2017-12-24 | No | 0.5.21.1 | 2024-08-14 | 1095 | <https://github.com/dovecot/pigeonhole/releases/tag/0.5.21.1> |
| 0.4 | 2013-05-09 | 2025-01-24 | 0.4.24.2 | 2019-08-28 |  | <https://github.com/dovecot/pigeonhole/releases/tag/0.4.24.2> |
| 0.3 | 2012-02-16 | 2017-12-24 | 0.3.6 | 2013-09-26 |  | <https://github.com/dovecot/pigeonhole/releases/tag/0.3.6> |
| 0.2 | 2010-09-10 | 2013-05-09 | 0.2.5 | 2011-11-19 |  | <https://github.com/dovecot/pigeonhole/releases/tag/0.2.5> |
| 0.1 | 2008-10-23 | 2012-02-16 | 0.1.4 | 2009-03-21 |  | <https://github.com/dovecot/pigeonhole/releases/tag/0.1.4> |

Changelog link template: `https://github.com/dovecot/pigeonhole/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2025-08-24
- **category**: server-app
- **iconSlug**: dovecot
- **permalink**: /pigeonhole

### Alternate urls

- /dovecot-pigeonhole

### Identifiers

- **purl**: `pkg:github/dovecot/pigeonhole`
- **repology**: dovecot-pigeonhole
- **cpe**: `cpe:2.3:a:dovecot:pigeonhole`

### Auto

- **methods**:
  - **git**: <https://github.com/dovecot/pigeonhole.git>; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)\.?(?P<tiny>\d+)?$`
