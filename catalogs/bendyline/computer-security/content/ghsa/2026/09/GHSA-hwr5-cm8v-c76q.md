---
id: "ghsa-hwr5-cm8v-c76q"
title: "GHSA-hwr5-cm8v-c76q: Duplicate Advisory: vm2 sandbox escape on Node.js 26 through a stale PromiseThenLookupChain protector"
aliases:
  - "GHSA-hwr5-cm8v-c76q"
order: 79739082
ghsa:
  id: "GHSA-hwr5-cm8v-c76q"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:27:57Z"
  withdrawn: "2026-10-01T15:27:57Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-693"
---

# GHSA-hwr5-cm8v-c76q: Duplicate Advisory: vm2 sandbox escape on Node.js 26 through a stale PromiseThenLookupChain protector

> This advisory was withdrawn on 2026-10-01T15:27:57Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-hwr5-cm8v-c76q |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:27:57Z |
| Withdrawn | 2026-10-01T15:27:57Z |
| Reviewed by GitHub | 2026-10-01T15:27:57Z |
| Published by NVD | 2026-09-17T14:17:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.10.2, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-27g9-p43v-cw3v. This link is maintained to preserve external references.

#### Original Description
vm2 versions 3.10.2 through 3.11.6 contain a sandbox escape vulnerability on Node.js 26 where Promise.prototype.finally() bypasses vm2's wrapper protections due to a stale PromiseThenLookupChain protector in V8 14.6. Attackers can exploit this by creating an async function that returns a Promise with an attacker-controlled constructor Symbol.species, allowing them to reach the host Function constructor and process object for arbitrary code execution.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-27g9-p43v-cw3v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92944>
- WEB: <https://github.com/patriksimek/vm2/commit/4635ddd85839461c8ad791990023a477efefe7bd>
- WEB: <https://github.com/patriksimek/vm2/commit/7b26e81087ec88c287d9a4812f969d412f32774e>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.10.2-through-3.11.6-sandbox-escape-via-promise-protector>

## Additional data

- **aliases**: (none)
