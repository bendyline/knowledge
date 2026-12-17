---
id: "ghsa-97c7-f925-phq5"
title: "GHSA-97c7-f925-phq5: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133289 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-97c7-f925-phq5"
order: 79738791
ghsa:
  id: "GHSA-97c7-f925-phq5"
  severity: "HIGH"
  published: "2026-12-08T18:36:55Z"
  modified: "2026-12-10T23:33:32Z"
  withdrawn: "2026-12-10T23:33:31Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.App.Runtime.win-arm64"
  cwes:
    - "CWE-407"
---

# GHSA-97c7-f925-phq5: Duplicate Advisory: Microsoft Security Advisory CVE-2026-133289 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-12-10T23:33:31Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-97c7-f925-phq5 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-08T18:36:55Z |
| Modified | 2026-12-10T23:33:32Z |
| Withdrawn | 2026-12-10T23:33:31Z |
| Reviewed by GitHub | 2026-12-10T23:33:31Z |
| Published by NVD | 2026-12-08T18:22:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.App.Runtime.win-arm64 | introduced 10.0.0, fixed 10.0.16 | \<= 10.0.15 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-fq9x-gv3c-8fxr. This link is maintained to preserve external references.

##### Original Description
Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133289>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133289>

## Additional data

- **aliases**: (none)
