---
id: "eol-foundationdb"
title: "FoundationDB end-of-life and support dates"
aliases:
  - "FoundationDB"
  - "foundationdb"
eol:
  product: "foundationdb"
  category: "database"
---

# FoundationDB end-of-life and support dates

> [FoundationDB](https://www.foundationdb.org/) is a distributed database designed to handle large volumes of structured data across clusters of commodity servers.
> It organizes data as an ordered key-value store and employs ACID transactions for all operations.

The project documents release support in the [GitHub README](https://github.com/apple/foundationdb#latest-stable-releases).
The latest branch is actively maintained, while older production branches may receive bug fixes or become unsupported.
Experimental branches are omitted because they are not recommended for production use.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 7.4 | 2026-09-01 | No | No | 7.4.8 | 2026-09-24 | <https://apple.github.io/foundationdb/release-notes/release-notes-740.html> |
| 7.3 | 2024-05-20 | 2026-11-20 | No | 7.3.77 | 2026-04-16 | <https://apple.github.io/foundationdb/release-notes/release-notes-730.html> |
| 7.1 | 2022-09-19 | 2024-05-20 | 2026-11-20 | 7.1.61 | 2024-05-15 | <https://apple.github.io/foundationdb/release-notes/release-notes-710.html> |
| 6.3 | 2020-09-23 | 2022-09-19 | 2022-11-02 | 6.3.25 | 2022-11-02 | <https://apple.github.io/foundationdb/release-notes/release-notes-630.html> |

Changelog link template: `https://github.com/apple/foundationdb/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2026-08-30
- **category**: database
- **tags**: apple
- **iconSlug**: apple
- **permalink**: /foundationdb
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:github/apple/foundationdb`
- **repology**: foundationdb

### Auto

- **methods**:
  - github_releases: apple/foundationdb; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
