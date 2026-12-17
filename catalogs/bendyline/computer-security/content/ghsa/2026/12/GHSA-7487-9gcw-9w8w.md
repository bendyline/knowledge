---
id: "ghsa-7487-9gcw-9w8w"
title: "GHSA-7487-9gcw-9w8w: websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames"
aliases:
  - "GHSA-7487-9gcw-9w8w"
  - "CVE-2026-140001"
order: 79738798
ghsa:
  id: "GHSA-7487-9gcw-9w8w"
  severity: "HIGH"
  published: "2026-12-01T19:12:33Z"
  modified: "2026-12-01T19:12:33Z"
  ecosystems:
    - "npm"
  packages:
    - "websocket-driver"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-7487-9gcw-9w8w: websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames

| Field | Value |
| --- | --- |
| Advisory | GHSA-7487-9gcw-9w8w |
| Aliases | CVE-2026-140001 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-01T19:12:33Z |
| Modified | 2026-12-01T19:12:33Z |
| Reviewed by GitHub | 2026-12-01T19:12:33Z |
| Published by NVD | 2026-11-30T22:17:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | websocket-driver | introduced 0, fixed 0.8.1 |  |

## Details

##### Summary

A server accepting WebSocket connections using `websocket-driver` can be made to run out of memory by a client sending an indefinite stream of zero-length fragmented message frames.

##### Details

The WebSocket protocol allows messages to be delivered as a series of "fragment" frames. `websocket-driver` buffers all the individual fragments it receives and then concatenates them all when the final fragment is received. By sending a stream of zero-length fragment frames, a client can make the driver store a growing array of zero-length `Buffer` objects in memory, eventually causing it to run out of heap space.

This has been mitigated by discarding zero-length fragments when buffering, and by concatenating all received buffers when the number received reaches a certain amount, specifically 1,000,000. websocket-driver does not concatenate buffers on every received frame as this would result in O(n²) time to process a series of frame fragments, as all the data received so far would need to be copied for each new fragment. websocket-driver now compacts the buffer _only if it hits a certain size_ to avoid the buffer array becoming too large.

##### Impact

A WebSocket server can be made to run out of memory and crash by an unauthenticated remote attacker opening a single connection and sending an indefinite stream of message fragments over it.

## References

- WEB: <https://github.com/faye/websocket-driver-node/security/advisories/GHSA-7487-9gcw-9w8w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140001>
- WEB: <https://github.com/faye/websocket-driver-node/commit/b1dc2c7d70965bff9349351b856168eeec63b280>
- PACKAGE: <https://github.com/faye/websocket-driver-node>
