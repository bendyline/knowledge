---
id: "ghsa-prp7-g49j-8qgw"
title: "GHSA-prp7-g49j-8qgw: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136580 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-prp7-g49j-8qgw"
order: 79738791
ghsa:
  id: "GHSA-prp7-g49j-8qgw"
  severity: "HIGH"
  published: "2026-12-08T18:37:37Z"
  modified: "2026-12-10T00:21:56Z"
  withdrawn: "2026-12-10T00:21:55Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-416"
---

# GHSA-prp7-g49j-8qgw: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136580 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T00:21:55Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-prp7-g49j-8qgw |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-08T18:37:37Z |
| Modified | 2026-12-10T00:21:56Z |
| Withdrawn | 2026-12-10T00:21:55Z |
| Reviewed by GitHub | 2026-12-10T00:21:55Z |
| Published by NVD | 2026-12-08T18:22:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-7r29-2rcm-vc52. This link is maintained to preserve external references.

##### Original Description
Use after free in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136580>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136580>

## Additional data

- **aliases**: (none)
