---
id: "ghsa-jpp5-2c67-3h8w"
title: "GHSA-jpp5-2c67-3h8w: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133292 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-jpp5-2c67-3h8w"
order: 79738791
ghsa:
  id: "GHSA-jpp5-2c67-3h8w"
  severity: "HIGH"
  published: "2026-12-08T18:36:56Z"
  modified: "2026-12-10T01:46:18Z"
  withdrawn: "2026-12-10T01:46:18Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.Mvc.Formatters.Json"
  cwes:
    - "CWE-407"
---

# GHSA-jpp5-2c67-3h8w: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133292 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T01:46:18Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-jpp5-2c67-3h8w |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-08T18:36:56Z |
| Modified | 2026-12-10T01:46:18Z |
| Withdrawn | 2026-12-10T01:46:18Z |
| Reviewed by GitHub | 2026-12-10T01:46:18Z |
| Published by NVD | 2026-12-08T18:22:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.Mvc.Formatters.Json | introduced 2.3.0, fixed 2.3.15 | \<= 2.3.14 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-ffhp-5cmr-mj35. This link is maintained to preserve external references.

##### Original Description
Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133292>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133292>

## Additional data

- **aliases**: (none)
