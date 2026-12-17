---
id: "ghsa-jwq7-6cph-4ww8"
title: "GHSA-jwq7-6cph-4ww8: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133298 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-jwq7-6cph-4ww8"
order: 79738791
ghsa:
  id: "GHSA-jwq7-6cph-4ww8"
  severity: "HIGH"
  published: "2026-12-08T18:36:57Z"
  modified: "2026-12-10T01:48:06Z"
  withdrawn: "2026-12-10T01:48:04Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
    - "Microsoft.AspNetCore.App"
    - "Microsoft.AspNetCore.App.Runtime.win-x86"
    - "Microsoft.AspNetCore.App.Runtime.linux-arm"
    - "Microsoft.AspNetCore.App.Runtime.linux-arm64"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-arm"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-arm64"
    - "Microsoft.AspNetCore.App.Runtime.linux-musl-x64"
    - "Microsoft.AspNetCore.App.Runtime.linux-x64"
    - "Microsoft.AspNetCore.App.Runtime.osx-arm64"
    - "Microsoft.AspNetCore.App.Runtime.osx-x64"
    - "Microsoft.AspNetCore.App.Runtime.win-x64"
    - "Microsoft.AspNetCore.Mvc.Core"
  cwes:
    - "CWE-770"
---

# GHSA-jwq7-6cph-4ww8: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133298 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T01:48:04Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-jwq7-6cph-4ww8 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-08T18:36:57Z |
| Modified | 2026-12-10T01:48:06Z |
| Withdrawn | 2026-12-10T01:48:04Z |
| Reviewed by GitHub | 2026-12-10T01:48:04Z |
| Published by NVD | 2026-12-08T18:22:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-x86 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-musl-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.App.Runtime.osx-x64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |
| NuGet | Microsoft.AspNetCore.Mvc.Core | introduced 2.3.0, fixed 2.3.15 | \<= 2.3.14 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-c35g-x539-955v. This link is maintained to preserve external references.

##### Original Description
Allocation of resources without limits or throttling in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133298>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133298>

## Additional data

- **aliases**: (none)
