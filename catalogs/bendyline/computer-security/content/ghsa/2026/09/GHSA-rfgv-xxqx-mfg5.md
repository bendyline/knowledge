---
id: "ghsa-rfgv-xxqx-mfg5"
title: "GHSA-rfgv-xxqx-mfg5: undici vulnerable to Denial of Service via unrequested WebSocket subprotocol"
aliases:
  - "GHSA-rfgv-xxqx-mfg5"
  - "CVE-2026-19534"
order: 79739070
ghsa:
  id: "GHSA-rfgv-xxqx-mfg5"
  severity: "HIGH"
  published: "2026-09-29T18:21:33Z"
  modified: "2026-09-29T18:21:33Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-248"
    - "CWE-252"
---

# GHSA-rfgv-xxqx-mfg5: undici vulnerable to Denial of Service via unrequested WebSocket subprotocol

| Field | Value |
| --- | --- |
| Advisory | GHSA-rfgv-xxqx-mfg5 |
| Aliases | CVE-2026-19534 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-252](https://cwe.mitre.org/data/definitions/252.html) |
| Published | 2026-09-29T18:21:33Z |
| Modified | 2026-09-29T18:21:33Z |
| Reviewed by GitHub | 2026-09-29T18:21:33Z |
| Published by NVD | 2026-09-04T18:17:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 6.7.0, fixed 6.28.1 |  |
| npm | undici | introduced 7.0.0, fixed 7.29.1 |  |
| npm | undici | introduced 8.0.0, fixed 8.10.2 |  |

## Details

##### Impact

The undici WebSocket client throws an uncaught `TypeError` during the opening handshake when a server's `101` response includes a `Sec-WebSocket-Protocol` header that the client never requested. The throw occurs in a `queueMicrotask` callback with no surrounding `try`/`catch`, so it propagates as an uncaught exception and terminates the Node.js process. This is a remote, unauthenticated denial of service against any application that opens a WebSocket to an attacker controlled or compromised server, or over a plaintext `ws://` connection subject to a machine-in-the-middle. It affects the default `new WebSocket(url)` usage, where no subprotocol is requested. Per RFC 6455 section 4.1, an unrequested subprotocol must fail the connection, not crash it.

All releases starting at undici 6.7.0 are affected.

##### Patches

Upgrade to undici 6.28.1, 7.29.1, or 8.10.2.

##### Workarounds

No workaround is available. The fix must be applied through an upgrade.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-rfgv-xxqx-mfg5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-19534>
- WEB: <https://github.com/nodejs/undici/commit/2af0faf88b906d3127a360c3ac75164c0f95e5a5>
- WEB: <https://github.com/nodejs/undici/commit/6615e0175e9b635bcd2e3e87a47daa82f6f5b728>
- WEB: <https://github.com/nodejs/undici/commit/66e12816064cf3068f63bd134748b7fc4e779bad>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v6.28.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v7.29.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.10.2>
