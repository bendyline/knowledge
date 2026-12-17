---
id: "ghsa-wr8v-9x5q-ggcm"
title: "GHSA-wr8v-9x5q-ggcm: Microsoft Security Advisory CVE-2026-114147 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-wr8v-9x5q-ggcm"
  - "CVE-2026-114147"
order: 79738888
ghsa:
  id: "GHSA-wr8v-9x5q-ggcm"
  severity: "HIGH"
  published: "2026-11-11T00:23:32Z"
  modified: "2026-11-11T00:23:33Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.SignalR.StackExchangeRedis"
    - "Microsoft.AspNetCore.App.Runtime.linux-arm"
    - "Microsoft.AspNetCore.App.Runtime.linux-arm64"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-arm"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-arm64"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-x64"
    - "Microsoft.AspNetCore.App.Runtime.linux-x64"
    - "Microsoft.AspNetCore.App.Runtime.osx-arm64"
    - "Microsoft.AspNetCore.App.Runtime.osx-x64"
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
    - "Microsoft.AspNetCore.App.Runtime.win-x64"
    - "Microsoft.AspNetCore.App.Runtime.win-x86"
  cwes:
    - "CWE-401"
---

# GHSA-wr8v-9x5q-ggcm: Microsoft Security Advisory CVE-2026-114147 - ASP.NET Core Denial of Service Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-wr8v-9x5q-ggcm |
| Aliases | CVE-2026-114147 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-401](https://cwe.mitre.org/data/definitions/401.html) |
| Published | 2026-11-11T00:23:32Z |
| Modified | 2026-11-11T00:23:33Z |
| Reviewed by GitHub | 2026-11-11T00:23:32Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.SignalR.StackExchangeRedis | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.SignalR.StackExchangeRedis | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.SignalR.StackExchangeRedis | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.SignalR.StackExchangeRedis | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 8.0.0-preview.1.23112.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components.

SignalR Redis scale-out can mishandle case-mismatched group removal and leave subscriptions in a state that permits persistent resource amplification and denial of service.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/509

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-401

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The tables list affected version ranges and fixed package versions. Runtime and standalone deliveries are listed separately.

##### 8.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.SignalR.StackExchangeRedis](https://www.nuget.org/packages/Microsoft.AspNetCore.SignalR.StackExchangeRedis) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |

##### 9.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.SignalR.StackExchangeRedis](https://www.nuget.org/packages/Microsoft.AspNetCore.SignalR.StackExchangeRedis) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |

##### 10.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.SignalR.StackExchangeRedis](https://www.nuget.org/packages/Microsoft.AspNetCore.SignalR.StackExchangeRedis) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |

##### 11.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.SignalR.StackExchangeRedis](https://www.nuget.org/packages/Microsoft.AspNetCore.SignalR.StackExchangeRedis) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |

##### .NET 8.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 8.0.0-preview.1.23112.2, <= 8.0.33 | 8.0.34 |

##### .NET 9.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |

##### .NET 10.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |

##### .NET 11.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Compare the deployed ASP.NET Core runtime and the application's resolved Microsoft.AspNetCore.SignalR.StackExchangeRedis package version with the affected ranges above. Self-contained applications include their own runtime.

##### <a name="how-fix"></a>How do I fix the issue?

Update both the ASP.NET Core runtime and the Microsoft.AspNetCore.SignalR.StackExchangeRedis package to the applicable patched versions above. Restart affected framework-dependent applications after installing the runtime update. Rebuild and redeploy applications after updating the package; self-contained applications must also be rebuilt with the patched runtime. Updating a machine-wide runtime or SDK alone does not update an application's standalone package references.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-114147](https://www.cve.org/CVERecord?id=CVE-2026-114147)

##### Acknowledgements

- [71C4 with ARPSEC](https://www.linkedin.com/in/navaponpremkasem/)
- [71C4](https://www.linkedin.com/in/navaponpremkasem/)

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-wr8v-9x5q-ggcm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114147>
- WEB: <https://github.com/dotnet/announcements/issues/509>
- WEB: <https://github.com/dotnet/aspnetcore/commit/cc53379f74963c4509ddfa91845132146d7054aa>
- WEB: <https://github.com/dotnet/aspnetcore/commit/d94f9c231ee7e047c5c3c4cfdabe862274938faf>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/70469>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v10.0.15>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v11.0.0>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v8.0.34>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v9.0.23>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/10.0/10.0.15/10.0.15.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/11.0/11.0.0/11.0.0.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/8.0/8.0.34/8.0.34.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/9.0/9.0.23/9.0.23.md>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114147>
