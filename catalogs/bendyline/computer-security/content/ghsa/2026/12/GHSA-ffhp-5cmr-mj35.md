---
id: "ghsa-ffhp-5cmr-mj35"
title: "GHSA-ffhp-5cmr-mj35: Microsoft Security Advisory CVE-2026-133292 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-ffhp-5cmr-mj35"
  - "CVE-2026-133292"
order: 79738789
ghsa:
  id: "GHSA-ffhp-5cmr-mj35"
  severity: "HIGH"
  published: "2026-12-10T01:46:58Z"
  modified: "2026-12-10T01:46:59Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.Mvc.Formatters.Json"
    - "Microsoft.AspNetCore.Mvc.NewtonsoftJson"
  cwes:
    - "CWE-407"
---

# GHSA-ffhp-5cmr-mj35: Microsoft Security Advisory CVE-2026-133292 - ASP.NET Core Denial of Service Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-ffhp-5cmr-mj35 |
| Aliases | CVE-2026-133292 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-10T01:46:58Z |
| Modified | 2026-12-10T01:46:59Z |
| Reviewed by GitHub | 2026-12-10T01:46:58Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.Mvc.Formatters.Json | introduced 2.3.0, fixed 2.3.15 | \<= 2.3.14 |
| NuGet | Microsoft.AspNetCore.Mvc.NewtonsoftJson | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.Mvc.NewtonsoftJson | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components.

Newtonsoft.Json-based MVC input deserialization continues after the maximum number of model state errors is reached, allowing crafted requests to consume excessive CPU.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/552

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5 (base score)
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H/E:U/RL:O/RC:C`
- **Weakness:** CWE-407 (Inefficient Algorithmic Complexity)

#### Affected Platforms

- **Platforms:** Windows, Linux, macOS
- **Architectures:** All

#### <a name="affected-packages"></a>Affected Packages

The tables list affected package versions and fixed versions. These are independently versioned NuGet packages, not runtime patch versions.

##### ASP.NET Core 2.3 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.Mvc.Formatters.Json](https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.Formatters.Json) | >= 2.3.0, <= 2.3.14 | 2.3.15 |

##### 10.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.Mvc.NewtonsoftJson](https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.NewtonsoftJson) | >= 10.0.0, <= 10.0.15 | 10.0.16 |

##### 11.0 - standalone packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Microsoft.AspNetCore.Mvc.NewtonsoftJson](https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.NewtonsoftJson) | = 11.0.0 | 11.0.1 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

If using a package listed in [affected packages](#affected-packages), you're exposed to the vulnerability.

##### <a name="how-fix"></a>How do I fix the issue?

Update each applicable package reference to its patched version listed above, then rebuild and redeploy the application. Updating only the installed runtime does not update an application's standalone package references.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue on GitHub in the .NET GitHub organization. The main repos are located at https://github.com/dotnet/runtime. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-133292](https://www.cve.org/CVERecord?id=CVE-2026-133292)

##### Acknowledgements

- Artur Stetsko

##### Revisions

V1.0 (December 8, 2026): Advisory published.

## References

- WEB: <https://github.com/dotnet/aspnetcore/security/advisories/GHSA-ffhp-5cmr-mj35>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133292>
- WEB: <https://github.com/dotnet/announcements/issues/552>
- PACKAGE: <https://github.com/dotnet/aspnetcore>
- WEB: <https://github.com/dotnet/aspnetcore/tree/v10.0.16>
- WEB: <https://github.com/dotnet/aspnetcore/tree/v11.0.1>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133292>
- WEB: <https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.Formatters.Json/2.3.15>
- WEB: <https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.NewtonsoftJson/10.0.16>
- WEB: <https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.NewtonsoftJson/11.0.1>
