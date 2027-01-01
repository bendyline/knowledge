---
id: "eol-dotnet"
title: "Microsoft .NET end-of-life and support dates"
aliases:
  - "Microsoft .NET"
  - "dotnet"
  - "dotnetcore"
eol:
  product: "dotnet"
  category: "framework"
---

# Microsoft .NET end-of-life and support dates

> [.NET](https://dotnet.microsoft.com/) is a free, cross-platform, open source developer platform
> for building many types of applications.

Microsoft publishes a new major release of .NET every November. Even-numbered releases receive
Long Term Support (LTS) for three years after the initial release. Odd-numbered releases receive
Standard Term Support (STS) for two years after the initial release. The latest patch update must be
installed to qualify for support.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 11 |  | 2026-11-10 |  | 2028-11-14 | 11.0.1 | 2026-12-08 |  |
| 10 |  | 2025-11-11 | Yes | 2028-11-14 | 10.0.16 | 2026-12-08 |  |
| 9 |  | 2024-11-12 |  | 2026-11-10 | 9.0.23 | 2026-11-10 |  |
| 8 |  | 2023-11-14 | Yes | 2026-11-10 | 8.0.34 | 2026-11-10 |  |
| 7 |  | 2022-11-08 |  | 2024-05-14 | 7.0.20 | 2024-05-29 |  |
| 6 |  | 2021-11-08 | Yes | 2024-11-12 | 6.0.36 | 2024-11-12 |  |
| 5 |  | 2020-11-10 |  | 2022-05-10 | 5.0.17 | 2022-05-10 |  |
| 3.1 | Core \_\_RELEASE_CYCLE\_\_ | 2019-12-03 | Yes | 2022-12-13 | 3.1.32 | 2022-12-13 |  |
| 3.0 | Core \_\_RELEASE_CYCLE\_\_ | 2019-09-23 |  | 2020-03-03 | 3.0.3 | 2020-02-19 |  |
| 2.2 | Core \_\_RELEASE_CYCLE\_\_ | 2018-12-04 |  | 2019-12-23 | 2.2.8 | 2019-11-19 |  |
| 2.1 | Core \_\_RELEASE_CYCLE\_\_ | 2018-05-30 | Yes | 2021-08-21 | 2.1.30 | 2021-08-19 |  |
| 2.0 | Core \_\_RELEASE_CYCLE\_\_ | 2017-08-14 |  | 2018-10-01 | 2.0.9 | 2018-07-10 | <https://github.com/dotnet/core/blob/main/release-notes/2.0/2.0.9.md> |
| 1.1 | Core \_\_RELEASE_CYCLE\_\_ | 2016-11-16 |  | 2019-06-27 | 1.1.13 | 2019-05-15 |  |
| 1.0 | Core \_\_RELEASE_CYCLE\_\_ | 2016-06-27 |  | 2019-06-27 | 1.0.16 | 2019-05-15 |  |

Changelog link template: `https://github.com/dotnet/core/blob/main/release-notes/{{"__LATEST__"|split:'.'|slice:0,2|join:'.'}}/__LATEST__/__LATEST__.md`

## Product details

- **addedAt**: 2020-11-10
- **category**: framework
- **tags**: microsoft
- **iconSlug**: dotnet
- **permalink**: /dotnet
- **versionCommand**: dotnet --version
- **releasePolicyLink**: <https://dotnet.microsoft.com/platform/support/policy/dotnet-core>
- **eolColumn**: Support Status

### Alternate urls

- /dotnetcore

### Identifiers

- **repology**: dotnet
- **repology**: dotnet-runtime
- **repology**: dotnet-sdk
- **purl**: `pkg:nuget/Microsoft.NETCore.App`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.win-x64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.win-x86`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.win-arm`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.win-arm64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.osx-x64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.osx-arm64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-x64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-arm64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-arm`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-musl-x64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-musl-arm64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-musl-arm`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-bionic-x64`
- **purl**: `pkg:nuget/Microsoft.NETCore.App.Runtime.linux-bionic-arm64`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-8.0`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-7.0`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-6.0`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-5.0`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-3.1`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-3.0`
- **purl**: `pkg:rpm/redhat/dotnet-sdk-2.1`
- **purl**: `pkg:github/dotnet/core`
- **cpe**: `cpe:2.3:a:microsoft:.net`
- **cpe**: `cpe:/a:microsoft:.net`

### Auto

- **methods**:
  - **git**: <https://github.com/dotnet/core.git>; regex_exclude: `^v?\d+\.\d+\.\d{3,}`
  - release_table: <https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: ^.NET( Core)? (?P\<value\>\\d+(\\.\\d+)?)\$
      - **releaseDate**: Original release date
      - **eol**: End of support
