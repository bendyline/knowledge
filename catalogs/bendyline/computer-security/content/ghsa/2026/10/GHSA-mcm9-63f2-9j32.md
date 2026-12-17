---
id: "ghsa-mcm9-63f2-9j32"
title: "GHSA-mcm9-63f2-9j32: devalue: Repeated primitive strings cause quadratic expansion in uneval"
aliases:
  - "GHSA-mcm9-63f2-9j32"
order: 79738998
ghsa:
  id: "GHSA-mcm9-63f2-9j32"
  severity: "HIGH"
  published: "2026-10-01T15:17:29Z"
  modified: "2026-10-01T15:17:29Z"
  ecosystems:
    - "npm"
  packages:
    - "devalue"
  cwes:
    - "CWE-400"
    - "CWE-409"
---

# GHSA-mcm9-63f2-9j32: devalue: Repeated primitive strings cause quadratic expansion in uneval

| Field | Value |
| --- | --- |
| Advisory | GHSA-mcm9-63f2-9j32 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-10-01T15:17:29Z |
| Modified | 2026-10-01T15:17:29Z |
| Reviewed by GitHub | 2026-10-01T15:17:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | devalue | introduced 0, fixed 5.9.3 | \<= 5.9.2 |

## Details

Under very constrained circumstances, data that was `parse`d and then passed to `uneval` could turn a small payload into a very large serialized string.

## References

- WEB: <https://github.com/sveltejs/devalue/security/advisories/GHSA-mcm9-63f2-9j32>
- WEB: <https://github.com/sveltejs/devalue/commit/84f6f67999104e36940f744bec0443536de1b463>
- PACKAGE: <https://github.com/sveltejs/devalue>
- WEB: <https://github.com/sveltejs/devalue/releases/tag/v5.9.3>

## Additional data

- **aliases**: (none)
