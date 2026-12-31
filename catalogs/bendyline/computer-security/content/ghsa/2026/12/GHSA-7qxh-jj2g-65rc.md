---
id: "ghsa-7qxh-jj2g-65rc"
title: "GHSA-7qxh-jj2g-65rc: Duplicate Advisory: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()"
aliases:
  - "GHSA-7qxh-jj2g-65rc"
order: 79738795
ghsa:
  id: "GHSA-7qxh-jj2g-65rc"
  severity: "HIGH"
  published: "2026-12-04T18:32:46Z"
  modified: "2026-12-22T18:50:37Z"
  withdrawn: "2026-12-22T18:50:37Z"
  ecosystems:
    - "npm"
  packages:
    - "domutils"
  cwes:
    - "CWE-407"
---

# GHSA-7qxh-jj2g-65rc: Duplicate Advisory: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()

> This advisory was withdrawn on 2026-12-22T18:50:37Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-7qxh-jj2g-65rc |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-04T18:32:46Z |
| Modified | 2026-12-22T18:50:37Z |
| Withdrawn | 2026-12-22T18:50:37Z |
| Reviewed by GitHub | 2026-12-22T18:50:37Z |
| Published by NVD | 2026-12-04T17:19:48Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | domutils | introduced 1.3.0 | \< 4.1.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-42h4-gpjh-8xhf. This link is maintained to preserve external references.

#### Original Description

domutils 1.3.0 before 4.1.0 contains an inefficient algorithm in removeSubsets() that allows remote attackers to cause CPU exhaustion by supplying documents with many nested or sibling nodes. Attackers can submit crafted HTML or XML processed by css-select selectAll() or cheerio find() to block the Node.js event loop for seconds.

## References

- WEB: <https://github.com/fb55/domutils/security/advisories/GHSA-42h4-gpjh-8xhf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145165>
- WEB: <https://github.com/fb55/domutils/commit/2c13c4f8db7838447659608e876099a8d1a28181>
- WEB: <https://github.com/fb55/domutils/commit/2c9cac0f3f6905cd91277b82493f1b13d921a1eb>
- WEB: <https://github.com/fb55/domutils/blob/v4.0.2/src/helpers.ts#L11-L40>
- WEB: <https://github.com/fb55/domutils/releases/tag/v4.1.0>
- WEB: <https://www.vulncheck.com/advisories/domutils-1.3.0-before-4.1.0-denial-of-service-via-removesubsets-inefficient-algorithm>

## Additional data

- **aliases**: (none)
