---
id: "ghsa-457h-p88w-wq8p"
title: "GHSA-457h-p88w-wq8p: Duplicate Advisory: Generated PHP snippets allow code injection through unescaped $ interpolation"
aliases:
  - "GHSA-457h-p88w-wq8p"
order: 79738980
ghsa:
  id: "GHSA-457h-p88w-wq8p"
  severity: "HIGH"
  published: "2026-10-19T18:32:12Z"
  modified: "2026-12-22T18:36:59Z"
  withdrawn: "2026-12-22T18:36:58Z"
  ecosystems:
    - "PyPI"
  packages:
    - "sqlparse"
  cwes:
    - "CWE-94"
---

# GHSA-457h-p88w-wq8p: Duplicate Advisory: Generated PHP snippets allow code injection through unescaped \$ interpolation

> This advisory was withdrawn on 2026-12-22T18:36:58Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-457h-p88w-wq8p |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:L/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-19T18:32:12Z |
| Modified | 2026-12-22T18:36:59Z |
| Withdrawn | 2026-12-22T18:36:58Z |
| Reviewed by GitHub | 2026-12-22T18:36:58Z |
| Published by NVD | 2026-10-19T16:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | sqlparse | introduced 0 | \< 0.6.1 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-xmww-55xg-h3vc. This link is maintained to preserve external references.

#### Original Description
sqlparse through 0.6.0 contains a PHP code injection vulnerability that allows attackers to inject PHP expressions by supplying SQL text containing unescaped dollar signs. Attackers can embed \${expr} or {\${expr}} sequences that OutputPHPFilter places in double-quoted strings, executing arbitrary PHP code when the generated snippet runs.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-112307>
- WEB: <https://github.com/andialbrecht/sqlparse/pull/930>
- WEB: <https://github.com/andialbrecht/sqlparse/blob/0.6.0/sqlparse/filters/output.py>
- WEB: <https://www.vulncheck.com/advisories/sqlparse-through-0.6.0-php-code-injection-via-output-format-php>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/10/20>

## Additional data

- **aliases**: (none)
