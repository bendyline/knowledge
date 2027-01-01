---
id: "ghsa-385w-h9pq-mg7q"
title: "GHSA-385w-h9pq-mg7q: Duplicate Advisory: pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store"
aliases:
  - "GHSA-385w-h9pq-mg7q"
order: 79738793
ghsa:
  id: "GHSA-385w-h9pq-mg7q"
  severity: "CRITICAL"
  published: "2026-12-06T03:33:23Z"
  modified: "2026-12-22T18:43:47Z"
  withdrawn: "2026-12-22T18:43:46Z"
  ecosystems:
    - "npm"
  packages:
    - "pnpm"
  cwes:
    - "CWE-22"
---

# GHSA-385w-h9pq-mg7q: Duplicate Advisory: pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store

> This advisory was withdrawn on 2026-12-22T18:43:46Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-385w-h9pq-mg7q |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-06T03:33:23Z |
| Modified | 2026-12-22T18:43:47Z |
| Withdrawn | 2026-12-22T18:43:46Z |
| Reviewed by GitHub | 2026-12-22T18:43:46Z |
| Published by NVD | 2026-12-06T01:18:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | pnpm | introduced 12.0.0 | \< 12.10.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-jg5c-8mvg-5wph. This link is maintained to preserve external references.

#### Original Description
pnpm from 12.0.0 before 12.10.0 contains a path traversal vulnerability that allows malicious dependencies to write files outside the store via a crafted manifest version string. When enable-global-virtual-store is enabled, fresh or resolving installs build slot paths from the unvalidated version, letting attackers overwrite files such as git hooks for code execution.

## References

- WEB: <https://github.com/pnpm/pnpm/security/advisories/GHSA-jg5c-8mvg-5wph>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145650>
- WEB: <https://www.vulncheck.com/advisories/pnpm-from-12.0.0-before-12.10.0-path-traversal-via-global-virtual-store-version>

## Additional data

- **aliases**: (none)
