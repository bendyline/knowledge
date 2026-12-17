---
id: "ghsa-r8h3-p8p6-ggp7"
title: "GHSA-r8h3-p8p6-ggp7: Microsoft Security Advisory CVE-2026-114158 - Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-r8h3-p8p6-ggp7"
  - "CVE-2026-114158"
order: 79738888
ghsa:
  id: "GHSA-r8h3-p8p6-ggp7"
  severity: "HIGH"
  published: "2026-11-11T00:34:13Z"
  modified: "2026-11-11T00:34:13Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-x86"
    - "Microsoft.NETCore.App.Runtime.win-x64"
    - "Microsoft.NETCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-122"
---

# GHSA-r8h3-p8p6-ggp7: Microsoft Security Advisory CVE-2026-114158 - Visual Studio Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-r8h3-p8p6-ggp7 |
| Aliases | CVE-2026-114158 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H/E:U/RL:O/RC:C` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Published | 2026-11-11T00:34:13Z |
| Modified | 2026-11-11T00:34:13Z |
| Reviewed by GitHub | 2026-11-11T00:34:13Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 8.0.0, fixed 8.0.34 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 8.0.0, fixed 8.0.34 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 8.0.0, fixed 8.0.34 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 9.0.0, fixed 9.0.23 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 9.0.0, fixed 9.0.23 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 9.0.0, fixed 9.0.23 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.15 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.15 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.15 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 11.0.0-preview.1, fixed 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 11.0.0-preview.1, fixed 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 11.0.0-preview.1, fixed 11.0.0 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components.

A Portable PDB `EmbeddedSource` record with parent RID 0 can trigger an out-of-bounds write.

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 8.8 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-122

#### Affected Platforms

- **Platforms:** Windows
- **Architectures:** x86, x64, Arm64

#### <a name="affected-packages"></a>Affected Packages

Microsoft.DiaSymReader.Native components bundled with the affected .NET versions listed below are affected when initializing the native reader with a crafted Portable PDB containing an `EmbeddedSource` record with parent RID 0. The Windows runtime's native stack-trace reader can reach this initialization through its native-reader fallback.

##### .NET on Windows

| Product | Affected version | Patched version |
| --- | --- | --- |
| .NET 8.0 installed on Windows | >= 8.0.0, < 8.0.34 | 8.0.34 |
| .NET 9.0 installed on Windows | >= 9.0.0, < 9.0.23 | 9.0.23 |
| .NET 10.0 installed on Windows | >= 10.0.0, < 10.0.15 | 10.0.15 |
| .NET 11.0 installed on Windows | >= 11.0.0-preview.1, < 11.0.0 | 11.0.0 |

##### Windows runtime packages for self-contained applications

The following packages deliver the affected .NET native reader. Exposure requires the PDB-reading operation described above; the presence of the reader does not make every application or symbol-reading path vulnerable.

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 8.0.0, < 8.0.34 | 8.0.34 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 8.0.0, < 8.0.34 | 8.0.34 |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 8.0.0, < 8.0.34 | 8.0.34 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 9.0.0, < 9.0.23 | 9.0.23 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 9.0.0, < 9.0.23 | 9.0.23 |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 9.0.0, < 9.0.23 | 9.0.23 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 10.0.0, < 10.0.15 | 10.0.15 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 10.0.0, < 10.0.15 | 10.0.15 |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 10.0.0, < 10.0.15 | 10.0.15 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 11.0.0-preview.1, < 11.0.0 | 11.0.0 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 11.0.0-preview.1, < 11.0.0 | 11.0.0 |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 11.0.0-preview.1, < 11.0.0 | 11.0.0 |

##### Windows SDK updates

The following SDK updates include the corrected .NET runtime. Update each installed Windows SDK feature band:

| Product | Affected version | Patched version |
| --- | --- | --- |
| .NET SDK 8.0.1xx on Windows | >= 8.0.100-0, < 8.0.134 | 8.0.134 |
| .NET SDK 8.0.4xx on Windows | >= 8.0.400-0, < 8.0.428 | 8.0.428 |
| .NET SDK 9.0.1xx on Windows | >= 9.0.100-0, < 9.0.124 | 9.0.124 |
| .NET SDK 9.0.3xx on Windows | >= 9.0.300-0, < 9.0.321 | 9.0.321 |
| .NET SDK 10.0.1xx on Windows | >= 10.0.100-0, < 10.0.115 | 10.0.115 |
| .NET SDK 10.0.4xx on Windows | >= 10.0.400-0, < 10.0.404 | 10.0.404 |
| .NET SDK 11.0.1xx on Windows | >= 11.0.100-preview.1, < 11.0.100 | 11.0.100 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Applications using Microsoft.DiaSymReader.Native components bundled with the affected .NET versions listed above to initialize the native reader with a crafted Portable PDB containing an `EmbeddedSource` record with parent RID 0 are exposed on x86, x64, and Arm64. The Windows runtime's native stack-trace reader can reach this initialization when PE metadata selects its native-reader fallback. See [affected packages](#affected-packages) for the affected .NET products on Windows.

##### <a name="how-fix"></a>How do I fix the issue?

Update affected .NET installations and each installed SDK feature band to the versions listed above or later. If an SDK was installed through Visual Studio, update Visual Studio as well.

For applications that deploy their own .NET runtime, including self-contained applications, update the runtime used to build the application, rebuild, and redeploy. Updating a machine-wide runtime does not replace an application's embedded runtime. Restart processes that have loaded the affected native reader.


#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/520

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-114158](https://www.cve.org/CVERecord?id=CVE-2026-114158)

##### Acknowledgements

- [h4urek](https://x.com/h4urek) with [secsys lab](https://secsys.fudan.edu.cn/)

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-r8h3-p8p6-ggp7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114158>
- WEB: <https://github.com/dotnet/announcements/issues/520>
- WEB: <https://github.com/dotnet/runtime/issues/137295>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/10.0/10.0.15/10.0.15.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/11.0/11.0.0/11.0.0.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/8.0/8.0.34/8.0.34.md>
- WEB: <https://github.com/dotnet/core/blob/main/release-notes/9.0/9.0.23/9.0.23.md>
- WEB: <https://github.com/dotnet/core/releases/tag/v11.0.0>
- PACKAGE: <https://github.com/dotnet/runtime>
- WEB: <https://github.com/dotnet/runtime/releases/tag/v10.0.15>
- WEB: <https://github.com/dotnet/runtime/releases/tag/v8.0.34>
- WEB: <https://github.com/dotnet/runtime/releases/tag/v9.0.23>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114158>
