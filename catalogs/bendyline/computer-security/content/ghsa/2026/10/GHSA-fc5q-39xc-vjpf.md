---
id: "ghsa-fc5q-39xc-vjpf"
title: "GHSA-fc5q-39xc-vjpf: Withdrawn Advisory: picomatch vulnerable to ReDoS through single-branch repeated extglobs"
aliases:
  - "GHSA-fc5q-39xc-vjpf"
  - "CVE-2026-112366"
order: 79738980
ghsa:
  id: "GHSA-fc5q-39xc-vjpf"
  severity: "HIGH"
  published: "2026-10-19T18:32:12Z"
  modified: "2026-11-19T16:07:39Z"
  withdrawn: "2026-11-18T15:38:56Z"
  ecosystems:
    - "npm"
  packages:
    - "picomatch"
  cwes:
    - "CWE-1333"
---

# GHSA-fc5q-39xc-vjpf: Withdrawn Advisory: picomatch vulnerable to ReDoS through single-branch repeated extglobs

> This advisory was withdrawn on 2026-11-18T15:38:56Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fc5q-39xc-vjpf |
| Aliases | CVE-2026-112366 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-10-19T18:32:12Z |
| Modified | 2026-11-19T16:07:39Z |
| Withdrawn | 2026-11-18T15:38:56Z |
| Reviewed by GitHub | 2026-11-17T15:56:42Z |
| Published by NVD | 2026-10-19T16:17:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | picomatch | introduced 0, last_affected 4.0.7 |  |

## Details

#### Withdrawn Advisory

This advisory has been withdrawn because it is not a security issue. See https://github.com/micromatch/picomatch/pull/235#issuecomment-6315749381 for more information. This link is maintained to preserve external references.

#### Original Description
Picomatch through 4.0.7 contains a regular expression denial of service vulnerability that allows attackers to block the event loop by supplying single-branch repeated extglob patterns. Attackers can provide globs like +(*) or +(*a), which analyzeRepeatedExtglob in lib/parse.js skips, causing exponential backtracking against short crafted strings and denying service to Node.js applications.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-112366>
- WEB: <https://github.com/micromatch/picomatch/pull/194>
- PACKAGE: <https://github.com/micromatch/picomatch>
- WEB: <https://github.com/micromatch/picomatch/blob/4.0.7/lib/parse.js#L287-L307>
- WEB: <https://www.vulncheck.com/advisories/picomatch-through-4.0.7-redos-via-single-branch-repeated-extglob-patterns>
