---
id: "ghsa-g27p-qf6j-c96c"
title: "GHSA-g27p-qf6j-c96c: Microsoft Security Advisory CVE-2026-102870 - ASP.NET Core Remote Code Execution Vulnerability"
aliases:
  - "GHSA-g27p-qf6j-c96c"
  - "CVE-2026-102870"
order: 79738986
ghsa:
  id: "GHSA-g27p-qf6j-c96c"
  severity: "HIGH"
  published: "2026-10-13T20:27:36Z"
  modified: "2026-11-03T17:07:37Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.Components.WebAssembly.Server"
  cwes:
    - "CWE-94"
---

# GHSA-g27p-qf6j-c96c: Microsoft Security Advisory CVE-2026-102870 - ASP.NET Core Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-g27p-qf6j-c96c |
| Aliases | CVE-2026-102870 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-13T20:27:36Z |
| Modified | 2026-11-03T17:07:37Z |
| Reviewed by GitHub | 2026-10-13T20:27:36Z |
| Published by NVD | 2026-10-13T19:17:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 10.0.0, fixed 10.0.14 | \<= 10.0.13 |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 11.0.0-preview.1, fixed 11.0.0-rc.3.26522.148 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in the Blazor WebAssembly debugger included in `Microsoft.AspNetCore.Components.WebAssembly.Server`. This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

The Blazor WebAssembly debug proxy evaluates debugger expressions by generating and compiling C# source. Certain values originating in the application being debugged, including `ToString()` results, descriptions, and class names, are embedded in that generated source without consistent escaping. An attacker-controlled value can escape the generated string literal and execute code on a developer's machine when the developer evaluates an expression during debugging.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/445

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 8.8
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H`
- **Weakness:** CWE-94 (Improper Control of Generation of Code ('Code Injection'))

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 10.0.0, <= 10.0.13 | 10.0.14 |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 11.0.0-preview.1, < 11.0.0-rc.3.26522.148 | 11.0.0-rc.3.26522.148 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

You are affected if you use a vulnerable version of `Microsoft.AspNetCore.Components.WebAssembly.Server` to debug a Blazor WebAssembly application and evaluate an expression involving attacker-controlled application data.

##### <a name="how-fix"></a>How do I fix the issue?

1. Install the latest supported version of .NET.
2. Update `Microsoft.AspNetCore.Components.WebAssembly.Server` to the patched version for the .NET release used by the application.

Once the updated package or runtime is installed, restart the debugger and development environment.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repositories are located at https://github.com/dotnet/runtime and https://github.com/dotnet/aspnetcore. The Announcements repository (https://github.com/dotnet/announcements) will contain this bulletin as an issue and will include a link to a discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-102870](https://www.cve.org/CVERecord?id=CVE-2026-102870)

##### Acknowledgements

alittleston3

##### Revisions

V1.0 (10/13/2026): Advisory published.
V1.1 (11/03/2026): Advisory updated with corrected .NET 10 and .NET 11 debugger packages and versions under the existing CVE.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-g27p-qf6j-c96c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102870>
- WEB: <https://github.com/dotnet/announcements/issues/445>
- WEB: <https://github.com/dotnet/announcements/issues/492>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/69791>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/70039>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-102870>
