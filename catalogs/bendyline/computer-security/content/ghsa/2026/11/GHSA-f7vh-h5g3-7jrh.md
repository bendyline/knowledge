---
id: "ghsa-f7vh-h5g3-7jrh"
title: "GHSA-f7vh-h5g3-7jrh: Microsoft Security Advisory CVE-2026-120006 - Aspire Elevation of Privilege Vulnerability"
aliases:
  - "GHSA-f7vh-h5g3-7jrh"
  - "CVE-2026-120006"
order: 79738889
ghsa:
  id: "GHSA-f7vh-h5g3-7jrh"
  severity: "HIGH"
  published: "2026-11-10T23:24:48Z"
  modified: "2026-11-10T23:24:48Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Aspire.Hosting.AppHost"
    - "Aspire.Hosting"
  cwes:
    - "CWE-201"
---

# GHSA-f7vh-h5g3-7jrh: Microsoft Security Advisory CVE-2026-120006 - Aspire Elevation of Privilege Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-f7vh-h5g3-7jrh |
| Aliases | CVE-2026-120006 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:L/UI:R/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-201](https://cwe.mitre.org/data/definitions/201.html) |
| Published | 2026-11-10T23:24:48Z |
| Modified | 2026-11-10T23:24:48Z |
| Reviewed by GitHub | 2026-11-10T23:24:48Z |
| Published by NVD | 2026-11-10T19:20:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Hosting.AppHost | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Hosting | introduced 0, fixed 13.6.5 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Aspire. This advisory provides guidance on updating affected applications and components.

Disclosure of an Aspire Dashboard authentication cookie to a linked service can allow an attacker-controlled container to replay the authenticated session and execute code as the host developer.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/503

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.5
- **Vector:** `CVSS:3.1/AV:L/AC:H/PR:L/UI:R/S:C/C:H/I:H/A:H`
- **Weakness:** CWE-201 (Insertion of Sensitive Information Into Sent Data)

#### Affected Platforms

- **Platforms:** macOS
- **Architectures:** x64, Arm64

#### <a name="affected-packages"></a>Affected Packages

##### Standalone Aspire

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Aspire.Hosting.AppHost](https://www.nuget.org/packages/Aspire.Hosting.AppHost) | < 13.6.5 | 13.6.5 |
| [Aspire.Hosting](https://www.nuget.org/packages/Aspire.Hosting) | < 13.6.5 | 13.6.5 |

The affected scenario involves a Dashboard-authenticated AppHost workflow with an attacker-controlled container and a linked HTTPS YARP gateway. The affected hosting code is in `Aspire.Hosting`, a dependency of `Aspire.Hosting.AppHost`. `Aspire.AppHost.Sdk` supplies the AppHost package implicitly unless the project overrides the default references.

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

The reported scenario involves a developer starting an Aspire AppHost, authenticating to its Dashboard, and following a resource link that routes to an attacker-controlled container. All released versions through 13.6.4 are affected.

Aspire ships independently of .NET. Installing a .NET runtime or SDK update does not establish that the affected Aspire components have been updated.

##### <a name="how-fix"></a>How do I fix the issue?

Update the AppHost project's `Aspire.Hosting.AppHost` package reference to version 13.6.5 or later. If the project obtains this package implicitly through `Aspire.AppHost.Sdk`, update that SDK reference to version 13.6.5 or later. Explicit package references or central version pins must also resolve `Aspire.Hosting` to version 13.6.5 or later. Restore dependencies, rebuild, and restart the AppHost after updating.

Updating only the .NET runtime, .NET SDK, Aspire CLI, or standalone Dashboard does not replace the AppHost project's hosting dependencies.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue in the [Aspire repository](https://github.com/microsoft/aspire).

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-120006](https://www.cve.org/CVERecord?id=CVE-2026-120006)

##### Acknowledgements

- samthewhitehat

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/microsoft/aspire/security/advisories/GHSA-f7vh-h5g3-7jrh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120006>
- WEB: <https://github.com/dotnet/announcements/issues/503>
- WEB: <https://github.com/microsoft/aspire/issues/22092>
- WEB: <https://github.com/microsoft/aspire/commit/f017f668fd6e0938e23058dc0450a1403f409809>
- PACKAGE: <https://github.com/microsoft/aspire>
- WEB: <https://github.com/microsoft/aspire/releases/tag/v13.6.5>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-120006>
