---
id: "ghsa-hfpm-4fc4-g2wc"
title: "GHSA-hfpm-4fc4-g2wc: Duplicate Advisory: Microsoft Security Advisory CVE-2026-120778 - Aspire Elevation of Privilege Vulnerability"
aliases:
  - "GHSA-hfpm-4fc4-g2wc"
order: 79738889
ghsa:
  id: "GHSA-hfpm-4fc4-g2wc"
  severity: "HIGH"
  published: "2026-11-10T21:33:43Z"
  modified: "2026-11-10T22:17:41Z"
  withdrawn: "2026-11-10T22:17:41Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Aspire.Cli"
  cwes:
    - "CWE-379"
---

# GHSA-hfpm-4fc4-g2wc: Duplicate Advisory: Microsoft Security Advisory CVE-2026-120778 - Aspire Elevation of Privilege Vulnerability

> This advisory was withdrawn on 2026-11-10T22:17:41Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-hfpm-4fc4-g2wc |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-379](https://cwe.mitre.org/data/definitions/379.html) |
| Published | 2026-11-10T21:33:43Z |
| Modified | 2026-11-10T22:17:41Z |
| Withdrawn | 2026-11-10T22:17:41Z |
| Reviewed by GitHub | 2026-11-10T22:17:41Z |
| Published by NVD | 2026-11-10T19:20:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Cli | introduced 13.2.0 | \< 13.6.5 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-m63f-xhvm-6mv5. This link is maintained to preserve external references.

#### Original Description
Creation of temporary file in directory with insecure permissions in .NET Aspire allows an authorized attacker to elevate privileges locally.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-120778>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-120778>

## Additional data

- **aliases**: (none)
