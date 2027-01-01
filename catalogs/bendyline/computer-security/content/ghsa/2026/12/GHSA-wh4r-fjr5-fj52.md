---
id: "ghsa-wh4r-fjr5-fj52"
title: "GHSA-wh4r-fjr5-fj52: Forge: TLS server certificate verification bypass via sessions of other hosts"
aliases:
  - "GHSA-wh4r-fjr5-fj52"
  - "CVE-2026-161284"
order: 79738769
ghsa:
  id: "GHSA-wh4r-fjr5-fj52"
  severity: "HIGH"
  published: "2026-12-30T00:46:16Z"
  modified: "2026-12-30T00:46:17Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-295"
---

# GHSA-wh4r-fjr5-fj52: Forge: TLS server certificate verification bypass via sessions of other hosts

| Field | Value |
| --- | --- |
| Advisory | GHSA-wh4r-fjr5-fj52 |
| Aliases | CVE-2026-161284 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-30T00:46:16Z |
| Modified | 2026-12-30T00:46:17Z |
| Reviewed by GitHub | 2026-12-30T00:46:16Z |
| Published by NVD | 2026-12-28T22:19:32Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.4.6 | \<= 1.4.5 |

## Details

##### Summary
A `forge.tls` client with a session cache offered a session of any host to a server. No certificate is verified when a session is resumed, so a host that the client had connected to before could impersonate another one. Fixed in node-forge 1.4.6.

##### Details
If `handshake()` was called without a session ID, the client used the first session in its cache, whichever host it was established with. The cache didn't store the host. A server that knows the session can resume it. The `verify` callback is then not called, and `peerCertificate` is null.

With the fix, a client only resumes a session that was established with the same `virtualHost`, also if a session ID is passed to `handshake()`. Without a `virtualHost`, a session is only resumed if its ID is passed to `handshake()`. Otherwise, a full handshake is done.

##### Patches
Fixed in node-forge 1.4.6.

##### Workarounds
Use a separate session cache for each host, or don't set `sessionCache`.

##### Proof of concept
The PoC in tests/pocs/ghsa-w9q8-q27m-pgqx.js covers this issue too. Regression tests are in tests/unit/tls.js ("session resumption checks").

##### Impact
Only clients that use one session cache object from `forge.tls.createSessionCache()` for connections to different hosts are affected. With a plain object, as in the README examples, sessions are not resumed. The attacker must control a host that the client connects to, with a certificate that it accepts, and be able to intercept a later connection to another host. They could then read and change the application data of that connection.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-wh4r-fjr5-fj52>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161284>
- WEB: <https://github.com/digitalbazaar/forge/commit/38865b1f3a09ecf4aa0af377e6b49a30da3fb658>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.6>
