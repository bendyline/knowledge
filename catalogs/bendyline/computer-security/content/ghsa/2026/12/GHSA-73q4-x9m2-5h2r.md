---
id: "ghsa-73q4-x9m2-5h2r"
title: "GHSA-73q4-x9m2-5h2r: Duplicate Advisory: Quadratic complexity in selector parsing allows CPU exhaustion"
aliases:
  - "GHSA-73q4-x9m2-5h2r"
order: 79738795
ghsa:
  id: "GHSA-73q4-x9m2-5h2r"
  severity: "HIGH"
  published: "2026-12-04T03:31:01Z"
  modified: "2026-12-22T18:42:33Z"
  withdrawn: "2026-12-22T18:42:32Z"
  ecosystems:
    - "npm"
  packages:
    - "postcss-selector-parser"
  cwes:
    - "CWE-407"
---

# GHSA-73q4-x9m2-5h2r: Duplicate Advisory: Quadratic complexity in selector parsing allows CPU exhaustion

> This advisory was withdrawn on 2026-12-22T18:42:32Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-73q4-x9m2-5h2r |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-04T03:31:01Z |
| Modified | 2026-12-22T18:42:33Z |
| Withdrawn | 2026-12-22T18:42:32Z |
| Reviewed by GitHub | 2026-12-22T18:42:32Z |
| Published by NVD | 2026-12-04T02:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | postcss-selector-parser | introduced 4.0.0-rc.0 | \< 6.1.6 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-67xj-gfww-g738. This link is maintained to preserve external references.

#### Original Description
postcss-selector-parser before 6.1.6 and 7.x before 7.1.8 contains a denial of service vulnerability that allows remote attackers to exhaust CPU through quadratic-time selector parsing in src/parser.js. Attackers can supply tens of kilobytes of crafted selectors exploiting splitWord(), space(), parenthesis handling, or cssesc backslash escaping to block the Node.js event loop for seconds.

## References

- WEB: <https://github.com/postcss/postcss-selector-parser/security/advisories/GHSA-67xj-gfww-g738>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144684>
- WEB: <https://github.com/postcss/postcss-selector-parser/commit/6e311aa71c1eff5423b79ad662b376755cfa4e65>
- WEB: <https://github.com/postcss/postcss-selector-parser/commit/71504d19170efeb57f3693c8dbdb86d8584d6278>
- WEB: <https://github.com/postcss/postcss-selector-parser/blob/7.1.7/src/parser.js#L1005>
- WEB: <https://github.com/postcss/postcss-selector-parser/blob/7.1.7/src/parser.js#L936>
- WEB: <https://github.com/postcss/postcss-selector-parser/releases/tag/6.1.6>
- WEB: <https://github.com/postcss/postcss-selector-parser/releases/tag/7.1.8>
- WEB: <https://www.vulncheck.com/advisories/postcss-selector-parser-before-6.1.6-and-7.1.8-quadratic-time-parsing-denial-of-service>

## Additional data

- **aliases**: (none)
