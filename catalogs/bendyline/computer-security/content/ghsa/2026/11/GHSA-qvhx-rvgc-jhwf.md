---
id: "ghsa-qvhx-rvgc-jhwf"
title: "GHSA-qvhx-rvgc-jhwf: Duplicate Advisory: Quadratic-time CPU denial of service in ConllCorpusReader SRL instance builder via nested span rescan"
aliases:
  - "GHSA-qvhx-rvgc-jhwf"
order: 79738886
ghsa:
  id: "GHSA-qvhx-rvgc-jhwf"
  severity: "HIGH"
  published: "2026-11-13T12:31:16Z"
  modified: "2026-11-14T00:04:15Z"
  withdrawn: "2026-11-14T00:04:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-400"
---

# GHSA-qvhx-rvgc-jhwf: Duplicate Advisory: Quadratic-time CPU denial of service in ConllCorpusReader SRL instance builder via nested span rescan

> This advisory was withdrawn on 2026-11-14T00:04:15Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-qvhx-rvgc-jhwf |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-13T12:31:16Z |
| Modified | 2026-11-14T00:04:15Z |
| Withdrawn | 2026-11-14T00:04:15Z |
| Reviewed by GitHub | 2026-11-14T00:04:15Z |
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

This advisory has been withdrawn because it is a duplicate of GHSA-v8f3-6phw-6mh9. This link is maintained to preserve external references.

#### Original Description
NLTK before 3.10.4 contains a quadratic-time denial of service vulnerability in ConllCorpusReader._get_srl_instances that allows remote attackers to exhaust CPU through nested span rescans. Attackers can supply a crafted CoNLL SRL corpus with many predicates and span columns, placing the head span last, to pin a core for minutes.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-v8f3-6phw-6mh9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126297>
- WEB: <https://www.vulncheck.com/advisories/nltk-before-3.10.4-cpu-denial-of-service-via-conllcorpusreader-srl-instances>

## Additional data

- **aliases**: (none)
