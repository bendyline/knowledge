---
id: "ghsa-8h6x-h86x-75wh"
title: "GHSA-8h6x-h86x-75wh: SIPGO: DoS via unvalidated WebSocket frame length"
aliases:
  - "GHSA-8h6x-h86x-75wh"
  - "CVE-2026-77322"
order: 79739077
ghsa:
  id: "GHSA-8h6x-h86x-75wh"
  severity: "HIGH"
  published: "2026-09-22T20:34:30Z"
  modified: "2026-09-22T20:34:30Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/emiago/sipgo"
  cwes:
    - "CWE-789"
---

# GHSA-8h6x-h86x-75wh: SIPGO: DoS via unvalidated WebSocket frame length

| Field | Value |
| --- | --- |
| Advisory | GHSA-8h6x-h86x-75wh |
| Aliases | CVE-2026-77322 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-09-22T20:34:30Z |
| Modified | 2026-09-22T20:34:30Z |
| Reviewed by GitHub | 2026-09-22T20:34:30Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/emiago/sipgo | introduced 0, fixed 1.4.3 | \<= 1.4.2 |

## Details

##### Summary

The WebSocket transport allocates a buffer from the frame payload length before validating its size, which can lead to an unauthenticated DoS.

##### Details

`WSConnection.Read` allocates a buffer from the declared WebSocket frame length before reading the payload (https://github.com/emiago/sipgo/blob/v1.4.0/sip/transport_ws.go#L400):

```go
data := make([]byte, header.Length)   // header.Length is client-controlled, up to 2^63-1 (int64)
```

- `NextFrame()` reads only the frame header and never checks the length: `wsutil.NewReader` is created with no [`MaxFrameSize`](https://pkg.go.dev/github.com/gobwas/ws@v1.3.2/wsutil#Reader.MaxFrameSize) (`0` = unlimited). `ParseMaxMessageLength` applies only downstream, not here.
- A value above the max slice size (e.g. `2^63-1`) panics `make`. sipgo does not recover from this panic, so it crashes the whole server process.

##### PoC

Tested on emiago/sipgo v1.4.0 (latest).

After a normal WebSocket handshake, send one masked text frame consisting of the header only (no payload), declaring a huge length. The allocation runs as soon as the header is read.

```
0x81                                            FIN + text opcode
0xFF                                            MASK bit + length marker 127 (8-byte length follows)
0x7F FF FF FF FF FF FF FF                        declared length = 2^63-1  ->  make panics (crash)
<4-byte masking key>
(no payload)
```

This crashes the server process:

```
panic: runtime error: makeslice: len out of range

goroutine 23 [running]:
github.com/emiago/sipgo/sip.(*WSConnection).Read(...)
        /path/to/pkg/mod/github.com/emiago/sipgo@v1.4.0/sip/transport_ws.go:400 +0x2df
github.com/emiago/sipgo/sip.(*TransportWS).readConnection(...)
        /path/to/pkg/mod/github.com/emiago/sipgo@v1.4.0/sip/transport_ws.go:194 +0x266
created by github.com/emiago/sipgo/sip.(*TransportWS).initConnection in goroutine 21
        /path/to/pkg/mod/github.com/emiago/sipgo@v1.4.0/sip/transport_ws.go:167 +0x268
```

##### Suggested Fix

Set [`MaxFrameSize`](https://pkg.go.dev/github.com/gobwas/ws@v1.3.2/wsutil#Reader.MaxFrameSize) on the `wsutil.NewReader`.

##### Impact

Unauthenticated DoS. Any service using `sipgo` with a WS/WSS transport can be crashed by a single frame (panic), or forced to run out of memory.

## References

- WEB: <https://github.com/emiago/sipgo/security/advisories/GHSA-8h6x-h86x-75wh>
- WEB: <https://github.com/emiago/sipgo/commit/769e4bc958376e2363566c8f7042202b410becdc>
- PACKAGE: <https://github.com/emiago/sipgo>
- WEB: <https://github.com/emiago/sipgo/releases/tag/v1.4.3>
