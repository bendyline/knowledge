---
id: "ghsa-8cqv-vvq2-6p8c"
title: "GHSA-8cqv-vvq2-6p8c: Duplicate Advisory: Mistune: Path Traversal and XSS in Include directive"
aliases:
  - "GHSA-8cqv-vvq2-6p8c"
order: 79738977
ghsa:
  id: "GHSA-8cqv-vvq2-6p8c"
  severity: "HIGH"
  published: "2026-10-22T21:32:36Z"
  modified: "2026-12-16T14:54:54Z"
  withdrawn: "2026-10-23T20:46:28Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mistune"
  cwes:
    - "CWE-22"
    - "CWE-79"
---

# GHSA-8cqv-vvq2-6p8c: Duplicate Advisory: Mistune: Path Traversal and XSS in Include directive

> This advisory was withdrawn on 2026-10-23T20:46:28Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-8cqv-vvq2-6p8c |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-22T21:32:36Z |
| Modified | 2026-12-16T14:54:54Z |
| Withdrawn | 2026-10-23T20:46:28Z |
| Reviewed by GitHub | 2026-10-23T20:46:28Z |
| Published by NVD | 2026-10-22T19:17:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mistune | introduced 0 | \< 3.3.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-h7ww-273w-6cm8. This link is maintained to preserve external references.

#### Original Description
Mistune before 3.3.0 contains a path traversal vulnerability in the Include directive that allows attackers to read arbitrary files by supplying ../ sequences in include paths. Attackers can also inject HTML through unescaped error messages and included file contents to perform cross-site scripting even when escape=True is set.

## References

- WEB: <https://github.com/lepture/mistune/security/advisories/GHSA-h7ww-273w-6cm8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115355>
- WEB: <https://github.com/lepture/mistune/commit/1bef343ade163fc3bb95572b15be720084cdb993>
- WEB: <https://github.com/lepture/mistune/releases/tag/v3.3.0>
- WEB: <https://www.vulncheck.com/advisories/mistune-before-3.3.0-path-traversal-and-xss-via-include-directive>

## Additional data

- **aliases**: (none)
