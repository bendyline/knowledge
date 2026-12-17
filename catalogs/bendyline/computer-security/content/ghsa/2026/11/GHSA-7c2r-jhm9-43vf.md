---
id: "ghsa-7c2r-jhm9-43vf"
title: "GHSA-7c2r-jhm9-43vf: Pion DTLS: DTLS handshake signature scheme confusion allows peer impersonation"
aliases:
  - "GHSA-7c2r-jhm9-43vf"
  - "CVE-2026-135388"
order: 79738869
ghsa:
  id: "GHSA-7c2r-jhm9-43vf"
  severity: "CRITICAL"
  published: "2026-11-30T21:51:12Z"
  modified: "2026-11-30T21:51:12Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/pion/dtls/v3"
    - "github.com/pion/dtls/v2"
  cwes:
    - "CWE-347"
---

# GHSA-7c2r-jhm9-43vf: Pion DTLS: DTLS handshake signature scheme confusion allows peer impersonation

| Field | Value |
| --- | --- |
| Advisory | GHSA-7c2r-jhm9-43vf |
| Aliases | CVE-2026-135388 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-30T21:51:12Z |
| Modified | 2026-11-30T21:51:12Z |
| Reviewed by GitHub | 2026-11-30T21:51:12Z |
| Published by NVD | 2026-11-24T17:18:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/pion/dtls/v3 | introduced 3.0.0, fixed 3.1.13 |  |
| Go | github.com/pion/dtls/v2 | introduced 2.0.0, last_affected 2.2.12 |  |

## Details

##### Summary

Pion DTLS did not consistently validate that a handshake signature scheme matched the certificate's public key type and required hash algorithm. An attacker could exploit this mismatch to bypass proof of possession of a certificate's private key and impersonate that certificate's owner.

Discovered by Anthropic's OSS Scanner, tracking ID `0Q4PYECH`.

##### Details

The vulnerable implementation selected the signature verification primitive from the certificate's public key type, while deriving the digest from the peer-controlled handshake signature scheme.

A signature constructed solely from an ECDSA P-256 certificate's public key was accepted by both vulnerable verification functions:
- verifyKeySignature, used for ServerKeyExchange.
- verifyCertificateVerify, used for CertificateVerify.

The same forged signature was accepted for two different handshake messages, confirming that verification was independent of the transcript.

##### Impact

An attacker who can redirect the victim's DTLS handshake, and also have access to the peer's public certificate, may impersonate that peer without its private key. For WebRTC, checking the SDP certificate fingerprint does not prevent this attack because the attacker presents the genuine peer certificate.


Fixed by https://github.com/pion/dtls/commit/cb560535461a483f2930a91a474e72fa6b615b87

## References

- WEB: <https://github.com/pion/dtls/security/advisories/GHSA-7c2r-jhm9-43vf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135388>
- WEB: <https://github.com/pion/dtls/pull/1229>
- WEB: <https://github.com/pion/dtls/commit/87aff19290780eb4b2db31d1402faf8f425a8ff1>
- WEB: <https://github.com/pion/dtls/commit/cb560535461a483f2930a91a474e72fa6b615b87>
- PACKAGE: <https://github.com/pion/dtls>
- WEB: <https://github.com/pion/dtls/releases/tag/v3.1.13>
- WEB: <https://github.com/pion/dtls/releases/tag/v4.0.0-rc.6>
