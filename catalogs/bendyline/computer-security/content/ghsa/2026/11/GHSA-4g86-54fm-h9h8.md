---
id: "ghsa-4g86-54fm-h9h8"
title: "GHSA-4g86-54fm-h9h8: Microsoft Security Advisory CVE-2026-118740 - Aspire Security Feature Bypass Vulnerability"
aliases:
  - "GHSA-4g86-54fm-h9h8"
  - "CVE-2026-118740"
order: 79738887
ghsa:
  id: "GHSA-4g86-54fm-h9h8"
  severity: "CRITICAL"
  published: "2026-11-12T17:17:48Z"
  modified: "2026-11-12T17:17:48Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Aspire.Dashboard.Sdk.linux-x64"
    - "Aspire.Dashboard.Sdk.linux-arm64"
    - "Aspire.Dashboard.Sdk.linux-musl-x64"
    - "Aspire.Dashboard.Sdk.osx-x64"
    - "Aspire.Dashboard.Sdk.osx-arm64"
    - "Aspire.Dashboard.Sdk.win-x64"
    - "Aspire.Dashboard.Sdk.win-arm64"
  cwes:
    - "CWE-862"
---

# GHSA-4g86-54fm-h9h8: Microsoft Security Advisory CVE-2026-118740 - Aspire Security Feature Bypass Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-4g86-54fm-h9h8 |
| Aliases | CVE-2026-118740 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-11-12T17:17:48Z |
| Modified | 2026-11-12T17:17:48Z |
| Reviewed by GitHub | 2026-11-12T17:17:48Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Dashboard.Sdk.linux-x64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.linux-arm64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.linux-musl-x64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.osx-x64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.osx-arm64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.win-x64 | introduced 0, fixed 13.6.5 |  |
| NuGet | Aspire.Dashboard.Sdk.win-arm64 | introduced 0, fixed 13.6.5 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in Aspire. This advisory provides guidance on updating affected applications and components.

Aspire Dashboard's unauthenticated NotFound route can permit telemetry deletion in both standalone and AppHost-hosted deployments. In standalone deployments using browser-token authentication, it can also expose the browser token.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/526

#### CVSS Details

- **Version:** 3.1
- **Severity:** Critical
- **Score:** 9.1
- **Vector:** `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N`
- **Weakness:** CWE-862

#### Affected Platforms

- **Platforms:** Any supported OS
- **Architectures:** x64, Arm64

#### <a name="affected-packages"></a>Affected Packages

##### Standalone Aspire Dashboard

| Package | Affected version | Patched version |
| --- | --- | --- |
| Aspire Dashboard | < 13.6.5 | 13.6.5 |

Both 13.6.3 and 13.6.4 contain the unauthenticated NotFound route.

##### Aspire Dashboard SDK packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Aspire.Dashboard.Sdk.linux-x64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.linux-x64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.linux-arm64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.linux-arm64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.linux-musl-x64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.linux-musl-x64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.osx-x64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.osx-x64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.osx-arm64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.osx-arm64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.win-x64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.win-x64) | < 13.6.5 | 13.6.5 |
| [Aspire.Dashboard.Sdk.win-arm64](https://www.nuget.org/packages/Aspire.Dashboard.Sdk.win-arm64) | < 13.6.5 | 13.6.5 |

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

Aspire Dashboard releases through 13.6.4 are affected, whether deployed independently or launched by an Aspire AppHost. For an AppHost using Dashboard SDK packages, check the resolved Aspire.Dashboard.Sdk package versions against the affected ranges above. If the AppHost selects a CLI-bundled Dashboard or a custom Dashboard path, check the version of that Dashboard instead. Aspire ships independently of .NET; installing a .NET runtime or SDK update does not replace the Dashboard.

##### <a name="how-fix"></a>How do I fix the issue?

Update Aspire Dashboard to version 13.6.5 or later. Neither 13.6.3 nor 13.6.4 is a fixed upgrade target.

For container deployments, explicitly set the Dashboard image to `mcr.microsoft.com/aspire/dashboard:13.6.5` and recreate or redeploy the container. Replace older version tags and nightly image references, including those in generated Docker Compose or Kubernetes manifests, with this fixed stable image. Updating AppHost package references alone does not replace an image reference in an existing deployment manifest.

For an AppHost using Dashboard SDK packages, update any explicit Aspire.Hosting.AppHost version, including a central package version, to 13.6.5 or later. If that reference is supplied implicitly by Aspire.AppHost.Sdk, update the SDK reference to 13.6.5 or later instead. Restore and rebuild the AppHost, verify that its resolved Aspire.Dashboard.Sdk packages are 13.6.5 or later, and restart the AppHost to run the updated Dashboard.

If your AppHost selects a CLI-bundled Dashboard or a custom Dashboard path, update the Dashboard in that selected bundle or location to 13.6.5 or later and restart the AppHost. Updating AppHost package references alone does not replace that Dashboard.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue in the Aspire repository at https://github.com/microsoft/aspire. The Announcements repo (https://github.com/dotnet/Announcements) will contain this bulletin as an issue and will include a link to a discussion issue. You can ask questions in the linked discussion issue.

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-118740](https://www.cve.org/CVERecord?id=CVE-2026-118740)

##### Acknowledgements

- Weeraphat Srisutham

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/microsoft/aspire/security/advisories/GHSA-4g86-54fm-h9h8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118740>
- WEB: <https://github.com/dotnet/announcements/issues/526>
- WEB: <https://github.com/microsoft/aspire/issues/22148>
- WEB: <https://github.com/microsoft/aspire/commit/0b6bfe2f538d4eed8a9ae7e11651c09dbbe886b8>
- PACKAGE: <https://github.com/microsoft/aspire>
- WEB: <https://github.com/microsoft/aspire/releases/tag/v13.6.5>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118740>
