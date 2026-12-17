---
id: "ghsa-7c6x-34q5-4g2j"
title: "GHSA-7c6x-34q5-4g2j: websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed"
aliases:
  - "GHSA-7c6x-34q5-4g2j"
  - "CVE-2026-140015"
order: 79738798
ghsa:
  id: "GHSA-7c6x-34q5-4g2j"
  severity: "HIGH"
  published: "2026-12-01T19:12:57Z"
  modified: "2026-12-01T19:12:57Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "websocket-driver"
  cwes:
    - "CWE-770"
---

# GHSA-7c6x-34q5-4g2j: websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed

| Field | Value |
| --- | --- |
| Advisory | GHSA-7c6x-34q5-4g2j |
| Aliases | CVE-2026-140015 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-01T19:12:57Z |
| Modified | 2026-12-01T19:12:57Z |
| Reviewed by GitHub | 2026-12-01T19:12:57Z |
| Published by NVD | 2026-11-30T22:17:31Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | websocket-driver | introduced 0, fixed 0.9.1 |  |

## Details

##### Summary

A WebSocket server implemented using `websocket-driver` can be made to buffer data in memory indefinitely by a client that connects, sends a single close frame, and then leaves its side of the connection open while it continues to send more data over the connection.

##### Details

When used as documented, a server handles WebSocket connections by piping all bytes received over a TCP socket into the `driver` object provided by this library. On receipt of a WebSocket close frame, the driver emits a `close` event, which the caller should handle by closing the TCP socket. However, since TCP allows sockets to remain half-open, the client can keep its side of the socket open and keep sending data. Due to the state the driver enters after the `close` event, this data will be buffered in memory but never consumed by the parser. An attacker can exploit this by sending an indefinite stream of bytes over the socket until it causes the server to run out of memory.

This has been mitigated by destroying the buffer when the socket undergoes any failure event, including an explicit close. The buffer is dereferenced and no further data will be added to it, and it should eventually be garbage collected along with the rest of the connection objects.

##### Impact

A server using `websocket-driver` can be made to run out of memory and crash by an unauthenticated remote attacker by sending sufficient data over a single socket.

## References

- WEB: <https://github.com/faye/websocket-driver-ruby/security/advisories/GHSA-7c6x-34q5-4g2j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140015>
- WEB: <https://github.com/faye/websocket-driver-ruby/commit/a8085fea980c971cad4dea817183c42efd2290c2>
- PACKAGE: <https://github.com/faye/websocket-driver-ruby>
- WEB: <https://github.com/faye/websocket-driver-ruby/releases/tag/0.9.1>
