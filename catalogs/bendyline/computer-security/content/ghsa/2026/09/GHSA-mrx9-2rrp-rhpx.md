---
id: "ghsa-mrx9-2rrp-rhpx"
title: "GHSA-mrx9-2rrp-rhpx: Duplicate Advisory: joi: Quadratic regular-expression backtracking in `Joi.string().isoDate()`"
aliases:
  - "GHSA-mrx9-2rrp-rhpx"
order: 79739082
ghsa:
  id: "GHSA-mrx9-2rrp-rhpx"
  severity: "HIGH"
  published: "2026-09-17T00:31:27Z"
  modified: "2026-10-05T23:30:50Z"
  withdrawn: "2026-10-05T23:30:50Z"
  ecosystems:
    - "npm"
  packages:
    - "joi"
  cwes:
    - "CWE-1333"
---

# GHSA-mrx9-2rrp-rhpx: Duplicate Advisory: joi: Quadratic regular-expression backtracking in \`Joi.string().isoDate()\`

> This advisory was withdrawn on 2026-10-05T23:30:50Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-mrx9-2rrp-rhpx |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-09-17T00:31:27Z |
| Modified | 2026-10-05T23:30:50Z |
| Withdrawn | 2026-10-05T23:30:50Z |
| Reviewed by GitHub | 2026-10-05T23:30:50Z |
| Published by NVD | 2026-09-16T22:18:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | joi | introduced 18.0.0 | \< 18.2.6 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-6h2x-m376-mqjq. This link is maintained to preserve external references.

#### Original Description
joi (npm package `joi`, hapi.js) versions >=17.2.0 <17.13.7 and >=18.0.0 <18.2.6 are vulnerable to regular expression denial of service in the `Joi.string().isoDate()` validation rule. One of the regular expressions the rule applies to the input is unanchored, so a valid ISO date followed by a long run of fractional-second digits causes the regex engine to restart its search from every position in the string, yielding time proportional to the square of the input length (about 1.4 s for 64 KB of digits and about 22 s for 256 KB). A remote attacker who can supply a string to an isoDate validation can stall the application with a single request. Fixed in 17.13.7 and 18.2.6; as a workaround, cap the length of the string before it reaches joi.

## References

- WEB: <https://github.com/hapijs/joi/security/advisories/GHSA-6h2x-m376-mqjq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92599>
- WEB: <https://www.vulncheck.com/advisories/joi-before-17.13.7-and-18.2.6-redos-via-isodate>

## Additional data

- **aliases**: (none)
