---
id: "ghsa-2mw9-3rwf-qwcg"
title: "GHSA-2mw9-3rwf-qwcg: tedious: Infinite Loop in OutgoingMessageStream via ENVCHANGE PACKET_SIZE"
aliases:
  - "GHSA-2mw9-3rwf-qwcg"
  - "CVE-2026-150442"
order: 79738785
ghsa:
  id: "GHSA-2mw9-3rwf-qwcg"
  severity: "HIGH"
  published: "2026-12-14T22:07:23Z"
  modified: "2026-12-14T22:07:24Z"
  ecosystems:
    - "npm"
  packages:
    - "tedious"
  cwes:
    - "CWE-1284"
---

# GHSA-2mw9-3rwf-qwcg: tedious: Infinite Loop in OutgoingMessageStream via ENVCHANGE PACKET_SIZE

| Field | Value |
| --- | --- |
| Advisory | GHSA-2mw9-3rwf-qwcg |
| Aliases | CVE-2026-150442 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html) |
| Published | 2026-12-14T22:07:23Z |
| Modified | 2026-12-14T22:07:24Z |
| Reviewed by GitHub | 2026-12-14T22:07:23Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tedious | introduced 0, fixed 20.4.1 | \<= 20.4.0 |

## Details

##### Summary

The client accepts a server-sent ENVCHANGE PACKET_SIZE value without validating it. `OutgoingMessageStream._write()` computes the payload length as `packetSize - 8`. With a packet size of 8 the length is 0, so `slice(0, 0)` and `consume(0)` never shrink the buffer and the `while` loop never ends; it runs synchronously, blocking the Node.js event loop while pushing packets and growing the heap. Negative values make the length negative, which also keeps the loop condition true.

##### Details

- `src/token/env-change-token-parser.ts:85-86`: the server-sent PACKET_SIZE value is `parseInt`ed with no bounds check
- `src/token/handler.ts:399` (`Login7TokenHandler`, during login) and `:461` (`RequestTokenHandler`): pass it to `messageIo.packetSize()`
- `src/message-io.ts:58`: assigns it to `outgoingMessageStream.packetSize` unchecked
- `src/outgoing-message-stream.ts:30-41`: `_write()` splits outgoing data into packets of `packetSize - HEADER_LENGTH` bytes

##### Proof of concept

1. Run a fake TDS server over loopback that sends an ENVCHANGE PACKET_SIZE token with a value of 8 or less during login.
2. Connect to it with the unmodified tedious 20.3.8 npm package and send a request.
3. The client spins forever in OutgoingMessageStream or exhausts the heap, and the Node.js process stops serving.

##### Impact

A malicious SQL Server, or an attacker who can impersonate one, can hang or crash any Node.js process that connects to it with tedious. The token is accepted during login, before authentication completes. Because the loop blocks the event loop, the whole process and every other connection and request it serves are affected, not only the malicious connection. Impersonation by a network attacker requires encryption to be off or certificate validation to be disabled (`trustServerCertificate`).


##### Patches

Fixed in **tedious 20.4.1**. tedious now rejects packet sizes outside the 512–32767 range allowed by the TDS protocol. An invalid value fails the login or the current request, closes the connection, and is never used.

- Fix: https://github.com/tediousjs/tedious/pull/1852 (commit https://github.com/tediousjs/tedious/commit/4bbdac8934156cc974d7685609b499ef0e5676a5)
- Release: https://github.com/tediousjs/tedious/releases/tag/v20.4.1

##### Workarounds

Upgrade to 20.4.1. If you can't upgrade right away, connect only to trusted servers with `encrypt: true` (or `strict`) and certificate validation on (`trustServerCertificate: false`), so a network attacker can't impersonate the server.

## References

- WEB: <https://github.com/tediousjs/tedious/security/advisories/GHSA-2mw9-3rwf-qwcg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150442>
- WEB: <https://github.com/tediousjs/tedious/pull/1852>
- WEB: <https://github.com/tediousjs/tedious/commit/4bbdac8934156cc974d7685609b499ef0e5676a5>
- PACKAGE: <https://github.com/tediousjs/tedious>
- WEB: <https://github.com/tediousjs/tedious/blob/v20.4.0/src/outgoing-message-stream.ts#L29-L43>
- WEB: <https://github.com/tediousjs/tedious/releases/tag/v20.4.1>
- WEB: <https://www.vulncheck.com/advisories/tedious-from-0.0.5-before-20.4.1-infinite-loop-via-envchange-packet-size>
