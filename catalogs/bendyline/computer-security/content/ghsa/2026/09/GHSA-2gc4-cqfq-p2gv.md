---
id: "ghsa-2gc4-cqfq-p2gv"
title: "GHSA-2gc4-cqfq-p2gv: Socket.IO: Engine.IO Protocol Revision Mismatch DoS"
aliases:
  - "GHSA-2gc4-cqfq-p2gv"
  - "CVE-2026-102599"
order: 79739070
ghsa:
  id: "GHSA-2gc4-cqfq-p2gv"
  severity: "HIGH"
  published: "2026-09-29T23:44:33Z"
  modified: "2026-09-29T23:44:33Z"
  ecosystems:
    - "npm"
  packages:
    - "engine.io"
  cwes:
    - "CWE-248"
---

# GHSA-2gc4-cqfq-p2gv: Socket.IO: Engine.IO Protocol Revision Mismatch DoS

| Field | Value |
| --- | --- |
| Advisory | GHSA-2gc4-cqfq-p2gv |
| Aliases | CVE-2026-102599 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-09-29T23:44:33Z |
| Modified | 2026-09-29T23:44:33Z |
| Reviewed by GitHub | 2026-09-29T23:44:33Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | engine.io | introduced 6.6.0, fixed 6.6.10 |  |

## Details

##### Impact

A denial-of-service vulnerability exists in Engine.IO / Socket.IO servers that allow transport upgrades.

The Engine.IO protocol revision is negotiated during the initial handshake and stored on the session, but a newly-created transport, including a WebSocket upgrade transport, could independently derive a different protocol revision from the upgrade request query parameters. The server did not verify that the protocol revision of an upgrade request matched the protocol revision of the existing session.

A malicious client could exploit this mismatch by establishing a valid Engine.IO session and then sending an upgrade request with a different, or omitted, `EIO` query parameter. This could cause the server to attach a transport using a parser and heartbeat behavior inconsistent with the session. Under some conditions, a crafted heartbeat packet could trigger an uncaught exception and terminate the Node.js process.

Servers using the default Engine.IO v4 protocol are impacted. The issue can be triggered even when Engine.IO v3 compatibility is disabled, because an omitted `EIO` parameter is interpreted as protocol v3 on the affected transport path.

The impact is **denial of service** through process crash.

Affected versions:

- `engine.io >= 6.6.0, < 6.6.10`

#### Patches

The issue was fixed in:

- **engine.io 6.6.10**

Users should upgrade to `engine.io@6.6.10` or later.

If using Socket.IO packages that depend on Engine.IO, users should update to a Socket.IO release that includes the patched Engine.IO version.

##### Workarounds

If upgrading is not immediately possible, users can reduce exposure by disabling transport upgrades:

```javascript
const io = new Server(httpServer, {
  allowUpgrades: false
});
```

or by allowing only a single transport, for example WebSocket only:

```javascript
const io = new Server(httpServer, {
  transports: ["websocket"]
});
```

These mitigations avoid the vulnerable upgrade path, but they may affect client compatibility and connection behavior.

As an additional temporary mitigation, deployments may reject Engine.IO requests for an existing `sid` when the `EIO` query parameter is missing or does not match the protocol revision used during the initial handshake. This is best done at the application proxy or middleware layer only if the deployment can reliably track the session’s negotiated protocol.

Upgrading remains the recommended fix.

## References

- WEB: <https://github.com/socketio/socket.io/security/advisories/GHSA-2gc4-cqfq-p2gv>
- WEB: <https://github.com/socketio/socket.io/commit/86db1fc3db2cd315a065d64c4e48918ccf9b4729>
- PACKAGE: <https://github.com/socketio/socket.io>
- WEB: <https://github.com/socketio/socket.io/releases/tag/engine.io@6.6.10>
