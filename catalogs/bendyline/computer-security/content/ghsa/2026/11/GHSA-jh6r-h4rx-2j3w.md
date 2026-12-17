---
id: "ghsa-jh6r-h4rx-2j3w"
title: "GHSA-jh6r-h4rx-2j3w: Duplicate Advisory: Quadratic-time CPU denial of service in NLTK CCG lexicon parser (fromstring) on wide bracket bodies and operator chains"
aliases:
  - "GHSA-jh6r-h4rx-2j3w"
order: 79738886
ghsa:
  id: "GHSA-jh6r-h4rx-2j3w"
  severity: "HIGH"
  published: "2026-11-13T12:31:16Z"
  modified: "2026-11-13T23:04:15Z"
  withdrawn: "2026-11-13T23:04:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-400"
---

# GHSA-jh6r-h4rx-2j3w: Duplicate Advisory: Quadratic-time CPU denial of service in NLTK CCG lexicon parser (fromstring) on wide bracket bodies and operator chains

> This advisory was withdrawn on 2026-11-13T23:04:15Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-jh6r-h4rx-2j3w |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-13T12:31:16Z |
| Modified | 2026-11-13T23:04:15Z |
| Withdrawn | 2026-11-13T23:04:15Z |
| Reviewed by GitHub | 2026-11-13T23:04:15Z |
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

This advisory has been withdrawn because it is a duplicate of GHSA-89p3-fcch-88ph. This link is maintained to preserve external references.

#### Original Description
NLTK before 3.10.4 contains a denial of service vulnerability in the CCG lexicon parser fromstring that allows remote attackers to exhaust CPU by supplying wide inputs. Attackers can submit lexicon text with long flat bracket bodies or operator chains, triggering quadratic string re-slicing in matchBrackets and augParseCategory that blocks worker threads.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-89p3-fcch-88ph>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126299>
- WEB: <https://www.vulncheck.com/advisories/nltk-before-3.10.4-quadratic-time-denial-of-service-via-ccg-lexicon-fromstring>

## Additional data

- **aliases**: (none)
