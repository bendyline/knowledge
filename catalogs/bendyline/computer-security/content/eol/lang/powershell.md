---
id: "eol-powershell"
title: "Microsoft PowerShell end-of-life and support dates"
aliases:
  - "Microsoft PowerShell"
  - "powershell"
  - "pwsh"
  - "ps"
  - "ps1"
eol:
  product: "powershell"
  category: "lang"
---

# Microsoft PowerShell end-of-life and support dates

> [PowerShell](https://aka.ms/powershell) is a cross-platform automation and configuration
> tool/framework optimized for dealing with structured data (e.g. JSON, CSV, XML, etc.),
> REST APIs, and object models. It includes a command-line shell, an associated scripting language
> and a framework for processing cmdlets.

PowerShell follows the [Modern Lifecycle Policy](https://learn.microsoft.com/powershell/scripting/install/PowerShell-Support-Lifecycle).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support Status | Latest version | Latest release date | dotnetVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7.7 | 2026-11-10 |  | 2028-11-14 | 7.7.1 | 2026-12-08 | .NET 11.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.7.1> |
| 7.6 | 2026-03-18 | Yes | 2028-11-14 | 7.6.11 | 2026-12-08 | .NET 10.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.6.11> |
| 7.5 | 2025-01-23 |  | 2026-11-10 | 7.5.13 | 2026-10-25 | .NET 9.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.5.13> |
| 7.4 | 2023-11-16 | Yes | 2026-11-10 | 7.4.22 | 2026-10-25 | .NET 8.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.4.22> |
| 7.3 | 2022-11-09 |  | 2024-05-08 | 7.3.12 | 2024-04-11 | .NET 7.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.3.12> |
| 7.2 | 2021-11-08 | Yes | 2024-11-08 | 7.2.24 | 2024-10-22 | .NET 6.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.2.24> |
| 7.1 | 2020-11-11 |  | 2022-05-08 | 7.1.7 | 2022-04-26 | .NET 5.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.1.7> |
| 7.0 | 2020-03-04 | Yes | 2022-12-03 | 7.0.13 | 2022-10-20 | .NET Core 3.1 | <https://github.com/PowerShell/PowerShell/releases/tag/v7.0.13> |
| 6.2 | 2019-03-29 |  | 2020-09-04 | 6.2.7 | 2020-07-16 | .NET Core 2.1 | <https://github.com/PowerShell/PowerShell/releases/tag/v6.2.7> |
| 6.1 | 2018-09-13 |  | 2019-09-28 | 6.1.6 | 2019-09-12 | .NET Core 2.1 | <https://github.com/PowerShell/PowerShell/releases/tag/v6.1.6> |
| 6.0 | 2018-01-20 |  | 2019-02-13 | 6.0.5 | 2018-11-13 | .NET Core 2.0 | <https://github.com/PowerShell/PowerShell/releases/tag/v6.0.5> |

Changelog link template: `https://github.com/PowerShell/PowerShell/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2019-07-29
- **category**: lang
- **tags**: microsoft
- **iconSlug**: powershell
- **permalink**: /powershell
- **versionCommand**: pwsh -v
- **releasePolicyLink**: <https://learn.microsoft.com/powershell/scripting/install/powershell-support-lifecycle>
- **eolColumn**: Support Status

### Alternate urls

- /pwsh
- /ps
- /ps1

### Identifiers

- **purl**: `pkg:github/powershell/powershell`
- **repology**: powershell
- **cpe**: `cpe:2.3:a:microsoft:powershell`

### Custom fields

- **name**: dotnetVersion; **display**: after-latest-column; **label**: .NET Version; **description**: Version of .NET that this PowerShell release is built on.

### Auto

- **methods**:
  - **git**: <https://github.com/PowerShell/PowerShell.git>
  - release_table: <https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^PowerShell (?P\<value\>\\d+\\.\\d+)(?!.\*\\(preview\\)).\*\$
      - **releaseDate**: Release Date
      - **eol**: End-of-support
      - **dotnetVersion**: .NET Version
