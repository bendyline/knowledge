---
id: "ghsa-cf2h-pxjq-68xw"
title: "GHSA-cf2h-pxjq-68xw: minimatch: Quadratic compile time for long wildcard patterns (regression in 11.0.0 `mergeRows`)"
aliases:
  - "GHSA-cf2h-pxjq-68xw"
  - "CVE-2026-140008"
order: 79738798
ghsa:
  id: "GHSA-cf2h-pxjq-68xw"
  severity: "HIGH"
  published: "2026-12-01T18:00:15Z"
  modified: "2026-12-01T18:00:15Z"
  ecosystems:
    - "npm"
  packages:
    - "minimatch"
  cwes:
    - "CWE-407"
---

# GHSA-cf2h-pxjq-68xw: minimatch: Quadratic compile time for long wildcard patterns (regression in 11.0.0 \`mergeRows\`)

| Field | Value |
| --- | --- |
| Advisory | GHSA-cf2h-pxjq-68xw |
| Aliases | CVE-2026-140008 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-01T18:00:15Z |
| Modified | 2026-12-01T18:00:15Z |
| Reviewed by GitHub | 2026-12-01T18:00:15Z |
| Published by NVD | 2026-11-30T22:17:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | minimatch | introduced 11.0.0, fixed 11.0.7 | \<= 11.0.6 |

## Details

**Summary.** `mergeRows()` (`src/index.ts` ~813-852, introduced in 2e1d896) iterates every part position and, for each row with a wildcard there, copies and joins the whole row to build a Map key. For a pattern made of many wildcard-only path parts this is quadratic in the number of parts, even with a single row. It runs in `new Minimatch`, so any uncached pattern pays it.

**Measured** on 11.0.6 with a pattern of `*` parts joined by `/`: 1000 parts 22 ms, 2000 parts 72 ms, 4000 parts 190 ms, 8000 parts 805 ms (about 4× per doubling). Extrapolated to the 64 KB pattern limit (~32,000 parts), one compile blocks for roughly 13 s. A leading brace group of distinct words multiplies the rows and the cost.

**Suggested fix.** Build merge keys incrementally (or hash per position) instead of joining the full row at each position, or skip merging when there is only one row; and count the work against `braceExpandMax` or a new limit.

## References

- WEB: <https://github.com/isaacs/minimatch/security/advisories/GHSA-cf2h-pxjq-68xw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140008>
- WEB: <https://github.com/isaacs/minimatch/commit/8a26917fa43e2b865dd6017f7acf6ac2fd5190cd>
- PACKAGE: <https://github.com/isaacs/minimatch>
