---
id: "ghsa-hg6c-3fv5-jcfr"
title: "GHSA-hg6c-3fv5-jcfr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136568 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-hg6c-3fv5-jcfr"
order: 79738791
ghsa:
  id: "GHSA-hg6c-3fv5-jcfr"
  severity: "HIGH"
  published: "2026-12-08T18:37:33Z"
  modified: "2026-12-10T01:31:06Z"
  withdrawn: "2026-12-10T01:31:05Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-407"
---

# GHSA-hg6c-3fv5-jcfr: Duplicate Advisory: Microsoft Security Advisory CVE-2026-136568 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T01:31:05Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-hg6c-3fv5-jcfr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-08T18:37:33Z |
| Modified | 2026-12-10T01:31:06Z |
| Withdrawn | 2026-12-10T01:31:05Z |
| Reviewed by GitHub | 2026-12-10T01:31:05Z |
| Published by NVD | 2026-12-08T18:22:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-rqwp-67g9-2w53. This link is maintained to preserve external references.

##### Original Description
Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136568>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136568>

## Additional data

- **aliases**: (none)
