---
id: "ghsa-cjjx-gv54-83qh"
title: "GHSA-cjjx-gv54-83qh: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114158 - Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-cjjx-gv54-83qh"
order: 79738889
ghsa:
  id: "GHSA-cjjx-gv54-83qh"
  severity: "HIGH"
  published: "2026-11-10T21:32:52Z"
  modified: "2026-11-11T00:34:02Z"
  withdrawn: "2026-11-11T00:34:02Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-x86"
  cwes:
    - "CWE-122"
---

# GHSA-cjjx-gv54-83qh: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114158 - Visual Studio Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-11-11T00:34:02Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-cjjx-gv54-83qh |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) |
| Published | 2026-11-10T21:32:52Z |
| Modified | 2026-11-11T00:34:02Z |
| Withdrawn | 2026-11-11T00:34:02Z |
| Reviewed by GitHub | 2026-11-11T00:34:02Z |
| Published by NVD | 2026-11-10T19:19:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-x86 | introduced 8.0.0 | \< 8.0.34 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-r8h3-p8p6-ggp7. This link is maintained to preserve external references.

#### Original Description
Heap-based buffer overflow in Visual Studio allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114158>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114158>

## Additional data

- **aliases**: (none)
