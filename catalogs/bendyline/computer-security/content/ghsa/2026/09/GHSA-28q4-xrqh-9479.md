---
id: "ghsa-28q4-xrqh-9479"
title: "GHSA-28q4-xrqh-9479: Duplicate Advisory: vm2: NodeVM node:-prefixed negative builtin deny bypass exposes child_process"
aliases:
  - "GHSA-28q4-xrqh-9479"
order: 79739082
ghsa:
  id: "GHSA-28q4-xrqh-9479"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-01T15:35:49Z"
  withdrawn: "2026-10-01T15:35:49Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-269"
---

# GHSA-28q4-xrqh-9479: Duplicate Advisory: vm2: NodeVM node:-prefixed negative builtin deny bypass exposes child_process

> This advisory was withdrawn on 2026-10-01T15:35:49Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-28q4-xrqh-9479 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-01T15:35:49Z |
| Withdrawn | 2026-10-01T15:35:49Z |
| Reviewed by GitHub | 2026-10-01T15:35:49Z |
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

This advisory has been withdrawn because it is a duplicate of GHSA-8686-vhfx-7r3j. This link is maintained to preserve external references.

#### Original Description
vm2 through 3.11.6 does not normalize `node:`-prefixed builtin specifiers when evaluating user-supplied negative (deny) entries in a NodeVM wildcard require policy. Although NodeVM strips the `node:` prefix during require() resolution, negative wildcard entries are matched by exact string comparison against the canonical builtin names, so a policy such as `new NodeVM({ require: { builtin: ['*', '-node:child_process'] } })` fails to deny the canonical `child_process` module. Sandboxed code can therefore obtain the host `child_process` builtin via `require('child_process')` or `require('node:child_process')`, gaining references to process-spawning APIs such as execSync and spawn, which is equivalent to host command-execution capability for untrusted sandbox code. Fixed in vm2 3.11.7. (Suggested title: "vm2 before 3.11.7: NodeVM builtin deny-list bypass via node:-prefixed specifiers exposes child_process")

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-8686-vhfx-7r3j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92957>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.7-authentication-bypass-via-node-prefix>

## Additional data

- **aliases**: (none)
