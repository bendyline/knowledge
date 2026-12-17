---
id: "ghsa-6h2x-m376-mqjq"
title: "GHSA-6h2x-m376-mqjq: joi: Quadratic regular-expression backtracking in `Joi.string().isoDate()`"
aliases:
  - "GHSA-6h2x-m376-mqjq"
  - "CVE-2026-92599"
order: 79739070
ghsa:
  id: "GHSA-6h2x-m376-mqjq"
  severity: "HIGH"
  published: "2026-09-29T18:07:42Z"
  modified: "2026-10-05T23:31:10Z"
  ecosystems:
    - "npm"
  packages:
    - "joi"
  cwes:
    - "CWE-1333"
---

# GHSA-6h2x-m376-mqjq: joi: Quadratic regular-expression backtracking in \`Joi.string().isoDate()\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-6h2x-m376-mqjq |
| Aliases | CVE-2026-92599 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-09-29T18:07:42Z |
| Modified | 2026-10-05T23:31:10Z |
| Reviewed by GitHub | 2026-09-29T18:07:42Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | joi | introduced 17.2.0, fixed 17.13.7 |  |
| npm | joi | introduced 18.0.0, fixed 18.2.6 |  |

## Details

##### Impact
Any application that validates a user-supplied string with `Joi.string().isoDate()` can be stalled by a single request. One of the regular expressions the rule runs over the input was unanchored, so a valid ISO date followed by a long run of fractional-second digits made the regex engine restart its search from every position in the string, costing time proportional to the square of the input length. 64 KB of digits costs about 1.4 s and 256 KB about 22 s.

##### Patches
Upgrade to version 17.13.7 or 18.2.6 depending on your current major version.

##### Workarounds
None except capping the length of the string before it reaches joi.

## References

- WEB: <https://github.com/hapijs/joi/security/advisories/GHSA-6h2x-m376-mqjq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92599>
- WEB: <https://github.com/hapijs/joi/pull/3143>
- WEB: <https://github.com/hapijs/joi/pull/3145>
- WEB: <https://github.com/hapijs/joi/commit/115e7b58d5eaaecc5e9b7093d41899ad6fb053ec>
- WEB: <https://github.com/hapijs/joi/commit/e70df424c367f2976db63b089504413744a21245>
- PACKAGE: <https://github.com/hapijs/joi>
- WEB: <https://www.vulncheck.com/advisories/joi-before-17.13.7-and-18.2.6-redos-via-isodate>
