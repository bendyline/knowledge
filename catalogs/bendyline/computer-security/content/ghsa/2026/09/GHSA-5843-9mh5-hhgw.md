---
id: "ghsa-5843-9mh5-hhgw"
title: "GHSA-5843-9mh5-hhgw: Duplicate Advisory: vm2 exposes host HTTPS credentials and TLS traffic through globalAgent"
aliases:
  - "GHSA-5843-9mh5-hhgw"
order: 79739082
ghsa:
  id: "GHSA-5843-9mh5-hhgw"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:38:02Z"
  withdrawn: "2026-10-01T15:38:02Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-668"
---

# GHSA-5843-9mh5-hhgw: Duplicate Advisory: vm2 exposes host HTTPS credentials and TLS traffic through globalAgent

> This advisory was withdrawn on 2026-10-01T15:38:02Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-5843-9mh5-hhgw |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:L/SC:H/SI:H/SA:L/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-668](https://cwe.mitre.org/data/definitions/668.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:38:02Z |
| Withdrawn | 2026-10-01T15:38:02Z |
| Reviewed by GitHub | 2026-10-01T15:38:02Z |
| Published by NVD | 2026-09-17T14:17:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.3, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-h85j-hv3c-qfgq. This link is maintained to preserve external references.

#### Original Description
vm2 versions 3.11.3 through 3.11.6 expose the host process's real https.globalAgent to sandboxed code when a NodeVM is explicitly configured to allow require('https'). The builtin loader wraps host modules in a read-only proxy, but method calls such as Agent.prototype.on() are forwarded to the underlying host object, so sandbox code can register a listener for the agent's 'free' event. When an unrelated host HTTPS request releases a pooled connection, the listener receives the live host request options and the host TLSSocket, allowing sandboxed code to read the host's Authorization header and private destination host/port, attach a data listener to the released socket and read subsequent host response bodies in plaintext, and issue attacker-chosen authenticated requests using the stolen credentials. The issue is fixed in 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-h85j-hv3c-qfgq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92940>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-through-3.11.6-https-credential-exposure-via-globalagent>

## Additional data

- **aliases**: (none)
