---
id: "ghsa-xgmw-vgg5-rr4v"
title: "GHSA-xgmw-vgg5-rr4v: Microsoft Security Advisory CVE-2026-135352 - Microsoft QUIC Remote Code Execution Vulnerability"
aliases:
  - "GHSA-xgmw-vgg5-rr4v"
order: 79738788
ghsa:
  id: "GHSA-xgmw-vgg5-rr4v"
  severity: "CRITICAL"
  published: "2026-12-11T22:35:41Z"
  modified: "2026-12-11T22:35:42Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-arm64"
    - "Microsoft.NETCore.App.Runtime.win-x64"
    - "Microsoft.NETCore.App.Runtime.win-x86"
  cwes:
    - "CWE-416"
---

# GHSA-xgmw-vgg5-rr4v: Microsoft Security Advisory CVE-2026-135352 - Microsoft QUIC Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-xgmw-vgg5-rr4v |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-11T22:35:41Z |
| Modified | 2026-12-11T22:35:42Z |
| Reviewed by GitHub | 2026-12-11T22:35:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components.

A vulnerability in MsQuic receive-path reference handling during path updates affects .NET QUIC support on Windows.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/535

#### CVSS Details

- **Version:** 3.1
- **Severity:** Critical
- **Score:** 9.8 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-416 (Use After Free)

#### Affected Platforms

- **Platforms:** Windows
- **Architectures:** x86, x64, Arm64

#### <a name="affected-packages"></a>Affected Packages

The tables list affected version ranges and patched versions when available. Runtime packages and the MsQuic package are listed separately.

##### .NET 10.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | >= 10.0.0, <= 10.0.15 | 10.0.16 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | >= 10.0.0, <= 10.0.15 | 10.0.16 |

##### .NET 11.0 - affected runtime packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.NETCore.App.Runtime.win-arm64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-arm64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.win-x64](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x64) | = 11.0.0 | 11.0.1 |
| [Microsoft.NETCore.App.Runtime.win-x86](https://www.nuget.org/packages/Microsoft.NETCore.App.Runtime.win-x86) | = 11.0.0 | 11.0.1 |

##### Bundled MsQuic package

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.Native.Quic.MsQuic.Schannel](https://www.nuget.org/packages/Microsoft.Native.Quic.MsQuic.Schannel) | >= 2.5.12-ci.161034681, <= 2.5.12-ci.161034681 | — |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Check the deployed runtime and application package versions against the affected ranges above. Self-contained applications include their own runtime; updating a machine-wide runtime does not replace it.

##### <a name="how-fix"></a>How do I fix the issue?

Install the applicable .NET runtime version listed above. Restart applications. Rebuild and redeploy self-contained applications; updating a machine-wide runtime does not replace their embedded runtime. No patched version is listed for the bundled MsQuic package.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-135352](https://www.cve.org/CVERecord?id=CVE-2026-135352)

##### Acknowledgements

- Jianliang Zhao & Zhiniang Peng with HUST, R4nger & mj with Kunlun Lab

##### Revisions

V1.0 (December 8, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-xgmw-vgg5-rr4v>
- WEB: <https://github.com/microsoft/msquic/security/advisories/GHSA-4jrm-58g5-fxfv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135352>
- WEB: <https://github.com/dotnet/announcements/issues/535>
- PACKAGE: <https://github.com/dotnet/runtime>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.5.14>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.6.5>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135352>
- WEB: <https://www.cve.org/CVERecord?id=CVE-2026-135352>

## Additional data

- **aliases**: (none)
