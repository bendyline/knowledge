---
id: "ghsa-9fxx-mv6c-j5xp"
title: "GHSA-9fxx-mv6c-j5xp: Duplicate Advisory: NodeVM nesting guard accepts array-shaped require and permits host RCE"
aliases:
  - "GHSA-9fxx-mv6c-j5xp"
order: 79739082
ghsa:
  id: "GHSA-9fxx-mv6c-j5xp"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:32:41Z"
  withdrawn: "2026-10-01T15:32:41Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-913"
---

# GHSA-9fxx-mv6c-j5xp: Duplicate Advisory: NodeVM nesting guard accepts array-shaped require and permits host RCE

> This advisory was withdrawn on 2026-10-01T15:32:41Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-9fxx-mv6c-j5xp |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-913](https://cwe.mitre.org/data/definitions/913.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:32:41Z |
| Withdrawn | 2026-10-01T15:32:41Z |
| Reviewed by GitHub | 2026-10-01T15:32:41Z |
| Published by NVD | 2026-09-17T14:17:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.4, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-8hr7-r645-pc6w. This link is maintained to preserve external references.

#### Original Description
vm2 is a sandbox for running untrusted Node.js code. In versions >= 3.11.4 and <= 3.11.6, the NodeVM constructor computes `hasRealRequireConfig` with `typeof requireOpts === 'object' && requireOpts !== null`, so an array-shaped `require` value (for example `require: []`) satisfies the guard that is meant to reject nesting without an explicit require configuration. `makeResolverFromLegacyOptions()` then destructures the array into undefined option fields and returns a resolver containing only `NESTING_OVERRIDE.vm2`. As a result, an attacker who can supply JavaScript executed by a NodeVM configured with truthy `nesting` and an array-shaped `require` (e.g. `new NodeVM({nesting: true, require: []})`) can require the host `vm2` module, create an inner NodeVM with an attacker-chosen builtin allowlist (such as `child_process`), and execute arbitrary commands with the privileges of the host Node.js process, escaping the sandbox. Outer builtin restrictions do not constrain the attacker-created inner NodeVM. This issue is fixed in vm2 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-8hr7-r645-pc6w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92935>
- WEB: <https://github.com/patriksimek/vm2/commit/54b54b74a382577f0bcd0538c5bf99acdcd7f53b>
- WEB: <https://www.vulncheck.com/advisories/vm2-nodevm-remote-code-execution-via-array-shaped-require>

## Additional data

- **aliases**: (none)
