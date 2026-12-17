---
id: "ghsa-wrm2-c2h2-4w82"
title: "GHSA-wrm2-c2h2-4w82: Duplicate Advisory: Microsoft Security Advisory CVE-2026-109478 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-wrm2-c2h2-4w82"
order: 79738889
ghsa:
  id: "GHSA-wrm2-c2h2-4w82"
  severity: "HIGH"
  published: "2026-11-10T21:32:29Z"
  modified: "2026-11-11T00:21:09Z"
  withdrawn: "2026-11-11T00:21:09Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.linux-arm"
  cwes:
    - "CWE-407"
---

# GHSA-wrm2-c2h2-4w82: Duplicate Advisory: Microsoft Security Advisory CVE-2026-109478 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-11-11T00:21:09Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wrm2-c2h2-4w82 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-10T21:32:29Z |
| Modified | 2026-11-11T00:21:09Z |
| Withdrawn | 2026-11-11T00:21:09Z |
| Reviewed by GitHub | 2026-11-11T00:21:09Z |
| Published by NVD | 2026-11-10T19:18:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.linux-arm | introduced 8.0.0-preview.1.23112.2, last_affected 8.0.33 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-r3qf-p3jm-8h4p. This link is maintained to preserve external references.

#### Original Description
Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109478>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109478>

## Additional data

- **aliases**: (none)
