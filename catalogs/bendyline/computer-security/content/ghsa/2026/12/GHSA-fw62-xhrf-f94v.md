---
id: "ghsa-fw62-xhrf-f94v"
title: "GHSA-fw62-xhrf-f94v: Duplicate Advisory: Microsoft Security Advisory CVE-2026-139922 - Microsoft QUIC Remote Code Execution Vulnerability"
aliases:
  - "GHSA-fw62-xhrf-f94v"
order: 79738791
ghsa:
  id: "GHSA-fw62-xhrf-f94v"
  severity: "HIGH"
  published: "2026-12-08T18:37:46Z"
  modified: "2026-12-11T20:41:20Z"
  withdrawn: "2026-12-11T20:41:19Z"
  ecosystems:
    - "NuGet"
  packages:
    - "microsoft.native.quic.msquic.schannel"
  cwes:
    - "CWE-416"
---

# GHSA-fw62-xhrf-f94v: Duplicate Advisory: Microsoft Security Advisory CVE-2026-139922 - Microsoft QUIC Remote Code Execution Vulnerability

> This advisory was withdrawn on 2026-12-11T20:41:19Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fw62-xhrf-f94v |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-08T18:37:46Z |
| Modified | 2026-12-11T20:41:20Z |
| Withdrawn | 2026-12-11T20:41:19Z |
| Reviewed by GitHub | 2026-12-11T20:41:19Z |
| Published by NVD | 2026-12-08T18:23:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 2.6.0-rc, fixed 2.6.5 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-cq3q-3qc2-2cpx. This link is maintained to preserve external references.

##### Original Description
Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139922>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922>

## Additional data

- **aliases**: (none)
