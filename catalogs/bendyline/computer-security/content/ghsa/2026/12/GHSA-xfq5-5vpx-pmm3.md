---
id: "ghsa-xfq5-5vpx-pmm3"
title: "GHSA-xfq5-5vpx-pmm3: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133293 - .NET Remote Code Execution Vulnerability"
aliases:
  - "GHSA-xfq5-5vpx-pmm3"
order: 79738791
ghsa:
  id: "GHSA-xfq5-5vpx-pmm3"
  severity: "HIGH"
  published: "2026-12-08T18:36:57Z"
  modified: "2026-12-10T00:32:49Z"
  withdrawn: "2026-12-10T00:32:48Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-416"
---

# GHSA-xfq5-5vpx-pmm3: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133293 - .NET Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-12-10T00:32:48Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-xfq5-5vpx-pmm3 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-08T18:36:57Z |
| Modified | 2026-12-10T00:32:49Z |
| Withdrawn | 2026-12-10T00:32:48Z |
| Reviewed by GitHub | 2026-12-10T00:32:48Z |
| Published by NVD | 2026-12-08T18:22:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-f3q6-ghr7-mw27. This link is maintained to preserve external references.

##### Original Description
Use after free in .NET allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133293>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133293>

## Additional data

- **aliases**: (none)
