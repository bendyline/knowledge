---
id: "ghsa-mqcg-252r-5fj7"
title: "GHSA-mqcg-252r-5fj7: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114151 - Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-mqcg-252r-5fj7"
order: 79738889
ghsa:
  id: "GHSA-mqcg-252r-5fj7"
  severity: "HIGH"
  published: "2026-11-10T21:32:51Z"
  modified: "2026-11-11T00:34:51Z"
  withdrawn: "2026-11-11T00:34:51Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-x86"
  cwes:
    - "CWE-121"
---

# GHSA-mqcg-252r-5fj7: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114151 - Visual Studio Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-11-11T00:34:51Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-mqcg-252r-5fj7 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-121](https://cwe.mitre.org/data/definitions/121.html) |
| Published | 2026-11-10T21:32:51Z |
| Modified | 2026-11-11T00:34:51Z |
| Withdrawn | 2026-11-11T00:34:51Z |
| Reviewed by GitHub | 2026-11-11T00:34:51Z |
| Published by NVD | 2026-11-10T19:19:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 8.0.0 | \< 8.0.34 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-fpxj-5c99-g7vj. This link is maintained to preserve external references.

#### Original Description
Deserialization of untrusted data in Visual Studio allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114151>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114151>

## Additional data

- **aliases**: (none)
