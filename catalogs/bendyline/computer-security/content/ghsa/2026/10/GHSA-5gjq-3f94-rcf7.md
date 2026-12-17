---
id: "ghsa-5gjq-3f94-rcf7"
title: "GHSA-5gjq-3f94-rcf7: Microsoft Security Advisory CVE-2026-105016 - Microsoft QUIC Remote Code Execution Vulnerability"
aliases:
  - "GHSA-5gjq-3f94-rcf7"
  - "CVE-2026-105016"
order: 79738986
ghsa:
  id: "GHSA-5gjq-3f94-rcf7"
  severity: "CRITICAL"
  published: "2026-10-13T19:56:35Z"
  modified: "2026-10-13T19:56:35Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.Native.Quic.MsQuic.Schannel"
  cwes:
    - "CWE-122"
---

# GHSA-5gjq-3f94-rcf7: Microsoft Security Advisory CVE-2026-105016 - Microsoft QUIC Remote Code Execution Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-5gjq-3f94-rcf7 |
| Aliases | CVE-2026-105016 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Published | 2026-10-13T19:56:35Z |
| Modified | 2026-10-13T19:56:35Z |
| Reviewed by GitHub | 2026-10-13T19:56:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.Native.Quic.MsQuic.Schannel | introduced 2.5.11-ci.156755675, fixed 2.5.11-ci.159417053; versions 2.5.11-ci.156755675 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Microsoft QUIC as used by .NET 8.0, .NET 9.0, .NET 10.0, and .NET 11 RC2 on Windows. This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

A crafted IPv6 QUIC packet can reach the Microsoft QUIC HTTP/3 path without authentication or user interaction and trigger remote code execution.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/446

#### CVSS Details

- **Version:** 3.1
- **Severity:** Critical
- **Score:** 9.8
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`

- **Weakness:** CWE-122 (Heap-based Buffer Overflow)
#### Affected Platforms

- **Platforms:** Windows
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.Native.Quic.MsQuic.Schannel](https://www.nuget.org/packages/Microsoft.Native.Quic.MsQuic.Schannel) | >= 2.5.11-ci.156755675, <= 2.5.11-ci.156755675 | 2.5.11-ci.159417053 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

If your application uses a package version listed in [affected packages](#affected-packages), it is exposed to the vulnerability.

##### <a name="how-fix"></a>How do I fix the issue?

1. Install the latest servicing update for your supported .NET release. If you have installed one or more .NET SDKs through Visual Studio, Visual Studio will prompt you to update Visual Studio, which will also update your .NET SDKs.
2. If your application directly references `Microsoft.Native.Quic.MsQuic.Schannel`, update the package reference to version 2.5.11-ci.159417053 or later. You can list the .NET versions installed on your system by running the `dotnet --info` command.

Once you have installed the updated runtime or SDK, restart your applications for the update to take effect.

Additionally, if you have deployed [self-contained applications](https://docs.microsoft.com/dotnet/core/deploying/#self-contained-deployments-scd) targeting any of the impacted versions, these applications are also vulnerable and must be recompiled and redeployed.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program, including terms and conditions, are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repositories are located at https://github.com/dotnet/runtime. The Announcements repository (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-105016](https://www.cve.org/CVERecord?id=CVE-2026-105016)

##### Acknowledgements

pwn2addr

##### Revisions

V1.0 (10/13/2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-5gjq-3f94-rcf7>
- WEB: <https://github.com/dotnet/announcements/issues/446>
- WEB: <https://github.com/dotnet/runtime/issues/135695>
- PACKAGE: <https://github.com/dotnet/runtime>
