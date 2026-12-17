---
id: "ghsa-m3wx-qqmx-qxvf"
title: "GHSA-m3wx-qqmx-qxvf: Duplicate Advisory: uv vulnerable to arbitrary file deletion through RECORD entries"
aliases:
  - "GHSA-m3wx-qqmx-qxvf"
order: 79738978
ghsa:
  id: "GHSA-m3wx-qqmx-qxvf"
  severity: "HIGH"
  published: "2026-10-21T03:32:27Z"
  modified: "2026-10-23T20:57:25Z"
  withdrawn: "2026-10-23T20:57:25Z"
  ecosystems:
    - "PyPI"
  packages:
    - "uv"
  cwes:
    - "CWE-23"
---

# GHSA-m3wx-qqmx-qxvf: Duplicate Advisory: uv vulnerable to arbitrary file deletion through RECORD entries

> This advisory was withdrawn on 2026-10-23T20:57:25Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-m3wx-qqmx-qxvf |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-23](https://cwe.mitre.org/data/definitions/23.html) |
| Published | 2026-10-21T03:32:27Z |
| Modified | 2026-10-23T20:57:25Z |
| Withdrawn | 2026-10-23T20:57:25Z |
| Reviewed by GitHub | 2026-10-23T20:57:25Z |
| Published by NVD | 2026-10-21T01:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | uv | introduced 0 | \< 0.11.6 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-pjjw-68hj-v9mw. This link is maintained to preserve external references.

#### Original Description
Astral uv before 0.11.6 contains a path traversal vulnerability that allows attackers to delete arbitrary files by supplying wheels with relative traversal paths in RECORD entries. Attackers can craft a malicious wheel whose RECORD references files outside the installation prefix, causing uv to delete those files when the user uninstalls the package.

## References

- WEB: <https://github.com/astral-sh/uv/security/advisories/GHSA-pjjw-68hj-v9mw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114110>
- WEB: <https://www.vulncheck.com/advisories/astral-uv-before-0.11.6-arbitrary-file-deletion-via-wheel-record-entries>

## Additional data

- **aliases**: (none)
