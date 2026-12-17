---
id: "ghsa-hhpj-h56m-9f2p"
title: "GHSA-hhpj-h56m-9f2p: Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching"
aliases:
  - "GHSA-hhpj-h56m-9f2p"
  - "CVE-2026-135389"
order: 79738796
ghsa:
  id: "GHSA-hhpj-h56m-9f2p"
  severity: "CRITICAL"
  published: "2026-12-03T01:50:44Z"
  modified: "2026-12-03T01:50:44Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/pion/dtls/v2"
    - "github.com/pion/dtls/v3"
    - "github.com/pion/dtls/v4"
  cwes:
    - "CWE-287"
---

# GHSA-hhpj-h56m-9f2p: Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching

| Field | Value |
| --- | --- |
| Advisory | GHSA-hhpj-h56m-9f2p |
| Aliases | CVE-2026-135389 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-12-03T01:50:44Z |
| Modified | 2026-12-03T01:50:44Z |
| Reviewed by GitHub | 2026-12-03T01:50:44Z |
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

Pion DTLS saves resumable sessions before the original handshake has completed client authentication. An unauthenticated attacker can create an unfinished session and then resume it to bypass required client-certificate authentication. This doesn't affect webrtc users.

Discovered by Anthropic's OSS Scanner `ANT-2026-8ECSI13S`

##### Details

Affected servers must enable a SessionStore, negotiate a certificate-based cipher suite, and require client certificates through RequireAnyClientCert or RequireAndVerifyClientCert. The same mechanism can bypass a rejecting VerifyConnection callback.

The server stores the session ID and master secret after processing ClientKeyExchange, before receiving and validating the client's Finished message and enforcing the final authentication checks.

##### Impact

An attacker can omit the client Certificate message, send ClientKeyExchange, and leave the handshake unfinished. Because the attacker participated in the key exchange, it knows the resulting master secret. It can then open another connection and resume the cached session. The abbreviated handshake validates possession of that secret without enforcing the original client-authentication requirements.

fixed by https://github.com/pion/dtls/commit/ce84b979bcb5449727b3ea5c57add4e1edb33284

## References

- WEB: <https://github.com/pion/dtls/security/advisories/GHSA-hhpj-h56m-9f2p>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135389>
- WEB: <https://github.com/pion/dtls/pull/1234>
- WEB: <https://github.com/pion/dtls/commit/410ac0ef28df49757d3a695c10dda75137e1dbf2>
- WEB: <https://github.com/pion/dtls/commit/ce84b979bcb5449727b3ea5c57add4e1edb33284>
- PACKAGE: <https://github.com/pion/dtls>
- WEB: <https://github.com/pion/dtls/releases/tag/v3.1.14>
- WEB: <https://github.com/pion/dtls/releases/tag/v4.0.0-rc.6>
