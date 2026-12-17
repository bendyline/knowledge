---
id: "ghsa-7rr2-8fr3-fjqx"
title: "GHSA-7rr2-8fr3-fjqx: Duplicate Advisory: vm2: Host Promise rejection from an exposed constructor can terminate the vm2 host process"
aliases:
  - "GHSA-7rr2-8fr3-fjqx"
order: 79739072
ghsa:
  id: "GHSA-7rr2-8fr3-fjqx"
  severity: "HIGH"
  published: "2026-09-27T03:31:03Z"
  modified: "2026-10-05T23:19:29Z"
  withdrawn: "2026-10-05T23:19:29Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-248"
---

# GHSA-7rr2-8fr3-fjqx: Duplicate Advisory: vm2: Host Promise rejection from an exposed constructor can terminate the vm2 host process

> This advisory was withdrawn on 2026-10-05T23:19:29Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-7rr2-8fr3-fjqx |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-09-27T03:31:03Z |
| Modified | 2026-10-05T23:19:29Z |
| Withdrawn | 2026-10-05T23:19:29Z |
| Reviewed by GitHub | 2026-10-05T23:19:29Z |
| Published by NVD | 2026-09-27T02:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, fixed 3.12.2 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-2v2p-6j97-cjg9. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.12.2 does not apply host-side Promise rejection handling in the sandbox-to-host construct trap. In BaseHandler, the apply trap calls markHostPromiseHandled() on the returned value, but the adjacent construct path returns the result of Reflect.construct without the same sanitization. If an embedder exposes a constructable host function whose constructor returns a native rejected Promise, an untrusted script executed via VM.run can invoke it with `new` and ignore the result; the rejected host Promise crosses the bridge unhandled and, under Node's strict unhandled-rejection policy, is promoted to an uncaught exception that terminates the host process.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-2v2p-6j97-cjg9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100722>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.12.2-host-process-termination-via-construct-trap>

## Additional data

- **aliases**: (none)
