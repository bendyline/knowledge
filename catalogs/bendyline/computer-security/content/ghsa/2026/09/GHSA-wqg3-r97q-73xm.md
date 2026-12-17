---
id: "ghsa-wqg3-r97q-73xm"
title: "GHSA-wqg3-r97q-73xm: Duplicate Advisory: NodeVM builtin allowlist bypass via node:test.run() execArgv allows sandbox escape"
aliases:
  - "GHSA-wqg3-r97q-73xm"
order: 79739082
ghsa:
  id: "GHSA-wqg3-r97q-73xm"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:15Z"
  modified: "2026-10-01T15:41:04Z"
  withdrawn: "2026-10-01T15:41:04Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-693"
---

# GHSA-wqg3-r97q-73xm: Duplicate Advisory: NodeVM builtin allowlist bypass via node\:test.run() execArgv allows sandbox escape

> This advisory was withdrawn on 2026-10-01T15:41:04Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wqg3-r97q-73xm |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-17T15:32:15Z |
| Modified | 2026-10-01T15:41:04Z |
| Withdrawn | 2026-10-01T15:41:04Z |
| Reviewed by GitHub | 2026-10-01T15:41:04Z |
| Published by NVD | 2026-09-17T14:18:00Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.9.6, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-qhwx-74w5-xhxq. This link is maintained to preserve external references.

#### Original Description
vm2 versions >= 3.9.6 and <= 3.11.6 are affected by a NodeVM builtin allowlist bypass that permits a sandbox escape on Node.js 24 and newer when the embedder explicitly allows the node\:test builtin (e.g. require: { builtin: ['node\:test'] }). On Node.js 24+, module.builtinModules exposes the scheme-only key node\:test, which is not covered by vm2's family-based DANGEROUS_BUILTINS protection, so it is stored in the generic host-passthrough loader. Because requireImpl() in lib/setup-node-sandbox.js strips a single 'node:' prefix before the builtin lookup, sandbox code calling require('node\:node\:test') resolves to the stored node\:test key and receives a readonly proxy to the host module. Calls to node\:test.run() are forwarded to the host implementation, which spawns a separate Node process for process-isolated test execution and passes through attacker-controlled execArgv values; supplying --eval=<JavaScript> therefore executes arbitrary JavaScript in an unrestricted host Node process outside the NodeVM sandbox. Fixed in vm2 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-qhwx-74w5-xhxq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92948>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.9.6-through-3.11.5-sandbox-escape-via-node-test>

## Additional data

- **aliases**: (none)
