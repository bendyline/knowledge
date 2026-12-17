---
id: "ghsa-6jgm-4w45-vh8j"
title: "GHSA-6jgm-4w45-vh8j: Duplicate Advisory: vm2 crypto builtin loads attacker native code through setEngine"
aliases:
  - "GHSA-6jgm-4w45-vh8j"
order: 79739082
ghsa:
  id: "GHSA-6jgm-4w45-vh8j"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:14Z"
  modified: "2026-10-01T15:28:21Z"
  withdrawn: "2026-10-01T15:28:21Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-114"
---

# GHSA-6jgm-4w45-vh8j: Duplicate Advisory: vm2 crypto builtin loads attacker native code through setEngine

> This advisory was withdrawn on 2026-10-01T15:28:21Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-6jgm-4w45-vh8j |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-114](https://cwe.mitre.org/data/definitions/114.html) |
| Published | 2026-09-17T15:32:14Z |
| Modified | 2026-10-01T15:28:21Z |
| Withdrawn | 2026-10-01T15:28:21Z |
| Reviewed by GitHub | 2026-10-01T15:28:21Z |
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

This advisory has been withdrawn because it is a duplicate of GHSA-46pr-c5wc-xffx. This link is maintained to preserve external references.

#### Original Description
vm2 3.11.3 through 3.11.6 exposes the host Node.js crypto module to a NodeVM sandbox when the crypto builtin is allowed. The module is presented via a recursive read-only proxy, but its callable exports still execute with host-process authority. Sandboxed JavaScript can therefore call crypto.setEngine() with a filesystem path to an attacker-supplied native library (for example, one bundled in an untrusted plugin package already written to disk); OpenSSL asks the operating-system dynamic loader to load the file, and the library's constructor executes native code in the host process before engine-symbol validation rejects it. Exploitation requires only the crypto builtin and does not require fs, process, module, child_process, worker_threads, vm, or inspector access, resulting in a sandbox escape and arbitrary native code execution. Fixed in 3.11.7.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-46pr-c5wc-xffx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92939>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-through-3.11.6-native-code-execution-via-crypto-setengine>

## Additional data

- **aliases**: (none)
