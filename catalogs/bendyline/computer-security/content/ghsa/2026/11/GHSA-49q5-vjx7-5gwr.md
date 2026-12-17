---
id: "ghsa-49q5-vjx7-5gwr"
title: "GHSA-49q5-vjx7-5gwr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114154 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-49q5-vjx7-5gwr"
order: 79738889
ghsa:
  id: "GHSA-49q5-vjx7-5gwr"
  severity: "HIGH"
  published: "2026-11-10T21:32:51Z"
  modified: "2026-11-10T22:07:38Z"
  withdrawn: "2026-11-10T22:07:38Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.Server.HttpSys"
  cwes:
    - "CWE-401"
---

# GHSA-49q5-vjx7-5gwr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114154 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-11-10T22:07:38Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-49q5-vjx7-5gwr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-401](https://cwe.mitre.org/data/definitions/401.html) |
| Published | 2026-11-10T21:32:51Z |
| Modified | 2026-11-10T22:07:38Z |
| Withdrawn | 2026-11-10T22:07:38Z |
| Reviewed by GitHub | 2026-11-10T22:07:38Z |
| Published by NVD | 2026-11-10T19:19:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.Server.HttpSys | versions 2.3.10 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-3893-7fxc-qvff. This link is maintained to preserve external references.

#### Original Description
Uncontrolled resource consumption in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114154>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114154>

## Additional data

- **aliases**: (none)
