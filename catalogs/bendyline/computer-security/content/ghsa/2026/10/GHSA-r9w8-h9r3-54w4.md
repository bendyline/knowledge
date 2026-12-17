---
id: "ghsa-r9w8-h9r3-54w4"
title: "GHSA-r9w8-h9r3-54w4: devalue: Custom ArrayBuffer revivers can bypass typed-array allocation validation"
aliases:
  - "GHSA-r9w8-h9r3-54w4"
order: 79738998
ghsa:
  id: "GHSA-r9w8-h9r3-54w4"
  severity: "HIGH"
  published: "2026-10-01T15:15:56Z"
  modified: "2026-10-01T15:15:56Z"
  ecosystems:
    - "npm"
  packages:
    - "devalue"
  cwes:
    - "CWE-789"
    - "CWE-843"
---

# GHSA-r9w8-h9r3-54w4: devalue: Custom ArrayBuffer revivers can bypass typed-array allocation validation

| Field | Value |
| --- | --- |
| Advisory | GHSA-r9w8-h9r3-54w4 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html), [CWE-843](https://cwe.mitre.org/data/definitions/843.html) |
| Published | 2026-10-01T15:15:56Z |
| Modified | 2026-10-01T15:15:56Z |
| Reviewed by GitHub | 2026-10-01T15:15:56Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | devalue | introduced 0, fixed 5.9.3 | \<= 5.9.2 |

## Details

Under very specific circumstances, `parse` could create massive ArrayBuffers with very small input. This required a malformed `ArrayBuffer` custom reviver.

## References

- WEB: <https://github.com/sveltejs/devalue/security/advisories/GHSA-r9w8-h9r3-54w4>
- WEB: <https://github.com/sveltejs/devalue/commit/8f8d78e173f8a00023d009c7677ccc600dee0b99>
- PACKAGE: <https://github.com/sveltejs/devalue>
- WEB: <https://github.com/sveltejs/devalue/releases/tag/v5.9.3>

## Additional data

- **aliases**: (none)
