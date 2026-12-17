---
id: "ghsa-hm4p-mv9w-4w8f"
title: "GHSA-hm4p-mv9w-4w8f: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114152 - Visual Studio Remote Code Execution Vulnerability"
aliases:
  - "GHSA-hm4p-mv9w-4w8f"
order: 79738889
ghsa:
  id: "GHSA-hm4p-mv9w-4w8f"
  severity: "HIGH"
  published: "2026-11-10T21:32:51Z"
  modified: "2026-11-11T00:39:39Z"
  withdrawn: "2026-11-11T00:39:39Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-x86"
  cwes:
    - "CWE-121"
---

# GHSA-hm4p-mv9w-4w8f: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114152 - Visual Studio Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-11-11T00:39:39Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-hm4p-mv9w-4w8f |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-121](https://cwe.mitre.org/data/definitions/121.html) |
| Published | 2026-11-10T21:32:51Z |
| Modified | 2026-11-11T00:39:39Z |
| Withdrawn | 2026-11-11T00:39:39Z |
| Reviewed by GitHub | 2026-11-11T00:39:39Z |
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

This advisory has been withdrawn because it is a duplicate of GHSA-xf35-v9jh-g65w. This link is maintained to preserve external references.

#### Original Description
Stack-based buffer overflow in Visual Studio allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114152>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114152>

## Additional data

- **aliases**: (none)
