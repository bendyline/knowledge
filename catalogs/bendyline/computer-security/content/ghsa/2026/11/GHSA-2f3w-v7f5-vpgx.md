---
id: "ghsa-2f3w-v7f5-vpgx"
title: "GHSA-2f3w-v7f5-vpgx: Duplicate Advisory: Microsoft Security Advisory CVE-2026-118740 - Aspire Security Feature Bypass Vulnerability"
aliases:
  - "GHSA-2f3w-v7f5-vpgx"
order: 79738889
ghsa:
  id: "GHSA-2f3w-v7f5-vpgx"
  severity: "CRITICAL"
  published: "2026-11-10T21:33:09Z"
  modified: "2026-11-12T17:17:35Z"
  withdrawn: "2026-11-12T17:17:35Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Aspire.Dashboard.Sdk.linux-x64"
  cwes:
    - "CWE-862"
---

# GHSA-2f3w-v7f5-vpgx: Duplicate Advisory: Microsoft Security Advisory CVE-2026-118740 - Aspire Security Feature Bypass Vulnerability

> This advisory was withdrawn on 2026-11-12T17:17:35Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-2f3w-v7f5-vpgx |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-11-10T21:33:09Z |
| Modified | 2026-11-12T17:17:35Z |
| Withdrawn | 2026-11-12T17:17:35Z |
| Reviewed by GitHub | 2026-11-12T17:17:35Z |
| Published by NVD | 2026-11-10T19:19:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Aspire.Dashboard.Sdk.linux-x64 | introduced 0 | \< 13.6.5 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-4g86-54fm-h9h8. This link is maintained to preserve external references.

#### Original Description
Missing authorization in Aspire allows an unauthorized attacker to bypass a security feature over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118740>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118740>

## Additional data

- **aliases**: (none)
