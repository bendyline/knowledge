---
id: "ghsa-f7j6-hf97-9v99"
title: "GHSA-f7j6-hf97-9v99: Duplicate Advisory: BllipParser passes caller-supplied model paths to the bllipparser C extension with no pathsec check, enabling arbitrary read"
aliases:
  - "GHSA-f7j6-hf97-9v99"
order: 79738886
ghsa:
  id: "GHSA-f7j6-hf97-9v99"
  severity: "HIGH"
  published: "2026-11-13T12:31:16Z"
  modified: "2026-11-13T23:20:08Z"
  withdrawn: "2026-11-13T23:20:08Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-22"
---

# GHSA-f7j6-hf97-9v99: Duplicate Advisory: BllipParser passes caller-supplied model paths to the bllipparser C extension with no pathsec check, enabling arbitrary read

> This advisory was withdrawn on 2026-11-13T23:20:08Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-f7j6-hf97-9v99 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:L/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-11-13T12:31:16Z |
| Modified | 2026-11-13T23:20:08Z |
| Withdrawn | 2026-11-13T23:20:08Z |
| Reviewed by GitHub | 2026-11-13T23:20:08Z |
| Published by NVD | 2026-11-13T10:17:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | nltk | introduced 0 | \< 3.10.4 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-fg9w-wfp5-j933. This link is maintained to preserve external references.

#### Original Description

NLTK from 3.10.0 before 3.10.4 contains an arbitrary file read vulnerability in BllipParser that allows attackers to open files outside NLTK data roots by supplying unvalidated model paths. Attackers controlling parser_model, reranker_features, reranker_weights, or from_unified_model_dir() input can make the bllipparser C extension read sensitive files or block on FIFOs and devices.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-fg9w-wfp5-j933>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126295>
- WEB: <https://www.vulncheck.com/advisories/nltk-3.10.0-before-3.10.4-arbitrary-file-read-via-bllipparser-model-paths>

## Additional data

- **aliases**: (none)
