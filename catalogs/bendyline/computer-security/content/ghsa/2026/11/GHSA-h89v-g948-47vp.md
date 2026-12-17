---
id: "ghsa-h89v-g948-47vp"
title: "GHSA-h89v-g948-47vp: Moleculer: Unauthenticated Denial of Service via negative length field in the TCP transporter packet parser"
aliases:
  - "GHSA-h89v-g948-47vp"
  - "CVE-2026-97705"
order: 79738890
ghsa:
  id: "GHSA-h89v-g948-47vp"
  severity: "HIGH"
  published: "2026-11-09T22:31:16Z"
  modified: "2026-11-09T22:31:16Z"
  ecosystems:
    - "npm"
  packages:
    - "moleculer"
  cwes:
    - "CWE-835"
---

# GHSA-h89v-g948-47vp: Moleculer: Unauthenticated Denial of Service via negative length field in the TCP transporter packet parser

| Field | Value |
| --- | --- |
| Advisory | GHSA-h89v-g948-47vp |
| Aliases | CVE-2026-97705 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-11-09T22:31:16Z |
| Modified | 2026-11-09T22:31:16Z |
| Reviewed by GitHub | 2026-11-09T22:31:16Z |
| Published by NVD | 2026-11-04T20:19:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | moleculer | introduced 0.15.0-beta1, fixed 0.15.2 |  |
| npm | moleculer | introduced 0, fixed 0.14.36 |  |

## Details

##### Summary

The TCP transporter's packet parser (`src/transporters/tcp/parser.js`) reads the packet length field with `Buffer.prototype.readInt32BE`, a signed read. A crafted packet whose length field has the sign bit set yields a negative `length`. The parser then advances past the parsed message with `packet = packet.slice(length)`, but `Buffer.prototype.slice` clamps an out-of-range negative start index to `0`, so the buffer is returned unchanged. The `while (packet.length > 0)` loop condition therefore never becomes false, producing an infinite synchronous loop that blocks the Node.js event loop indefinitely.

##### Impact

Any Moleculer node using the TCP transporter can be rendered completely unresponsive by an unauthenticated remote peer sending a single ~10-byte crafted TCP packet, before any protocol handshake or authentication takes place. `TcpReader.onTcpClientConnected` pipes each accepted socket's bytes straight into a fresh `Parser` instance (`socket.pipe(parser)`) with no handshake, so the code path is reachable by any peer able to reach the transporter's listening port. Because Node.js is single-threaded, the hang blocks the entire event loop of the process, taking down every service hosted in it until it is forcibly restarted. TCP transporter endpoints are frequently auto-discovered via UDP broadcast, so any host on the same network segment can reach the port.

Neither the CRC check nor `maxPacketSize` mitigate the issue: the CRC bytes are fully attacker-computable, and `maxPacketSize` bounds the received buffer size, not the value of the length field.

##### Affected component

`Parser._write` in `src/transporters/tcp/parser.js`.

##### Patch

The fix validates that the decoded length is at least the 6-byte header size before processing, rejecting negative and undersized values (which would otherwise fail to shrink the buffer) with an error on the write callback instead of looping.

##### Credit

Reported by xor4xor via the Tidelift security program.

## References

- WEB: <https://github.com/moleculerjs/moleculer/security/advisories/GHSA-h89v-g948-47vp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-97705>
- WEB: <https://github.com/moleculerjs/moleculer/commit/168ecbdc245c9a9d1dc4ef9b8a81dbae38ee3063>
- WEB: <https://github.com/moleculerjs/moleculer/commit/914074e502ae403a0338ad168b45b16d6bcc3e44>
- PACKAGE: <https://github.com/moleculerjs/moleculer>
- WEB: <https://github.com/moleculerjs/moleculer/releases/tag/v0.14.36>
- WEB: <https://github.com/moleculerjs/moleculer/releases/tag/v0.15.2>
