---
id: "ghsa-fx9j-5664-pqx4"
title: "GHSA-fx9j-5664-pqx4: Duplicate Advisory: SQL injection in mysql2 under the server's NO_BACKSLASH_ESCAPES SQL mode"
aliases:
  - "GHSA-fx9j-5664-pqx4"
order: 79738869
ghsa:
  id: "GHSA-fx9j-5664-pqx4"
  severity: "CRITICAL"
  published: "2026-11-30T18:32:20Z"
  modified: "2026-12-21T19:32:02Z"
  withdrawn: "2026-12-21T19:32:01Z"
  ecosystems:
    - "npm"
  packages:
    - "mysql2"
  cwes:
    - "CWE-89"
---

# GHSA-fx9j-5664-pqx4: Duplicate Advisory: SQL injection in mysql2 under the server's NO_BACKSLASH_ESCAPES SQL mode

> This advisory was withdrawn on 2026-12-21T19:32:01Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fx9j-5664-pqx4 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-11-30T18:32:20Z |
| Modified | 2026-12-21T19:32:02Z |
| Withdrawn | 2026-12-21T19:32:01Z |
| Reviewed by GitHub | 2026-12-21T19:32:01Z |
| Published by NVD | 2026-11-30T17:18:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mysql2 | introduced 0, last_affected 3.24.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-f763-mv98-7rv9. This link is maintained to preserve external references.

#### Original Description
mysql2 before 3.25.0 contains an sql injection vulnerability in Connection.format() and Connection.escape() because quotes are always backslash-escaped regardless of session SQL mode. When NO_BACKSLASH_ESCAPES is enabled, attackers can pass crafted values through ? placeholders in connection.query() to close string literals and append SQL, disclosing or modifying data.

## References

- WEB: <https://github.com/sidorares/node-mysql2/security/advisories/GHSA-f763-mv98-7rv9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139877>
- WEB: <https://github.com/sidorares/node-mysql2/commit/ef0dfa494a4fd30d82fa8ce5af3d2e46049d85ea>
- WEB: <https://github.com/sidorares/node-mysql2/blob/v3.24.6/lib/base/connection.js#L648-L675>
- WEB: <https://github.com/sidorares/node-mysql2/releases/tag/v3.25.0>
- WEB: <https://www.vulncheck.com/advisories/mysql2-before-3.25.0-sql-injection-via-placeholder-escaping-under-no-backslash-escapes>

## Additional data

- **aliases**: (none)
