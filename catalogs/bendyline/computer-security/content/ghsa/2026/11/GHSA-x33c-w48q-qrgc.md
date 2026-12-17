---
id: "ghsa-x33c-w48q-qrgc"
title: "GHSA-x33c-w48q-qrgc: Microsoft Security Advisory CVE-2026-114149 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-x33c-w48q-qrgc"
  - "CVE-2026-114149"
order: 79738889
ghsa:
  id: "GHSA-x33c-w48q-qrgc"
  severity: "HIGH"
  published: "2026-11-10T23:06:32Z"
  modified: "2026-11-10T23:06:32Z"
  ecosystems:
    - "NuGet"
  packages:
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
    - "Microsoft.AspNetCore.WebUtilities"
  cwes:
    - "CWE-770"
---

# GHSA-x33c-w48q-qrgc: Microsoft Security Advisory CVE-2026-114149 - ASP.NET Core Denial of Service Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-x33c-w48q-qrgc |
| Aliases | CVE-2026-114149 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-10T23:06:32Z |
| Modified | 2026-11-10T23:06:32Z |
| Reviewed by GitHub | 2026-11-10T23:06:32Z |
| Published by NVD | 2026-11-10T19:19:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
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
| NuGet | Microsoft.AspNetCore.WebUtilities | introduced 8.0.0-preview.5.23302.2, fixed 8.0.34 | \<= 8.0.33 |
| NuGet | Microsoft.AspNetCore.WebUtilities | introduced 9.0.0-preview.1.24081.5, fixed 9.0.23 | \<= 9.0.22 |
| NuGet | Microsoft.AspNetCore.WebUtilities | introduced 10.0.0-preview.1.25120.3, fixed 10.0.15 | \<= 10.0.14 |
| NuGet | Microsoft.AspNetCore.WebUtilities | introduced 11.0.0-preview.1.26104.118, fixed 11.0.0 | \<= 11.0.0-rc.3.26522.148 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components.

Multipart form processing can bypass the configured header-count limit and consume excessive resources.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/511

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-770

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The tables list affected version ranges and fixed package versions. Runtime and standalone deliveries are listed separately.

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

##### Standalone WebUtilities delivery

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.WebUtilities](https://www.nuget.org/packages/Microsoft.AspNetCore.WebUtilities) | >= 8.0.0-preview.5.23302.2, <= 8.0.33 | 8.0.34 |
| [Microsoft.AspNetCore.WebUtilities](https://www.nuget.org/packages/Microsoft.AspNetCore.WebUtilities) | >= 9.0.0-preview.1.24081.5, <= 9.0.22 | 9.0.23 |
| [Microsoft.AspNetCore.WebUtilities](https://www.nuget.org/packages/Microsoft.AspNetCore.WebUtilities) | >= 10.0.0-preview.1.25120.3, <= 10.0.14 | 10.0.15 |
| [Microsoft.AspNetCore.WebUtilities](https://www.nuget.org/packages/Microsoft.AspNetCore.WebUtilities) | >= 11.0.0-preview.1.26104.118, <= 11.0.0-rc.3.26522.148 | 11.0.0 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Check the deployed runtime and application package versions against the affected ranges above. Self-contained applications include their own runtime; updating a machine-wide runtime does not replace it.

##### <a name="how-fix"></a>How do I fix the issue?

Install the applicable runtime or update each independently referenced package to the fixed version above. After updating standalone packages, rebuild and redeploy affected applications, including framework-dependent applications; restarting alone does not replace app-local packages. Restart applications. Rebuild and redeploy self-contained applications; updating a machine-wide runtime does not replace their embedded runtime. An SDK update alone does not update an application's standalone package references.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-114149](https://www.cve.org/CVERecord?id=CVE-2026-114149)

##### Acknowledgements

- n0irx

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-x33c-w48q-qrgc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114149>
- WEB: <https://github.com/dotnet/announcements/issues/511>
- WEB: <https://github.com/dotnet/aspnetcore/commit/e2fdf87f23ce5747bce1ac9a8c34905b17799a68>
- WEB: <https://github.com/dotnet/aspnetcore/commit/eea3265c048c88f9c064fc1ff2b3be9570b6f8cc>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/70473>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v10.0.15>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v11.0.0>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v8.0.34>
- WEB: <https://github.com/dotnet/aspnetcore/releases/tag/v9.0.23>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/10.0/10.0.15/10.0.15.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/11.0/11.0.0/11.0.0.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/8.0/8.0.34/8.0.34.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/9.0/9.0.23/9.0.23.md>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114149>
