---
id: "ghsa-494h-xx7x-5frh"
title: "GHSA-494h-xx7x-5frh: Microsoft Security Advisory CVE-2026-70183 - ASP.NET Core Security Feature Bypass Vulnerability"
aliases:
  - "GHSA-494h-xx7x-5frh"
  - "CVE-2026-70183"
order: 79738986
ghsa:
  id: "GHSA-494h-xx7x-5frh"
  severity: "HIGH"
  published: "2026-10-13T19:59:23Z"
  modified: "2026-10-19T16:15:17Z"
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
    - "Microsoft.AspNetCore.App.Runtime.win-arm"
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
    - "Microsoft.AspNetCore.App.Runtime.win-x64"
    - "Microsoft.AspNetCore.App.Runtime.win-x86"
  cwes:
    - "CWE-362"
---

# GHSA-494h-xx7x-5frh: Microsoft Security Advisory CVE-2026-70183 - ASP.NET Core Security Feature Bypass Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-494h-xx7x-5frh |
| Aliases | CVE-2026-70183 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-362](https://cwe.mitre.org/data/definitions/362.html) |
| Published | 2026-10-13T19:59:23Z |
| Modified | 2026-10-19T16:15:17Z |
| Reviewed by GitHub | 2026-10-13T19:59:23Z |
| Published by NVD | 2026-10-13T19:19:32Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Microsoft.AspNetCore.Components.Authorization. This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

A stale asynchronous authorization result in Blazor `AuthorizeRouteView` can be applied after navigation or an authorization-state change, bypassing the current `[Authorize]` decision.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/460

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5
- **Vector:** `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H`
- **Weakness:** CWE-362 (Concurrent Execution using Shared Resource with Improper Synchronization ('Race Condition'))

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.win-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.win-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.win-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-arm64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-arm64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-musl-x64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.linux-x64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-arm64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.osx-x64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.win-arm](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-arm64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.AspNetCore.App.Runtime.win-x86) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

If using a package listed in [affected packages](#affected-packages), you're exposed to the vulnerability.

##### <a name="how-fix"></a>How do I fix the issue?

1. To fix the issue please install the latest version of .NET. If you have installed one or more .NET SDKs through Visual Studio, Visual Studio will prompt you to update Visual Studio, which will also update your .NET SDKs.
2. If your application references the vulnerable package, update the package reference to the patched version. You can list the versions you have installed by running the `dotnet --info` command.

Once you have installed the updated runtime or SDK, restart your apps for the update to take effect.

Additionally, if you've deployed [self-contained applications](https://docs.microsoft.com/dotnet/core/deploying/#self-contained-deployments-scd) targeting any of the impacted versions, these applications are also vulnerable and must be recompiled and redeployed.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-70183](https://www.cve.org/CVERecord?id=CVE-2026-70183)

##### Acknowledgements

- l8BL with ENKI WhiteHat (https://enki.co.kr/)

##### Revisions

V1.0 (10/13/2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-494h-xx7x-5frh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-70183>
- WEB: <https://github.com/dotnet/announcements/issues/460>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/69796>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70183>
