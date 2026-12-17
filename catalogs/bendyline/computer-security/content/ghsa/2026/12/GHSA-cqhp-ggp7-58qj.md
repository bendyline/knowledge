---
id: "ghsa-cqhp-ggp7-58qj"
title: "GHSA-cqhp-ggp7-58qj: Pion DTLS: Client authentication bypass when client and server connections share a session store"
aliases:
  - "GHSA-cqhp-ggp7-58qj"
  - "CVE-2026-135390"
order: 79738796
ghsa:
  id: "GHSA-cqhp-ggp7-58qj"
  severity: "HIGH"
  published: "2026-12-03T01:53:00Z"
  modified: "2026-12-03T01:53:00Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/pion/dtls/v2"
    - "github.com/pion/dtls/v3"
    - "github.com/pion/dtls/v4"
  cwes:
    - "CWE-287"
---

# GHSA-cqhp-ggp7-58qj: Pion DTLS: Client authentication bypass when client and server connections share a session store

| Field | Value |
| --- | --- |
| Advisory | GHSA-cqhp-ggp7-58qj |
| Aliases | CVE-2026-135390 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-12-03T01:53:00Z |
| Modified | 2026-12-03T01:53:00Z |
| Reviewed by GitHub | 2026-12-03T01:53:00Z |
| Published by NVD | 2026-11-24T17:18:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/pion/dtls/v2 | introduced 2.1.0, last_affected 2.2.12 |  |
| Go | github.com/pion/dtls/v3 | introduced 0, fixed 3.1.14 |  |
| Go | github.com/pion/dtls/v4 | introduced 0, fixed 4.0.0-rc.6 |  |

## Details

##### Summary

Pion DTLS does not distinguish sessions created by a client from sessions created by a server. When an application shares a SessionStore between its outbound connections and its listener, a malicious server previously contacted by the application can reuse the outbound session to bypass the listener's authentication requirements. This doesn't affect webrtc users.

Discovered by Anthropic's OSS Scanner `ANT-2026-ALO2G36N`

##### Details

The attacker must have completed an outbound connection initiated by the application, retain that connection's session secret, and be able to reach the application's listener. No credentials accepted by the listener are required.

During DTLS 1.2 resumption, the listener looks up the peer-supplied session ID and accepts the returned session without checking which role created it. Client sessions are stored under a key derived from the remote address and server name. The malicious server can use that key to select the client's cached session and complete the handshake using the master secret it already knows.

##### Impact

The listener then accepts application data without running its normal PSK callback or client-certificate authentication checks. For example, a server trusted only for an outbound connection can gain access to a listener that requires a different PSK or a client certificate.

The fix https://github.com/pion/dtls/commit/2b234cd7174fc758372de0e479fc66515f54f631

## References

- WEB: <https://github.com/pion/dtls/security/advisories/GHSA-cqhp-ggp7-58qj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135390>
- WEB: <https://github.com/pion/dtls/pull/1234>
- WEB: <https://github.com/pion/dtls/commit/2b234cd7174fc758372de0e479fc66515f54f631>
- WEB: <https://github.com/pion/dtls/commit/b8359836b8941ff2a37ad50fb23f801edebeece8>
- PACKAGE: <https://github.com/pion/dtls>
- WEB: <https://github.com/pion/dtls/releases/tag/v3.1.14>
- WEB: <https://github.com/pion/dtls/releases/tag/v4.0.0-rc.6>
