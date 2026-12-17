---
id: "ghsa-fgfw-85w4-gx99"
title: "GHSA-fgfw-85w4-gx99: Duplicate Advisory: Microsoft Security Advisory CVE-2026-120792 - Aspire Information Disclosure Vulnerability"
aliases:
  - "GHSA-fgfw-85w4-gx99"
order: 79738889
ghsa:
  id: "GHSA-fgfw-85w4-gx99"
  severity: "HIGH"
  published: "2026-11-10T21:33:44Z"
  modified: "2026-11-10T22:30:50Z"
  withdrawn: "2026-11-10T22:30:50Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Aspire.Cli"
  cwes:
    - "CWE-532"
---

# GHSA-fgfw-85w4-gx99: Duplicate Advisory: Microsoft Security Advisory CVE-2026-120792 - Aspire Information Disclosure Vulnerability

> This advisory was withdrawn on 2026-11-10T22:30:50Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fgfw-85w4-gx99 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:R/S:C/C:H/I:L/A:L` |
| Weaknesses | [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-11-10T21:33:44Z |
| Modified | 2026-11-10T22:30:50Z |
| Withdrawn | 2026-11-10T22:30:50Z |
| Reviewed by GitHub | 2026-11-10T22:30:50Z |
| Published by NVD | 2026-11-10T19:20:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Cli | introduced 13.2.0 | \< 13.6.5 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-q6jf-24jf-m3cg. This link is maintained to preserve external references.

#### Original Description
Insertion of sensitive information into log file in .NET Aspire allows an authorized attacker to disclose information locally.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120792>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-120792>

## Additional data

- **aliases**: (none)
