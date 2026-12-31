---
id: "ghsa-3mrm-rpjc-6xv3"
title: "GHSA-3mrm-rpjc-6xv3: Duplicate Advisory:  pypdf allows excessive memory use through crafted CMap entries"
aliases:
  - "GHSA-3mrm-rpjc-6xv3"
order: 79738788
ghsa:
  id: "GHSA-3mrm-rpjc-6xv3"
  severity: "HIGH"
  published: "2026-12-11T21:32:39Z"
  modified: "2026-12-22T18:45:22Z"
  withdrawn: "2026-12-22T18:45:22Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-770"
---

# GHSA-3mrm-rpjc-6xv3: Duplicate Advisory:  pypdf allows excessive memory use through crafted CMap entries

> This advisory was withdrawn on 2026-12-22T18:45:22Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-3mrm-rpjc-6xv3 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-11T21:32:39Z |
| Modified | 2026-12-22T18:45:22Z |
| Withdrawn | 2026-12-22T18:45:22Z |
| Reviewed by GitHub | 2026-12-22T18:45:22Z |
| Published by NVD | 2026-12-11T20:18:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0 | \< 7.2.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-vxwm-8m4v-3m2w. This link is maintained to preserve external references.

#### Original Description
pypdf before 7.2.0 contains an uncontrolled resource consumption vulnerability that allows attackers to cause large memory usage through crafted CMap entries in PDF files. Attackers can supply a PDF with oversized cmap entries that are split before being rejected, exhausting memory and causing denial of service.

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-vxwm-8m4v-3m2w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150312>
- WEB: <https://www.vulncheck.com/advisories/pypdf-before-7.2.0-excessive-memory-usage-via-cmap-parsing>

## Additional data

- **aliases**: (none)
