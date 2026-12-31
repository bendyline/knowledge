---
id: "ghsa-7v6x-962f-pq9p"
title: "GHSA-7v6x-962f-pq9p: Forge: TLS certificate verification bypass when replies are processed synchronously"
aliases:
  - "GHSA-7v6x-962f-pq9p"
  - "CVE-2026-161286"
order: 79738769
ghsa:
  id: "GHSA-7v6x-962f-pq9p"
  severity: "HIGH"
  published: "2026-12-30T00:45:55Z"
  modified: "2026-12-30T00:45:56Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-295"
    - "CWE-696"
---

# GHSA-7v6x-962f-pq9p: Forge: TLS certificate verification bypass when replies are processed synchronously

| Field | Value |
| --- | --- |
| Advisory | GHSA-7v6x-962f-pq9p |
| Aliases | CVE-2026-161286 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html), [CWE-696](https://cwe.mitre.org/data/definitions/696.html) |
| Published | 2026-12-30T00:45:55Z |
| Modified | 2026-12-30T00:45:56Z |
| Reviewed by GitHub | 2026-12-30T00:45:55Z |
| Published by NVD | 2026-12-28T22:19:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.4.6 | \<= 1.4.5 |

## Details

##### Summary
When a `forge.tls` connection refused the certificate of its peer, it sent the fatal alert before it was marked as failed. If the application passes the peer's reply to `process()` before its `tlsDataReady` handler returns, a server with an untrusted certificate can ignore the alert, complete the handshake, and exchange application data. Fixed in node-forge 1.4.6.

##### Details
On a fatal error, the connection called the `tlsDataReady` handler with the alert, and only then set its `fail` flag, called the `error` handler and closed. If the `tlsDataReady` handler called `process()` with more data from the peer, that data was handled as if no error had occurred.

If the connection uses a session cache, and is closed by the application while this happens (for example in the `dataReady` handler), the session with the refused server is cached. A later connection that uses the same cache can resume the session. No certificate is verified for a resumed session, so this also affects connections that process replies asynchronously.

With the fix, the connection is marked as failed before the alert is sent. If sending the alert throws, the `error` handler is still called and the connection is closed.

The same order was used when a server refuses a client certificate.

##### Patches
Fixed in node-forge 1.4.6.

##### Workarounds
Don't call `process()` from within the `tlsDataReady` handler. Pass on received data later instead, for example with `setImmediate()`. Connections that get their data from `net.Socket` events, as in the README example, already do this.

##### Proof of concept
The submitted PoC is in tests/pocs/ghsa-7v6x-962f-pq9p.js. Regression tests are in tests/unit/tls.js ("fatal alerts").

##### Impact
Applications are affected if they use `forge.tls` over a transport where the reply of the peer is available before the `tlsDataReady` handler returns, such as a blocking or in-process transport. An attacker in a position to intercept the connection can impersonate the server, and read and change the application data.

##### Credit
Reported by Stephan Lipp (@sphl, Ada Logics), found with Anthropic's Claude as vulnerability ANT-2026-TQT4E8CF.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-7v6x-962f-pq9p>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161286>
- WEB: <https://github.com/digitalbazaar/forge/commit/3a36b724ca264804f193902b782590cae1015fea>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.6>
