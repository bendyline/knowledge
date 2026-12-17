---
id: "ghsa-39p4-2p2x-j2pr"
title: "GHSA-39p4-2p2x-j2pr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133290 - ASP.NET Core Elevation of Privilege Vulnerability"
aliases:
  - "GHSA-39p4-2p2x-j2pr"
order: 79738791
ghsa:
  id: "GHSA-39p4-2p2x-j2pr"
  severity: "HIGH"
  published: "2026-12-08T18:36:56Z"
  modified: "2026-12-11T00:06:35Z"
  withdrawn: "2026-12-11T00:06:34Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.NETCore.App.Runtime.linux-arm"
  cwes:
    - "CWE-290"
---

# GHSA-39p4-2p2x-j2pr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133290 - ASP.NET Core Elevation of Privilege Vulnerability

> This advisory was withdrawn on 2026-12-11T00:06:34Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-39p4-2p2x-j2pr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-290](https://cwe.mitre.org/data/definitions/290.html) |
| Published | 2026-12-08T18:36:56Z |
| Modified | 2026-12-11T00:06:35Z |
| Withdrawn | 2026-12-11T00:06:34Z |
| Reviewed by GitHub | 2026-12-11T00:06:34Z |
| Published by NVD | 2026-12-08T18:22:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.NETCore.App.Runtime.linux-arm | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-h75v-rcgg-854x. This link is maintained to preserve external references.

##### Original Description
Authentication bypass by spoofing in ASP.NET Core allows an authorized attacker to elevate privileges over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133290>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133290>

## Additional data

- **aliases**: (none)
