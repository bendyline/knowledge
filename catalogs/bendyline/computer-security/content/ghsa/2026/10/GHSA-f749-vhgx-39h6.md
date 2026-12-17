---
id: "ghsa-f749-vhgx-39h6"
title: "GHSA-f749-vhgx-39h6: Microsoft Security Advisory CVE-2026-70174 - .NET and Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-f749-vhgx-39h6"
  - "CVE-2026-70174"
order: 79738986
ghsa:
  id: "GHSA-f749-vhgx-39h6"
  severity: "HIGH"
  published: "2026-10-13T20:48:07Z"
  modified: "2026-10-19T19:18:48Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.WindowsDesktop.App.Runtime.win-arm64"
    - "Microsoft.WindowsDesktop.App.Runtime.win-x64"
    - "Microsoft.WindowsDesktop.App.Runtime.win-x86"
  cwes:
    - "CWE-358"
---

# GHSA-f749-vhgx-39h6: Microsoft Security Advisory CVE-2026-70174 - .NET and Visual Studio Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-f749-vhgx-39h6 |
| Aliases | CVE-2026-70174 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-358](https://cwe.mitre.org/data/definitions/358.html) |
| Published | 2026-10-13T20:48:07Z |
| Modified | 2026-10-19T19:18:48Z |
| Reviewed by GitHub | 2026-10-13T20:48:07Z |
| Published by NVD | 2026-10-13T19:19:31Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-arm64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x64 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x86 | introduced 8.0.0, fixed 8.0.32 | \<= 8.0.31 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-arm64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x64 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x86 | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x64 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | Microsoft.WindowsDesktop.App.Runtime.win-x86 | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Microsoft.WindowsDesktop.App.Runtime (WPF). This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

WPF XPS hyperlink navigation can bypass URI restrictions and reach an attacker-controlled `ObjectDataProvider`, enabling remote code execution after user interaction.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/456

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 8.8
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H`

- **Weakness:** CWE-358 (Improperly Implemented Security Check for Standard)
#### Affected Platforms

- **Platforms:** Windows
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.WindowsDesktop.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-arm64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x64) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x86) | >= 8.0.0, <= 8.0.31 | 8.0.32 |
| [Microsoft.WindowsDesktop.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-arm64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x64) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x86) | >= 9.0.0, <= 9.0.20 | 9.0.21 |
| [Microsoft.WindowsDesktop.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-arm64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x64) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x86) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [Microsoft.WindowsDesktop.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-arm64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x64) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [Microsoft.WindowsDesktop.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.WindowsDesktop.App.Runtime.win-x86) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |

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

[CVE-2026-70174](https://www.cve.org/CVERecord?id=CVE-2026-70174)

##### Acknowledgements

- @bbznop
- Aobo Wang (@m4x_1997)
- Rolf Zengafinnen
- Muhammad Abdul Rehman
- Kevin Schmidt
- Leandro Batista
- nono
- kayiz with Lien Phat Technology Corporation (http://lp.com.vn/)
- Ky0toFu (@ky0tofu)

##### Revisions

V1.0 (10/13/2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/wpf/security/advisories/GHSA-f749-vhgx-39h6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-70174>
- WEB: <https://github.com/dotnet/announcements/issues/456>
- WEB: <https://github.com/dotnet/wpf/issues/12018>
- PACKAGE: <https://github.com/dotnet/wpf>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70174>
