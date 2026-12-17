---
id: "ghsa-m63f-xhvm-6mv5"
title: "GHSA-m63f-xhvm-6mv5: Microsoft Security Advisory CVE-2026-120778 - Aspire Elevation of Privilege Vulnerability"
aliases:
  - "GHSA-m63f-xhvm-6mv5"
  - "CVE-2026-120778"
order: 79738888
ghsa:
  id: "GHSA-m63f-xhvm-6mv5"
  severity: "HIGH"
  published: "2026-11-11T00:30:06Z"
  modified: "2026-11-11T00:30:07Z"
  ecosystems:
    - "NuGet"
    - "npm"
  packages:
    - "Aspire.Cli"
    - "Aspire.Cli.linux-x64"
    - "Aspire.Cli.linux-arm64"
    - "Aspire.Cli.linux-musl-x64"
    - "Aspire.Cli.osx-x64"
    - "Aspire.Cli.osx-arm64"
    - "@microsoft/aspire-cli"
    - "@microsoft/aspire-cli-linux-x64"
    - "@microsoft/aspire-cli-linux-arm64"
    - "@microsoft/aspire-cli-linux-musl-x64"
    - "@microsoft/aspire-cli-osx-x64"
    - "@microsoft/aspire-cli-osx-arm64"
  cwes:
    - "CWE-379"
---

# GHSA-m63f-xhvm-6mv5: Microsoft Security Advisory CVE-2026-120778 - Aspire Elevation of Privilege Vulnerability

