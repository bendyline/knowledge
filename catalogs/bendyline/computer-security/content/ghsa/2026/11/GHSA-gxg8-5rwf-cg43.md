---
id: "ghsa-gxg8-5rwf-cg43"
title: "GHSA-gxg8-5rwf-cg43: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114147 - ASP.NET Core Denial of Service Vulnerability"
aliases:
  - "GHSA-gxg8-5rwf-cg43"
order: 79738889
ghsa:
  id: "GHSA-gxg8-5rwf-cg43"
  severity: "HIGH"
  published: "2026-11-10T21:32:51Z"
  modified: "2026-11-10T22:06:12Z"
  withdrawn: "2026-11-10T22:06:12Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.AspNetCore.SignalR.StackExchangeRedis"
  cwes:
    - "CWE-401"
---

# GHSA-gxg8-5rwf-cg43: Duplicate Advisory: Microsoft Security Advisory CVE-2026-114147 - ASP.NET Core Denial of Service Vulnerability

> This advisory was withdrawn on 2026-11-10T22:06:12Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-gxg8-5rwf-cg43 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-401](https://cwe.mitre.org/data/definitions/401.html) |
| Published | 2026-11-10T21:32:51Z |
| Modified | 2026-11-10T22:06:12Z |
| Withdrawn | 2026-11-10T22:06:12Z |
| Reviewed by GitHub | 2026-11-10T22:06:12Z |
| Published by NVD | 2026-11-10T19:19:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.AspNetCore.SignalR.StackExchangeRedis | introduced 8.0.0-preview.1.23112.2, last_affected 8.0.33 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-wr8v-9x5q-ggcm. This link is maintained to preserve external references.

#### Original Description
Missing release of memory after effective lifetime in ASP.NET Core allows an unauthorized attacker to deny service over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114147>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114147>

## Additional data

- **aliases**: (none)
