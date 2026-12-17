---
id: "ghsa-cfv6-4v53-fff6"
title: "GHSA-cfv6-4v53-fff6: Duplicate Advisory: Microsoft Security Advisory CVE-2026-118745 - Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-cfv6-4v53-fff6"
order: 79738889
ghsa:
  id: "GHSA-cfv6-4v53-fff6"
  severity: "HIGH"
  published: "2026-11-10T21:33:10Z"
  modified: "2026-11-11T00:39:57Z"
  withdrawn: "2026-11-11T00:39:56Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-x86"
  cwes:
    - "CWE-122"
---

# GHSA-cfv6-4v53-fff6: Duplicate Advisory: Microsoft Security Advisory CVE-2026-118745 - Visual Studio Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-11-11T00:39:56Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-cfv6-4v53-fff6 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Published | 2026-11-10T21:33:10Z |
| Modified | 2026-11-11T00:39:57Z |
| Withdrawn | 2026-11-11T00:39:56Z |
| Reviewed by GitHub | 2026-11-11T00:39:56Z |
| Published by NVD | 2026-11-10T19:19:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 8.0.0 | \< 8.0.34 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-x8x8-p968-x646. This link is maintained to preserve external references.

#### Original Description
Heap-based buffer overflow in Visual Studio allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118745>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118745>

## Additional data

- **aliases**: (none)
