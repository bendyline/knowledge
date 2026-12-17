---
id: "ghsa-g4r6-w5jw-q3j6"
title: "GHSA-g4r6-w5jw-q3j6: Duplicate Advisory: Microsoft Security Advisory CVE-2026-135352 - Microsoft QUIC Remote Code Execution Vulnerability"
aliases:
  - "GHSA-g4r6-w5jw-q3j6"
order: 79738791
ghsa:
  id: "GHSA-g4r6-w5jw-q3j6"
  severity: "CRITICAL"
  published: "2026-12-08T18:37:29Z"
  modified: "2026-12-11T22:32:12Z"
  withdrawn: "2026-12-11T22:32:12Z"
  ecosystems:
    - "NuGet"
  packages:
    - "microsoft.native.quic.msquic.schannel"
  cwes:
    - "CWE-416"
---

# GHSA-g4r6-w5jw-q3j6: Duplicate Advisory: Microsoft Security Advisory CVE-2026-135352 - Microsoft QUIC Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-12-11T22:32:12Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-g4r6-w5jw-q3j6 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-08T18:37:29Z |
| Modified | 2026-12-11T22:32:12Z |
| Withdrawn | 2026-12-11T22:32:12Z |
| Reviewed by GitHub | 2026-12-11T22:32:12Z |
| Published by NVD | 2026-12-08T18:22:35Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 0, fixed 2.5.14 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-4jrm-58g5-fxfv. This link is maintained to preserve external references.

##### Original Description
Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135352>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135352>

## Additional data

- **aliases**: (none)
