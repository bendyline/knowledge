---
id: "ghsa-3f84-vwv5-r42g"
title: "GHSA-3f84-vwv5-r42g: Duplicate Advisory: vm2: GHSA-m283-3h24-438v fix bypass leads to host RCE via call/apply indirection"
aliases:
  - "GHSA-3f84-vwv5-r42g"
order: 79739082
ghsa:
  id: "GHSA-3f84-vwv5-r42g"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:30:01Z"
  withdrawn: "2026-10-01T15:30:00Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-94"
---

# GHSA-3f84-vwv5-r42g: Duplicate Advisory: vm2: GHSA-m283-3h24-438v fix bypass leads to host RCE via call/apply indirection

> This advisory was withdrawn on 2026-10-01T15:30:00Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-3f84-vwv5-r42g |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:30:01Z |
| Withdrawn | 2026-10-01T15:30:00Z |
| Reviewed by GitHub | 2026-10-01T15:30:00Z |
| Published by NVD | 2026-09-17T14:17:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | versions 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-647f-g98j-qq25. This link is maintained to preserve external references.

#### Original Description
vm2 3.11.6 is vulnerable to a sandbox escape leading to remote code execution in the host Node.js process. The fix for GHSA-m283-3h24-438v is incomplete: the bridge gate at lib/bridge.js:1624 identity-checks only the direct call target when deciding whether to rebuild/sanitise a rejected host Promise value. Registering the rejection handler through Function.prototype.call or .apply indirection (e.g., p.then.call(p, undefined, cb)) makes the intercepted target host Function.prototype.call, so the sanitiser never runs and the raw host error reaches sandbox code with its own properties intact. If an embedder exposes a host-realm Promise to the sandbox (an async host function bridged via the sandbox option, or a NodeVM external module's async method) and that Promise rejects with an Error carrying a non-primitive own property referencing a host object (for example err.detail = process), untrusted code in the sandbox obtains a fully functional proxy to that host object and can execute arbitrary commands with the privileges of the host process (e.g., e.detail.mainModule.require('child_process').execSync(...)). The direct p.then(undefined, cb), bind, and Reflect.apply forms are correctly sanitised. Fixed in vm2 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-647f-g98j-qq25>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92937>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.6-remote-code-execution-via-promise-call-apply>

## Additional data

- **aliases**: (none)
