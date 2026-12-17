---
id: "ghsa-mgj2-jqjq-q8gg"
title: "GHSA-mgj2-jqjq-q8gg: Duplicate Advisory: vm2: Host-returned Promise rejection can bypass vm2's unhandled-rejection hardening and terminate the host process"
aliases:
  - "GHSA-mgj2-jqjq-q8gg"
order: 79739082
ghsa:
  id: "GHSA-mgj2-jqjq-q8gg"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:16Z"
  modified: "2026-10-05T22:45:31Z"
  withdrawn: "2026-10-05T22:45:31Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-248"
---

# GHSA-mgj2-jqjq-q8gg: Duplicate Advisory: vm2: Host-returned Promise rejection can bypass vm2's unhandled-rejection hardening and terminate the host process

> This advisory was withdrawn on 2026-10-05T22:45:31Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-mgj2-jqjq-q8gg |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-09-17T15:32:16Z |
| Modified | 2026-10-05T22:45:31Z |
| Withdrawn | 2026-10-05T22:45:31Z |
| Reviewed by GitHub | 2026-10-05T22:45:31Z |
| Published by NVD | 2026-09-17T14:18:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.10.0, last_affected 3.11.7 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-gjq8-xm47-88rc. This link is maintained to preserve external references.

#### Original Description
vm2 is a sandbox library for running untrusted JavaScript in Node.js. In versions >= 3.10.0 and <= 3.11.7, Promises returned from the host realm into the sandbox are not marked as handled at the bridge boundary; only Promises created inside the sandbox are wrapped with a rejection-swallowing handler (lib/setup-sandbox.js), and the bridge only installs host-side rejection sanitizers when sandbox code calls .then/.catch/.finally. As a result, code running in the sandbox can invoke a host function that returns a rejected Promise (for example events.once() exposed via the NodeVM events builtin, or any embedder-provided Promise-returning API) and simply ignore the return value, leaving the host Promise unhandled so that Node.js's default unhandled-rejection behavior terminates the host process. This is an incomplete fix of GHSA-hw58-p9xv-2mjh. The issue is fixed in version 3.11.8.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-gjq8-xm47-88rc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92954>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.10.0-through-3.11.5-denial-of-service-via-host-promise>

## Additional data

- **aliases**: (none)
