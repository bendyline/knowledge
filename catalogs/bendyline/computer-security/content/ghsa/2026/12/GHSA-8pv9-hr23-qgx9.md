---
id: "ghsa-8pv9-hr23-qgx9"
title: "GHSA-8pv9-hr23-qgx9: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136572 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-8pv9-hr23-qgx9"
order: 79738791
ghsa:
  id: "GHSA-8pv9-hr23-qgx9"
  severity: "HIGH"
  published: "2026-12-08T18:37:34Z"
  modified: "2026-12-10T00:26:14Z"
  withdrawn: "2026-12-10T00:26:14Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-770"
---

# GHSA-8pv9-hr23-qgx9: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136572 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T00:26:14Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-8pv9-hr23-qgx9 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-08T18:37:34Z |
| Modified | 2026-12-10T00:26:14Z |
| Withdrawn | 2026-12-10T00:26:14Z |
| Reviewed by GitHub | 2026-12-10T00:26:14Z |
| Published by NVD | 2026-12-08T18:22:39Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 11.0.0, fixed 11.0.1; versions 11.0.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-xvjv-g278-r2pg. This link is maintained to preserve external references.

##### Original Description
Allocation of resources without limits or throttling in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136572>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136572>

## Additional data

- **aliases**: (none)
