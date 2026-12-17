---
id: "ghsa-7hqp-7c5m-4vq6"
title: "GHSA-7hqp-7c5m-4vq6: Microsoft Security Advisory CVE-2026-96960 - .NET and Visual Studio Denial of Service Vulnerability"
aliases:
  - "GHSA-7hqp-7c5m-4vq6"
  - "CVE-2026-96960"
order: 79738986
ghsa:
  id: "GHSA-7hqp-7c5m-4vq6"
  severity: "HIGH"
  published: "2026-10-13T20:26:27Z"
  modified: "2026-10-19T16:19:49Z"
  ecosystems:
    - "NuGet"
  packages:
    - "System.Security.Cryptography.Xml"
  cwes:
    - "CWE-405"
---

# GHSA-7hqp-7c5m-4vq6: Microsoft Security Advisory CVE-2026-96960 - .NET and Visual Studio Denial of Service Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-7hqp-7c5m-4vq6 |
| Aliases | CVE-2026-96960 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-405](https://cwe.mitre.org/data/definitions/405.html) |
| Published | 2026-10-13T20:26:27Z |
| Modified | 2026-10-19T16:19:49Z |
| Reviewed by GitHub | 2026-10-13T20:26:27Z |
| Published by NVD | 2026-10-13T19:22:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | System.Security.Cryptography.Xml | introduced 10.0.0, fixed 10.0.13 | \<= 10.0.12 |
| NuGet | System.Security.Cryptography.Xml | introduced 11.0.0-preview.1, fixed 11.0.0-rc.2 | \<= 11.0.0-rc.1 |
| NuGet | System.Security.Cryptography.Xml | introduced 8.0.0, fixed 8.0.5 | \<= 8.0.4 |
| NuGet | System.Security.Cryptography.Xml | introduced 9.0.0, fixed 9.0.21 | \<= 9.0.20 |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in System.Security.Cryptography.Xml; System.Private.Xml. This advisory also provides guidance on what developers can do to update their applications to remove this vulnerability.

Signed XML fixes add input-depth and operation-count limits, prohibit DTD processing by default, validate entity references, bound encrypted-data candidate processing, and cap attributes and namespaces used by C14N transforms.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/490

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H`

- **Weakness:** CWE-405 (Asymmetric Resource Consumption (Amplification))
#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The vulnerability affects Microsoft .NET projects that use an affected package version listed below.

| Package name | Affected version | Patched version |
| --- | --- | --- |
| [System.Security.Cryptography.Xml](https://www.nuget.org/packages/System.Security.Cryptography.Xml) | >= 10.0.0, <= 10.0.12 | 10.0.13 |
| [System.Security.Cryptography.Xml](https://www.nuget.org/packages/System.Security.Cryptography.Xml) | >= 11.0.0-preview.1, <= 11.0.0-rc.1 | 11.0.0-rc.2 |
| [System.Security.Cryptography.Xml](https://www.nuget.org/packages/System.Security.Cryptography.Xml) | >= 8.0.0, <= 8.0.4 | 8.0.5 |
| [System.Security.Cryptography.Xml](https://www.nuget.org/packages/System.Security.Cryptography.Xml) | >= 9.0.0, <= 9.0.20 | 9.0.21 |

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

[CVE-2026-96960](https://www.cve.org/CVERecord?id=CVE-2026-96960)

##### Acknowledgements

- Coşkun Bağrıaçık
- Dr.-Ing Ashar Javed (@soaj1664ashar)

##### Revisions

V1.0 (10/13/2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-7hqp-7c5m-4vq6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96960>
- WEB: <https://github.com/dotnet/announcements/issues/490>
- PACKAGE: <https://github.com/dotnet/runtime>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96960>
