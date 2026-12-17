---
id: "ghsa-v6gj-8rrw-2vg5"
title: "GHSA-v6gj-8rrw-2vg5: Microsoft Security Advisory CVE-2026-133285 - .NET Denial of Service Vulnerability"
aliases:
  - "GHSA-v6gj-8rrw-2vg5"
  - "CVE-2026-133285"
order: 79738789
ghsa:
  id: "GHSA-v6gj-8rrw-2vg5"
  severity: "HIGH"
  published: "2026-12-10T01:45:22Z"
  modified: "2026-12-10T01:45:25Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-arm64"
    - "Microsoft.NETCore.App.Runtime.win-x64"
    - "Microsoft.NETCore.App.Runtime.win-x86"
    - "Microsoft.NETCore.App.Runtime.linux-arm"
    - "Microsoft.NETCore.App.Runtime.linux-arm64"
    - "Microsoft.NETCore.App.Runtime.linux-musl-arm"
    - "Microsoft.NETCore.App.Runtime.linux-musl-arm64"
    - "Microsoft.NETCore.App.Runtime.linux-musl-x64"
    - "Microsoft.NETCore.App.Runtime.linux-x64"
    - "Microsoft.NETCore.App.Runtime.osx-arm64"
    - "Microsoft.NETCore.App.Runtime.osx-x64"
  cwes:
    - "CWE-130"
---

# GHSA-v6gj-8rrw-2vg5: Microsoft Security Advisory CVE-2026-133285 - .NET Denial of Service Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-v6gj-8rrw-2vg5 |
| Aliases | CVE-2026-133285 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-130](https://cwe.mitre.org/data/definitions/130.html) |
| Published | 2026-12-10T01:45:22Z |
| Modified | 2026-12-10T01:45:25Z |
| Reviewed by GitHub | 2026-12-10T01:45:22Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-x64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-x64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.osx-arm64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.osx-x64 | introduced 10.0.0, fixed 10.0.16 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.linux-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.osx-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.osx-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components.

Crafted size metadata for a stored ZIP archive entry can bypass length checks and cause a denial of service.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/529

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-130 (Improper Handling of Length Parameter Inconsistency)

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The tables list affected version ranges and fixed package versions. Runtime and standalone deliveries are listed separately.

##### .NET 10.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-arm) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-arm64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-arm) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-arm64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-x64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-x64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.osx-arm64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.osx-x64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |

##### .NET 11.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-arm](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-arm) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-arm64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-musl-arm](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-arm) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-musl-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-arm64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-musl-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-musl-x64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.linux-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.linux-x64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.osx-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.osx-arm64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.osx-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.osx-x64) | = 11.0.0 | 11.0.1 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Check the deployed runtime and application package versions against the affected ranges above. Self-contained applications include their own runtime; updating a machine-wide runtime does not replace it.

##### <a name="how-fix"></a>How do I fix the issue?

Install the applicable runtime or update each independently referenced package to the fixed version above. Restart applications. Rebuild and redeploy self-contained applications; updating a machine-wide runtime does not replace their embedded runtime. An SDK update alone does not update an application's standalone package references.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-133285](https://www.cve.org/CVERecord?id=CVE-2026-133285)

##### Acknowledgements

- Jacob Keith https://hackerone.com/cratitoes with Keith Systems
- Din Asotić

##### Revisions

V1.0 (December 8, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-v6gj-8rrw-2vg5>
- WEB: <https://github.com/dotnet/announcements/issues/529>
- WEB: <https://github.com/dotnet/dotnet/releases/tag/v10.0.16>
- WEB: <https://github.com/dotnet/dotnet/releases/tag/v11.0.1>
- PACKAGE: <https://github.com/dotnet/runtime>
- WEB: <https://github.com/dotnet/runtime/releases/tag/v10.0.16>
- WEB: <https://github.com/dotnet/runtime/releases/tag/v11.0.1>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133285>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-133285>