| Field | Value |
| --- | --- |
| Advisory | GHSA-m63f-xhvm-6mv5 |
| Aliases | CVE-2026-120778 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-379](https://cwe.mitre.org/data/definitions/379.html) |
| Published | 2026-11-11T00:30:06Z |
| Modified | 2026-11-11T00:30:07Z |
| Reviewed by GitHub | 2026-11-11T00:30:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Cli | introduced 13.2.0, fixed 13.6.5 |  |
| NuGet | Aspire.Cli.linux-x64 | introduced 13.3.0, fixed 13.6.5 |  |
| NuGet | Aspire.Cli.linux-arm64 | introduced 13.3.0, fixed 13.6.5 |  |
| NuGet | Aspire.Cli.linux-musl-x64 | introduced 13.3.0, fixed 13.6.5 |  |
| NuGet | Aspire.Cli.osx-x64 | introduced 13.3.0, fixed 13.6.5 |  |
| NuGet | Aspire.Cli.osx-arm64 | introduced 13.3.0, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli | introduced 13.4.2, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli-linux-x64 | introduced 13.4.2, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli-linux-arm64 | introduced 13.4.2, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli-linux-musl-x64 | introduced 13.4.2, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli-osx-x64 | introduced 13.4.2, fixed 13.6.5 |  |
| npm | @microsoft/aspire-cli-osx-arm64 | introduced 13.4.2, fixed 13.6.5 |  |

## Details

#### Executive summary

Microsoft is releasing this security advisory to provide information about a vulnerability in the Aspire CLI. This advisory provides guidance on updating affected applications and components.

An insecure temporary directory used by Aspire CLI-generated builds can allow a local attacker to influence MSBuild response-file discovery and execute code with the privileges of the developer running the CLI.

#### Announcement

Announcement for this issue can be found at https://github.com/dotnet/announcements/issues/519

#### CVSS Details

- **Version:** 3.1
- **Severity:** High
- **Score:** 7.3
- **Vector:** `CVSS:3.1/AV:L/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:H`
- **Weakness:** CWE-379 (Creation of Temporary File in Directory with Insecure Permissions)
- **MSRC severity:** Important

#### Affected Platforms

- **Platforms:** Linux, macOS
- **Architectures:** x64, Arm64

#### <a name="affected-packages"></a>Affected Packages

##### Standalone Aspire CLI

| Package | Affected version | Patched version |
| --- | --- | --- |
| [Aspire.Cli](https://www.nuget.org/packages/Aspire.Cli) | >= 13.2.0, < 13.6.5 | 13.6.5 |
| [Aspire.Cli.linux-x64](https://www.nuget.org/packages/Aspire.Cli.linux-x64) | >= 13.3.0, < 13.6.5 | 13.6.5 |
| [Aspire.Cli.linux-arm64](https://www.nuget.org/packages/Aspire.Cli.linux-arm64) | >= 13.3.0, < 13.6.5 | 13.6.5 |
| [Aspire.Cli.linux-musl-x64](https://www.nuget.org/packages/Aspire.Cli.linux-musl-x64) | >= 13.3.0, < 13.6.5 | 13.6.5 |
| [Aspire.Cli.osx-x64](https://www.nuget.org/packages/Aspire.Cli.osx-x64) | >= 13.3.0, < 13.6.5 | 13.6.5 |
| [Aspire.Cli.osx-arm64](https://www.nuget.org/packages/Aspire.Cli.osx-arm64) | >= 13.3.0, < 13.6.5 | 13.6.5 |

##### Aspire CLI npm packages

| Package | Affected version | Patched version |
| --- | --- | --- |
| [@microsoft/aspire-cli](https://www.npmjs.com/package/@microsoft/aspire-cli) | >= 13.4.2, < 13.6.5 | 13.6.5 |
| [@microsoft/aspire-cli-linux-x64](https://www.npmjs.com/package/@microsoft/aspire-cli-linux-x64) | >= 13.4.2, < 13.6.5 | 13.6.5 |
| [@microsoft/aspire-cli-linux-arm64](https://www.npmjs.com/package/@microsoft/aspire-cli-linux-arm64) | >= 13.4.2, < 13.6.5 | 13.6.5 |
| [@microsoft/aspire-cli-linux-musl-x64](https://www.npmjs.com/package/@microsoft/aspire-cli-linux-musl-x64) | >= 13.4.2, < 13.6.5 | 13.6.5 |
| [@microsoft/aspire-cli-osx-x64](https://www.npmjs.com/package/@microsoft/aspire-cli-osx-x64) | >= 13.4.2, < 13.6.5 | 13.6.5 |
| [@microsoft/aspire-cli-osx-arm64](https://www.npmjs.com/package/@microsoft/aspire-cli-osx-arm64) | >= 13.4.2, < 13.6.5 | 13.6.5 |

The affected scenario concerns CLI-generated server and integration builds on non-Windows systems when a local attacker can influence automatic MSBuild response-file discovery through an attacker-writable directory. This includes builds started by `aspire sdk generate`, `aspire sdk dump`, and `aspire sdk export`.

#### Advisory FAQ

##### <a name="how-affected"></a>How do I know if I am affected?

The reported scenario involves a local attacker influencing a generated build through a shared temporary-directory ancestor while another user invokes the Aspire CLI. Versions 13.2.0 through 13.6.4 are affected.

Aspire ships independently of .NET. Installing a .NET runtime or SDK update does not establish that the affected Aspire CLI has been updated.

##### <a name="how-fix"></a>How do I fix the issue?

Update the Aspire CLI to version 13.6.5 or later. If installed as a .NET tool, update the Aspire.Cli package. If installed using npm, update @microsoft/aspire-cli to version 13.6.5 or later; its platform-specific dependency must also resolve to version 13.6.5 or later. Otherwise update the CLI through its installation method.

#### Other Information

##### Reporting Security Issues

If you have found a potential security issue in a supported version of .NET, please report it to the Microsoft Security Response Center (MSRC) via the [MSRC Researcher Portal](https://msrc.microsoft.com/report/vulnerability/new). Further information can be found in the MSRC [Report an Issue FAQ](https://www.microsoft.com/msrc/faqs-report-an-issue).

Security reports made through MSRC may qualify for the Microsoft .NET Bounty. Details of the Microsoft .NET Bounty Program including terms and conditions are at https://aka.ms/corebounty.

##### Support

You can ask questions about this issue in the [Aspire repository](https://github.com/microsoft/aspire).

##### Disclaimer

The information provided in this advisory is provided "as is" without warranty of any kind. Microsoft disclaims all warranties, either express or implied, including the warranties of merchantability and fitness for a particular purpose. In no event shall Microsoft Corporation or its suppliers be liable for any damages whatsoever including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Microsoft Corporation or its suppliers have been advised of the possibility of such damages. Some states do not allow the exclusion or limitation of liability for consequential or incidental damages so the foregoing limitation may not apply.

##### External Links

[CVE-2026-120778](https://www.cve.org/CVERecord?id=CVE-2026-120778)

##### Acknowledgements

- l8BL with [ENKI WhiteHat](https://enki.co.kr/)

##### Revisions

V1.0 (November 10, 2026): Advisory published.

## References

- WEB: <https://github.com/microsoft/aspire/security/advisories/GHSA-m63f-xhvm-6mv5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120778>
- WEB: <https://github.com/dotnet/announcements/issues/519>
- WEB: <https://github.com/microsoft/aspire/issues/22101>
- WEB: <https://github.com/microsoft/aspire/pull/22071>
- WEB: <https://github.com/microsoft/aspire/commit/1ecd7cc70b5a5a5b8571fe3af69faa1646b8de47>
- PACKAGE: <https://github.com/microsoft/aspire>
- WEB: <https://github.com/microsoft/aspire/releases/tag/v13.6.5>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-120778>
