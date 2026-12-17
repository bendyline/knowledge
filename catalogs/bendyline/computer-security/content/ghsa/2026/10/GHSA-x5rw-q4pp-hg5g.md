---
id: "ghsa-x5rw-q4pp-hg5g"
title: "GHSA-x5rw-q4pp-hg5g: devalue: stringifyAsync can cause an unhandled rejection despite a caught returned promise"
aliases:
  - "GHSA-x5rw-q4pp-hg5g"
order: 79738998
ghsa:
  id: "GHSA-x5rw-q4pp-hg5g"
  severity: "HIGH"
  published: "2026-10-01T15:15:13Z"
  modified: "2026-10-01T15:15:13Z"
  ecosystems:
    - "npm"
  packages:
    - "devalue"
  cwes:
    - "CWE-248"
    - "CWE-755"
---

# GHSA-x5rw-q4pp-hg5g: devalue: stringifyAsync can cause an unhandled rejection despite a caught returned promise

| Field | Value |
| --- | --- |
| Advisory | GHSA-x5rw-q4pp-hg5g |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-755](https://cwe.mitre.org/data/definitions/755.html) |
| Published | 2026-10-01T15:15:13Z |
| Modified | 2026-10-01T15:15:13Z |
| Reviewed by GitHub | 2026-10-01T15:15:13Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | devalue | introduced 5.8.0, fixed 5.9.3 | \<= 5.9.2 |

## Details

When serializing multiple promises, a later promise can reject before an earlier one settles. An internal rejected promise remains unhandled even if the caller catches the returned `stringifyAsync` promise. Under Node's default unhandled-rejection behavior this can terminate the process. Applications whose asynchronous failures/timing can be influenced by requests are potentially exposed.

This is essentially impossible to exploit, and is much more likely to surface as a developer-introduced bug.

## References

- WEB: <https://github.com/sveltejs/devalue/security/advisories/GHSA-x5rw-q4pp-hg5g>
- WEB: <https://github.com/sveltejs/devalue/commit/dae8153e9d7541b975cc4018138d6cebec6c1199>
- PACKAGE: <https://github.com/sveltejs/devalue>
- WEB: <https://github.com/sveltejs/devalue/releases/tag/v5.9.3>

## Additional data

- **aliases**: (none)
