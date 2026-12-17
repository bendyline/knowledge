---
id: "ghsa-6267-rq38-8fxf"
title: "GHSA-6267-rq38-8fxf: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136570 - .NET Denial of Service Vulnerability"
aliases:
  - "GHSA-6267-rq38-8fxf"
order: 79738791
ghsa:
  id: "GHSA-6267-rq38-8fxf"
  severity: "HIGH"
  published: "2026-12-08T18:37:33Z"
  modified: "2026-12-11T00:18:47Z"
  withdrawn: "2026-12-11T00:18:47Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-770"
---

# GHSA-6267-rq38-8fxf: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136570 - .NET Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-11T00:18:47Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-6267-rq38-8fxf |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-08T18:37:33Z |
| Modified | 2026-12-11T00:18:47Z |
| Withdrawn | 2026-12-11T00:18:47Z |
| Reviewed by GitHub | 2026-12-11T00:18:47Z |
| Published by NVD | 2026-12-08T18:22:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-mr7c-36pq-2g89. This link is maintained to preserve external references.

##### Original Description
Allocation of resources without limits or throttling in .NET allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136570>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136570>

## Additional data

- **aliases**: (none)
