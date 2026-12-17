---
id: "ghsa-rxmq-gmrf-5fpx"
title: "GHSA-rxmq-gmrf-5fpx: Duplicate Advisory: Unbounded array index in field names causes event loop DoS"
aliases:
  - "GHSA-rxmq-gmrf-5fpx"
order: 79738788
ghsa:
  id: "GHSA-rxmq-gmrf-5fpx"
  severity: "HIGH"
  published: "2026-12-11T21:32:55Z"
  modified: "2026-12-14T18:00:25Z"
  withdrawn: "2026-12-14T18:00:25Z"
  ecosystems:
    - "npm"
  packages:
    - "parse-nested-form-data"
  cwes:
    - "CWE-407"
---

# GHSA-rxmq-gmrf-5fpx: Duplicate Advisory: Unbounded array index in field names causes event loop DoS

> This advisory was withdrawn on 2026-12-14T18:00:25Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-rxmq-gmrf-5fpx |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-11T21:32:55Z |
| Modified | 2026-12-14T18:00:25Z |
| Withdrawn | 2026-12-14T18:00:25Z |
| Reviewed by GitHub | 2026-12-14T18:00:25Z |
| Published by NVD | 2026-12-11T21:20:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | parse-nested-form-data | introduced 0, fixed 1.1.0 | \<= 1.0.1 |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-27g4-8gfp-mm2j. This link is maintained to preserve external references.

##### Original Description
parse-nested-form-data from 1.0.0 before 1.1.0 contains an inefficient algorithmic complexity vulnerability in parseFormData that allows unauthenticated remote attackers to block the Node.js event loop. Attackers can submit a form field name with a large array index, forcing sparse array compaction via flat and splice to stall the server and deny service.

## References

- WEB: <https://github.com/milamer/parse-nested-form-data/security/advisories/GHSA-27g4-8gfp-mm2j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150447>
- WEB: <https://github.com/milamer/parse-nested-form-data/commit/cd88e9e2f8ff087b6aff85904a581363fcc08834>
- WEB: <https://github.com/milamer/parse-nested-form-data/blob/v1.0.1/src/index.ts#L527-L531>
- WEB: <https://github.com/milamer/parse-nested-form-data/releases/tag/v1.1.0>
- WEB: <https://www.vulncheck.com/advisories/parse-nested-form-data-from-1.0.0-before-1.1.0-inefficient-algorithmic-complexity-via-parseformdata>

## Additional data

- **aliases**: (none)
