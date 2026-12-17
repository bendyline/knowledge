---
id: "ghsa-667v-p4hv-c6vx"
title: "GHSA-667v-p4hv-c6vx: Duplicate Advisory: tedious: Infinite Loop in OutgoingMessageStream via ENVCHANGE PACKET_SIZE"
aliases:
  - "GHSA-667v-p4hv-c6vx"
order: 79738788
ghsa:
  id: "GHSA-667v-p4hv-c6vx"
  severity: "HIGH"
  published: "2026-12-11T21:32:53Z"
  modified: "2026-12-14T22:06:03Z"
  withdrawn: "2026-12-14T22:06:02Z"
  ecosystems:
    - "npm"
  packages:
    - "tedious"
  cwes:
    - "CWE-835"
---

# GHSA-667v-p4hv-c6vx: Duplicate Advisory: tedious: Infinite Loop in OutgoingMessageStream via ENVCHANGE PACKET_SIZE

> This advisory was withdrawn on 2026-12-14T22:06:02Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-667v-p4hv-c6vx |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-12-11T21:32:53Z |
| Modified | 2026-12-14T22:06:03Z |
| Withdrawn | 2026-12-14T22:06:02Z |
| Reviewed by GitHub | 2026-12-14T22:06:02Z |
| Published by NVD | 2026-12-11T21:20:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tedious | introduced 0, last_affected 20.4.0 |  |

## Details

##### Duplicate Advisory
This advisory has been withdrawn because it is a duplicate of GHSA-2mw9-3rwf-qwcg. This link is maintained to preserve external references.

##### Original Description
tedious from 0.0.5 before 20.4.1 contains an infinite loop vulnerability that allows malicious servers to hang clients by sending an unvalidated ENVCHANGE PACKET_SIZE token. Attackers impersonating a SQL Server can send a packet size of 8 or less during login, so the loop in OutgoingMessageStream._write() never ends. This blocks the Node.js event loop or exhausts the heap, denying service to the client process.

## References

- WEB: <https://github.com/tediousjs/tedious/security/advisories/GHSA-2mw9-3rwf-qwcg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150442>
- WEB: <https://github.com/tediousjs/tedious/commit/4bbdac8934156cc974d7685609b499ef0e5676a5>
- WEB: <https://github.com/tediousjs/tedious/blob/v20.4.0/src/outgoing-message-stream.ts#L29-L43>
- WEB: <https://github.com/tediousjs/tedious/releases/tag/v20.4.1>
- WEB: <https://www.vulncheck.com/advisories/tedious-from-0.0.5-before-20.4.1-infinite-loop-via-envchange-packet-size>

## Additional data

- **aliases**: (none)
