---
id: "eol-dotnetfx"
title: "Microsoft .NET Framework end-of-life and support dates"
aliases:
  - "Microsoft .NET Framework"
  - "dotnetfx"
eol:
  product: "dotnetfx"
  category: "framework"
---

# Microsoft .NET Framework end-of-life and support dates

> [.NET Framework](https://dotnet.microsoft.com/) is a software framework developed by Microsoft
> that runs primarily on Microsoft Windows. It includes a large class library called Framework Class
> Library (FCL) and provides language interoperability across several programming languages.

On operating systems prior to Windows 10 version 1809 and Windows Server 2019, .NET 3.5 SP1
[assumes the same lifecycle policy](https://learn.microsoft.com/lifecycle/faq/dotnet-framework) as
the underlying OS on which it is installed.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Support Status | Changelog |
| --- | --- | --- | --- | --- |
| 4.8.1 |  | 2022-08-09 | No |  |
| 4.8 |  | 2019-04-18 | No |  |
| 4.7.2 |  | 2018-04-30 | No |  |
| 4.7.1 |  | 2017-10-17 | No |  |
| 4.7 |  | 2017-04-05 | No |  |
| 4.6.2 |  | 2016-08-02 | 2027-01-12 |  |
| 4.6.1 |  | 2015-11-30 | 2022-04-26 |  |
| 4.6 |  | 2015-07-20 | 2022-04-26 |  |
| 4.5.2 |  | 2014-05-05 | 2022-04-26 |  |
| 4.5.1 |  | 2013-10-17 | 2016-01-12 |  |
| 4.5 |  | 2012-08-15 | 2016-01-12 |  |
| 4.0 |  | 2010-04-12 | 2016-01-12 | <https://learn.microsoft.com/previous-versions/dotnet/netframework-4.0/ms171868(v=vs.100)> |
| 3.5-sp1 | 3.5 SP1 | 2007-11-19 | 2029-01-09 | <https://support.microsoft.com/en-us/servicing/dotnetframework/2018/09/list-of-changes-and-fixed-issues-in-the-net-framework-3-5-service-pack-1> |

Changelog link template: `https://github.com/microsoft/dotnet/blob/main/releases/net{{"__RELEASE_CYCLE__"| replace:'.',''}}/README.md`

## Product details

- **addedAt**: 2020-11-10
- **category**: framework
- **tags**: microsoft
- **iconSlug**: dotnet
- **permalink**: /dotnetfx
- **versionCommand**: reg query "HKLM\\SOFTWARE\\Microsoft\\Net Framework Setup\\NDP" /s
- **releasePolicyLink**: <https://dotnet.microsoft.com/download/dotnet-framework>
- **latestColumn**: false
- **eolColumn**: Support Status
- **staleReleaseThresholdDays**: 3650

### Alternative urls

- /.netfx
- /dotnetframework

### Auto

- **methods**:
  - release_table: <https://dotnet.microsoft.com/en-us/download/dotnet-framework>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **type**: identifier
        - **regex**: ^\\.NET Framework (?P\<value\>\\d+(\\.\\d+)+( SP1)?)\$
      - **eol**: End of support
