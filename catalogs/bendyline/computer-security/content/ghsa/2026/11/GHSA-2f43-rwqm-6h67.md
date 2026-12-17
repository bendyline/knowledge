---
id: "ghsa-2f43-rwqm-6h67"
title: "GHSA-2f43-rwqm-6h67: Duplicate Advisory: MONAILabel: Path traversal in datastore upload endpoints allows arbitrary file write"
aliases:
  - "GHSA-2f43-rwqm-6h67"
order: 79738879
ghsa:
  id: "GHSA-2f43-rwqm-6h67"
  severity: "CRITICAL"
  published: "2026-11-20T21:31:50Z"
  modified: "2026-12-16T21:47:38Z"
  withdrawn: "2026-12-16T21:47:37Z"
  ecosystems:
    - "PyPI"
  packages:
    - "monailabel"
  cwes:
    - "CWE-24"
---

# GHSA-2f43-rwqm-6h67: Duplicate Advisory: MONAILabel: Path traversal in datastore upload endpoints allows arbitrary file write

> This advisory was withdrawn on 2026-12-16T21:47:37Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-2f43-rwqm-6h67 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-24](https://cwe.mitre.org/data/definitions/24.html) |
| Published | 2026-11-20T21:31:50Z |
| Modified | 2026-12-16T21:47:38Z |
| Withdrawn | 2026-12-16T21:47:37Z |
| Reviewed by GitHub | 2026-12-16T21:47:37Z |
| Published by NVD | 2026-11-20T19:18:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | monailabel | introduced 0, fixed 0.8.6 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-qc22-rmgc-vg94. This link is maintained to preserve external references.

##### Original Description
monailabel (aka MONAI Label) through 0.8.5 allows directory traversal, with resultant remote code execution, via the image parameter to the PUT /datastore/image endpoint, as exploited in the wild starting in September 2026.

## References

- WEB: <https://github.com/Project-MONAI/MONAILabel/security/advisories/GHSA-qc22-rmgc-vg94>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133968>
- WEB: <https://github.com/Project-MONAI/MONAILabel/pull/1915>
- WEB: <https://github.com/Project-MONAI/MONAILabel/commit/113527bf638585ee5de6a1839b985829331ea272>
- WEB: <https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own>
- WEB: <https://github.com/Project-MONAI/MONAILabel/releases/tag/0.8.6>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-133968>
- WEB: <https://www.theregister.com/security/2026/11/20/china-attackers-deployed-ai-agents-that-autonomously-found-and-exploited-a-0-day-to-take-over-a-university-server/5311382>

## Additional data

- **aliases**: (none)
