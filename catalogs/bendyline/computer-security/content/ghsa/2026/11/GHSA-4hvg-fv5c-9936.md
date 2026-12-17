---
id: "ghsa-4hvg-fv5c-9936"
title: "GHSA-4hvg-fv5c-9936: Duplicate Advisory: Unbounded CPU consumption in NLTK SteppingRecursiveDescentParser.parse() with ambiguous or self-embedding grammars"
aliases:
  - "GHSA-4hvg-fv5c-9936"
order: 79738886
ghsa:
  id: "GHSA-4hvg-fv5c-9936"
  severity: "HIGH"
  published: "2026-11-13T12:31:17Z"
  modified: "2026-11-13T20:57:53Z"
  withdrawn: "2026-11-13T20:57:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-400"
---

# GHSA-4hvg-fv5c-9936: Duplicate Advisory: Unbounded CPU consumption in NLTK SteppingRecursiveDescentParser.parse() with ambiguous or self-embedding grammars

> This advisory was withdrawn on 2026-11-13T20:57:53Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-4hvg-fv5c-9936 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-13T12:31:17Z |
| Modified | 2026-11-13T20:57:53Z |
| Withdrawn | 2026-11-13T20:57:53Z |
| Reviewed by GitHub | 2026-11-13T20:57:53Z |
| Published by NVD | 2026-11-13T10:17:35Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | nltk | introduced 0, last_affected 3.10.3 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-8fx7-8jr8-84rv. This link is maintained to preserve external references.

#### Original Description
NLTK before 3.10.4 contains an uncontrolled resource consumption vulnerability in SteppingRecursiveDescentParser.parse() that lacks any max_time deadline or step limit. Attackers influencing the grammar can supply an ambiguous self-embedding grammar and short token input to force unbounded top-down search, pinning CPU cores and exhausting worker pools.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-8fx7-8jr8-84rv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126303>
- WEB: <https://www.vulncheck.com/advisories/nltk-before-3.10.4-denial-of-service-via-steppingrecursivedescentparser-parse>

## Additional data

- **aliases**: (none)
