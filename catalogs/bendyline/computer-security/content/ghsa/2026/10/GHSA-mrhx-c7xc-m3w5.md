---
id: "ghsa-mrhx-c7xc-m3w5"
title: "GHSA-mrhx-c7xc-m3w5: Zod can exhaust memory while validating oversized constrained collections"
aliases:
  - "GHSA-mrhx-c7xc-m3w5"
  - "CVE-2023-54404"
order: 79738998
ghsa:
  id: "GHSA-mrhx-c7xc-m3w5"
  severity: "HIGH"
  published: "2026-10-01T18:32:46Z"
  modified: "2026-10-23T18:26:50Z"
  ecosystems:
    - "npm"
  packages:
    - "zod"
  cwes:
    - "CWE-770"
---

# GHSA-mrhx-c7xc-m3w5: Zod can exhaust memory while validating oversized constrained collections

| Field | Value |
| --- | --- |
| Advisory | GHSA-mrhx-c7xc-m3w5 |
| Aliases | CVE-2023-54404 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-01T18:32:46Z |
| Modified | 2026-10-23T18:26:50Z |
| Reviewed by GitHub | 2026-10-23T18:26:50Z |
| Published by NVD | 2026-10-01T18:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | zod | introduced 0, fixed 4.6.6 |  |

## Details

Zod schema-validation library through 4.6.5 contains an uncontrolled resource consumption vulnerability that allows attackers to exhaust memory by submitting a large array to an application using an array schema without a length constraint. Attackers can exploit the handleArrayResult parse logic in $ZodArray, which accumulates every validation issue for each failing element with no cap or early termination, causing the process to allocate excessive issue objects and crash due to out-of-memory conditions.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2023-54404>
- WEB: <https://github.com/colinhacks/zod/issues/1872>
- WEB: <https://github.com/colinhacks/zod/pull/6475>
- WEB: <https://github.com/colinhacks/zod/pull/6652>
- WEB: <https://github.com/colinhacks/zod/commit/a0ebf970f2d752e5f58527cd2942ff48be4f46bd>
- PACKAGE: <https://github.com/colinhacks/zod>
- WEB: <https://www.vulncheck.com/advisories/zod-uncontrolled-resource-consumption-via-array-validation>
