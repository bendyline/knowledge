---
id: "ghsa-qjpx-jqm5-h2c4"
title: "GHSA-qjpx-jqm5-h2c4: Microsoft Security Advisory CVE-2026-96230 - ASP.NET Core Remote Code Execution Vulnerability"
aliases:
  - "GHSA-qjpx-jqm5-h2c4"
  - "CVE-2026-96230"
order: 79738986
ghsa:
  id: "GHSA-qjpx-jqm5-h2c4"
  severity: "HIGH"
  published: "2026-10-13T20:51:12Z"
  modified: "2026-10-19T19:19:39Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.Components.WebAssembly.Server"
  cwes:
    - "CWE-79"
---

# GHSA-qjpx-jqm5-h2c4: Microsoft Security Advisory CVE-2026-96230 - ASP.NET Core Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-qjpx-jqm5-h2c4 |
| Aliases | CVE-2026-96230 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-13T20:51:12Z |
| Modified | 2026-10-19T19:19:39Z |
| Reviewed by GitHub | 2026-10-13T20:51:12Z |
| Published by NVD | 2026-10-13T19:21:48Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.AspNetCore.Components.WebAssembly.Server | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Microsoft.AspNetCore.Components.WebAssembly.Server. This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

The Blazor WebAssembly development-server debug page can reflect unencoded exception text, allowing cross-origin script injection through the unauthenticated `/_framework/debug` endpoint used by `dotnet watch`.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/478

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 8.8
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H`
- **Weakness:** CWE-79 (Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'))

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.AspNetCore.Components.WebAssembly.Server](https://www.nuget.org/packages/Microsoft.AspNetCore.Components.WebAssembly.Server) | >= 9.0.0, <= 9.0.20 | 9.0.21 |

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

[CVE-2026-96230](https://www.cve.org/CVERecord?id=CVE-2026-96230)

##### Acknowledgements

- Kevin Gosse

##### Revisions

V1.0 (10/13/2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-qjpx-jqm5-h2c4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96230>
- WEB: <https://github.com/dotnet/announcements/issues/478>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/discussions/69802>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96230>
