---
id: "ghsa-7rv9-x6r7-hp7m"
title: "GHSA-7rv9-x6r7-hp7m: Duplicate Advisory: Microsoft Security Advisory CVE-2026-128145 - .NET Denial of Service Vulnerability"
aliases:
  - "GHSA-7rv9-x6r7-hp7m"
order: 79738791
ghsa:
  id: "GHSA-7rv9-x6r7-hp7m"
  severity: "HIGH"
  published: "2026-12-08T18:35:36Z"
  modified: "2026-12-10T01:40:28Z"
  withdrawn: "2026-12-10T01:40:25Z"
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
    - "System.Formats.Cbor"
    - "System.Text.Json"
    - "Microsoft.Bcl.Cryptography"
  cwes:
    - "CWE-407"
---

# GHSA-7rv9-x6r7-hp7m: Duplicate Advisory: Microsoft Security Advisory CVE-2026-128145 - .NET Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T01:40:25Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-7rv9-x6r7-hp7m |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-08T18:35:36Z |
| Modified | 2026-12-10T01:40:28Z |
| Withdrawn | 2026-12-10T01:40:25Z |
| Reviewed by GitHub | 2026-12-10T01:40:25Z |
| Published by NVD | 2026-12-08T18:20:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.win-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-musl-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.linux-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.osx-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.NETCore.App.Runtime.osx-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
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
| NuGet | System.Formats.Cbor | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | System.Formats.Cbor | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | System.Text.Json | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | System.Text.Json | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.Bcl.Cryptography | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.Bcl.Cryptography | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-jhxf-6qff-p2jg. This link is maintained to preserve external references.

##### Original Description
Inefficient algorithmic complexity in .NET allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128145>
- PACKAGE: <https://github.com/dotnet/runtime>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128145>

## Additional data

- **aliases**: (none)
