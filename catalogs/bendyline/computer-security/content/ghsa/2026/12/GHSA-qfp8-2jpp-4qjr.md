---
id: "ghsa-qfp8-2jpp-4qjr"
title: "GHSA-qfp8-2jpp-4qjr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133285 - .NET Denial of Service Vulnerability"
aliases:
  - "GHSA-qfp8-2jpp-4qjr"
order: 79738791
ghsa:
  id: "GHSA-qfp8-2jpp-4qjr"
  severity: "HIGH"
  published: "2026-12-08T18:36:54Z"
  modified: "2026-12-10T01:44:06Z"
  withdrawn: "2026-12-10T01:44:05Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-130"
---

# GHSA-qfp8-2jpp-4qjr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133285 - .NET Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T01:44:05Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-qfp8-2jpp-4qjr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-130](https://cwe.mitre.org/data/definitions/130.html) |
| Published | 2026-12-08T18:36:54Z |
| Modified | 2026-12-10T01:44:06Z |
| Withdrawn | 2026-12-10T01:44:05Z |
| Reviewed by GitHub | 2026-12-10T01:44:05Z |
| Published by NVD | 2026-12-08T18:22:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-v6gj-8rrw-2vg5. This link is maintained to preserve external references.

##### Original Description
Improper handling of length parameter inconsistency in .NET allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133285>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133285>

## Additional data

- **aliases**: (none)
