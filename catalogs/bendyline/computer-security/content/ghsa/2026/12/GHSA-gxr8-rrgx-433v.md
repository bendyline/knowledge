---
id: "ghsa-gxr8-rrgx-433v"
title: "GHSA-gxr8-rrgx-433v: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133286 - .NET Denial of Service Vulnerability"
aliases:
  - "GHSA-gxr8-rrgx-433v"
order: 79738791
ghsa:
  id: "GHSA-gxr8-rrgx-433v"
  severity: "HIGH"
  published: "2026-12-08T18:36:54Z"
  modified: "2026-12-10T00:09:09Z"
  withdrawn: "2026-12-10T00:09:08Z"
  ecosystems:
    - "NuGet"
  packages:
    - "System.Security.Cryptography.Cose"
  cwes:
    - "CWE-407"
---

# GHSA-gxr8-rrgx-433v: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133286 - .NET Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T00:09:08Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-gxr8-rrgx-433v |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-08T18:36:54Z |
| Modified | 2026-12-10T00:09:09Z |
| Withdrawn | 2026-12-10T00:09:08Z |
| Reviewed by GitHub | 2026-12-10T00:09:08Z |
| Published by NVD | 2026-12-08T18:22:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | System.Security.Cryptography.Cose | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-8r59-977p-9r4v. This link is maintained to preserve external references.

##### Original Description
Inefficient algorithmic complexity in .NET allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133286>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133286>

## Additional data

- **aliases**: (none)
