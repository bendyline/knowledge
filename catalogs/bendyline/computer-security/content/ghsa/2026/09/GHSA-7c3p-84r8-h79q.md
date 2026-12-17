---
id: "ghsa-7c3p-84r8-h79q"
title: "GHSA-7c3p-84r8-h79q: Duplicate Advisory: vm2: NodeVM builtin denylist bypass via fs/promises despite -fs, allowing host filesystem writes"
aliases:
  - "GHSA-7c3p-84r8-h79q"
order: 79739082
ghsa:
  id: "GHSA-7c3p-84r8-h79q"
  severity: "HIGH"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-01T15:36:33Z"
  withdrawn: "2026-10-01T15:36:33Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-269"
---

# GHSA-7c3p-84r8-h79q: Duplicate Advisory: vm2: NodeVM builtin denylist bypass via fs/promises despite -fs, allowing host filesystem writes

> This advisory was withdrawn on 2026-10-01T15:36:33Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-7c3p-84r8-h79q |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:L/SC:N/SI:H/SA:L/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-01T15:36:33Z |
| Withdrawn | 2026-10-01T15:36:33Z |
| Reviewed by GitHub | 2026-10-01T15:36:33Z |
| Published by NVD | 2026-09-17T14:18:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-6rh5-qq4q-97xh. This link is maintained to preserve external references.

#### Original Description
vm2 through 3.11.6 contains a builtin-module denylist bypass in NodeVM. When the embedder uses the builtin wildcard together with negative entries (e.g. require: { builtin: ['*', '-fs', '-child_process'] }), negative entries are matched by exact module name in lib/builtin.js, so -fs removes only the builtin named fs and does not remove builtin subpaths such as fs/promises. Sandboxed code can therefore call require('fs/promises') or require('node\:fs/promises') and reach the promise-based filesystem API despite fs being denied; node: prefix handling is likewise inconsistent (a -node\:fs/promises entry does not block require('fs/promises')). Host file creation and writing were confirmed via fsp.writeFile(), and other fs/promises operations (cp, mkdir, rename, rm, rmdir, truncate, read operations, etc.) are also reachable. This issue is fixed in vm2 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-6rh5-qq4q-97xh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92958>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.7-denylist-bypass-via-fs-promises>

## Additional data

- **aliases**: (none)
