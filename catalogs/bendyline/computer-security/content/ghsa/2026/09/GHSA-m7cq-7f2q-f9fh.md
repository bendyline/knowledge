---
id: "ghsa-m7cq-7f2q-f9fh"
title: "GHSA-m7cq-7f2q-f9fh: Duplicate Advisory: vm2 3.11.6 allows a sandboxed plugin to execute native code through `node:sqlite`"
aliases:
  - "GHSA-m7cq-7f2q-f9fh"
order: 79739082
ghsa:
  id: "GHSA-m7cq-7f2q-f9fh"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:28:54Z"
  withdrawn: "2026-10-01T15:28:54Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-693"
---

# GHSA-m7cq-7f2q-f9fh: Duplicate Advisory: vm2 3.11.6 allows a sandboxed plugin to execute native code through \`node\:sqlite\`

> This advisory was withdrawn on 2026-10-01T15:28:54Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-m7cq-7f2q-f9fh |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:28:54Z |
| Withdrawn | 2026-10-01T15:28:54Z |
| Reviewed by GitHub | 2026-10-01T15:28:54Z |
| Published by NVD | 2026-09-17T14:17:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.3, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-6w8r-xxw2-g3hx. This link is maintained to preserve external references.

#### Original Description
vm2 versions 3.11.3 through 3.11.6 expose Node.js's host node\:sqlite module to code running in NodeVM when that builtin is permitted, either explicitly or through builtin: ['*']. The module is wrapped with vm.readonly(), which prevents property assignment but leaves host-authority callables reachable; in addition, the resolver treats any request starting with 'node:' as a core-module request and the runtime strips only one 'node:' prefix, so a sandbox request for 'node\:node\:sqlite' resolves to the configured node\:sqlite entry. Sandboxed code can therefore create an in-memory DatabaseSync with extension loading enabled and call DatabaseSync.loadExtension() on a native library bundled in the untrusted plugin package (path derived from __dirname). SQLite loads the library into the Node.js host process and invokes its native entry point, giving the sandboxed plugin arbitrary native code execution outside the sandbox with the host process's privileges. The issue is fixed in vm2 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-6w8r-xxw2-g3hx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92938>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-through-3.11.6-remote-code-execution-via-node-sqlite>

## Additional data

- **aliases**: (none)
