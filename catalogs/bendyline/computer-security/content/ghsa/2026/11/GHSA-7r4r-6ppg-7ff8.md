---
id: "ghsa-7r4r-6ppg-7ff8"
title: "GHSA-7r4r-6ppg-7ff8: Duplicate Advisory: Symlink escape in YCOECorpusReader lets a psd/pos directory symlink read files outside the corpus root within the data sandbox"
aliases:
  - "GHSA-7r4r-6ppg-7ff8"
order: 79738886
ghsa:
  id: "GHSA-7r4r-6ppg-7ff8"
  severity: "HIGH"
  published: "2026-11-13T12:31:17Z"
  modified: "2026-11-13T20:54:33Z"
  withdrawn: "2026-11-13T20:54:33Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-59"
---

# GHSA-7r4r-6ppg-7ff8: Duplicate Advisory: Symlink escape in YCOECorpusReader lets a psd/pos directory symlink read files outside the corpus root within the data sandbox

> This advisory was withdrawn on 2026-11-13T20:54:33Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-7r4r-6ppg-7ff8 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-11-13T12:31:17Z |
| Modified | 2026-11-13T20:54:33Z |
| Withdrawn | 2026-11-13T20:54:33Z |
| Reviewed by GitHub | 2026-11-13T20:54:33Z |
| Published by NVD | 2026-11-13T10:17:35Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | nltk | introduced 0 | \< 3.10.4 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-qg35-44qx-7vrr. This link is maintained to preserve external references.

#### Original Description
NLTK from 3.10.0 before 3.10.4 contains a symlink escape vulnerability in YCOECorpusReader that allows attackers to read files outside the corpus root by planting psd or pos directory symlinks. Attackers controlling a YCOE corpus can make parsed_sents() and tagged_words() return file content from other corpora or temporary files within the NLTK data sandbox.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-qg35-44qx-7vrr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126304>
- WEB: <https://www.vulncheck.com/advisories/nltk-3.10.0-before-3.10.4-symlink-escape-in-ycoecorpusreader>

## Additional data

- **aliases**: (none)
