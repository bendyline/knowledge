---
id: "eol-lua"
title: "Lua end-of-life and support dates"
aliases:
  - "Lua"
  - "lua"
eol:
  product: "lua"
  category: "lang"
---

# Lua end-of-life and support dates

> [Lua](https://www.lua.org/) is a powerful, efficient, lightweight and embeddable scripting
> language.

Lua doesn't have a documented release and support policy, but End Of Life notices are announced on
<https://www.lua.org/versions.html> by a sentence similar to _There will be no further releases of
Lua x.y_.

The releases of Lua are numbered `x.y.z`, where `x.y` is the version and `z` is the release.

- Releases of the same version correspond to bug fixes. They have the same reference manual, the same
  virtual machine, and are binary compatible (ABI compatible).
- Versions are really different. The API is likely to change (with compatibility switches), and there
  is no ABI compatibility: applications that embed Lua and C libraries for Lua must be recompiled.
  The virtual machine is also likely to be different in a new version, so Lua programs that have been
  precompiled for one version will not load in a different version.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 5.5 | 2025-12-22 | No | 5.5.1 | 2026-08-03 |
| 5.4 | 2020-06-29 | 2026-08-25 | 5.4.9 | 2026-08-25 |
| 5.3 | 2015-01-12 | 2020-09-25 | 5.3.6 | 2020-09-25 |
| 5.2 | 2011-12-16 | 2015-03-07 | 5.2.4 | 2015-03-07 |
| 5.1 | 2006-02-21 | 2012-02-17 | 5.1.5 | 2012-02-17 |
| 5.0 | 2003-04-11 | 2006-06-26 | 5.0.3 | 2006-06-26 |
| 4.0 | 2000-11-06 | 2002-07-04 | 4.0.1 | 2002-07-04 |
| 3.2 | 1999-07-08 | 2000-02-22 | 3.2.2 | 2000-02-22 |
| 3.1 | 1998-07-11 | 1999-07-08 | 3.1 | 1998-07-11 |
| 3.0 | 1997-07-01 | 1998-07-11 | 3.0 | 1997-07-01 |
| 2.5 | 1996-11-19 | 1997-07-01 | 2.5.1 | 1996-11-20 |
| 2.4 | 1996-05-14 | 1996-11-19 | 2.4 | 1996-05-14 |
| 2.2 | 1995-11-28 | 1996-05-14 | 2.2 | 1995-11-28 |
| 2.1 | 1995-02-07 | 1995-11-28 | 2.1 | 1995-02-07 |
| 1.1 | 1994-07-08 | 1995-02-07 | 1.1 | 1994-07-08 |

Changelog link template: `https://www.lua.org/versions.html#{{'__RELEASE_CYCLE__'|split:' '|first}}/`

## Product details

- **addedAt**: 2024-01-14
- **category**: lang
- **iconSlug**: lua
- **permalink**: /lua
- **versionCommand**: lua -v
- **releasePolicyLink**: <https://www.lua.org/versions.html>
- **eolColumn**: Support

### Identifiers

- **repology**: lua
- **cpe**: `cpe:/a:lua:lua`
- **cpe**: `cpe:2.3:a:lua:lua`

### Auto

- **cumulative**: true
- **methods**:
  - **lua**: <https://www.lua.org/versions.html>
