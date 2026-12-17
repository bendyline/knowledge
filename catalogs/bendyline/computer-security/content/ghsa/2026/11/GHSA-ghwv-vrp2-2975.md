---
id: "ghsa-ghwv-vrp2-2975"
title: "GHSA-ghwv-vrp2-2975: Cocos AI Intra-handshake attested TLS implementation is vulnerable to TOCTOU Attacks"
aliases:
  - "GHSA-ghwv-vrp2-2975"
  - "CVE-2026-119345"
order: 79738889
ghsa:
  id: "GHSA-ghwv-vrp2-2975"
  severity: "HIGH"
  published: "2026-11-10T15:56:54Z"
  modified: "2026-11-10T15:56:54Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/ultravioletrs/cocos"
  cwes:
    - "CWE-367"
---

# GHSA-ghwv-vrp2-2975: Cocos AI Intra-handshake attested TLS implementation is vulnerable to TOCTOU Attacks

| Field | Value |
| --- | --- |
| Advisory | GHSA-ghwv-vrp2-2975 |
| Aliases | CVE-2026-119345 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-367](https://cwe.mitre.org/data/definitions/367.html) |
| Published | 2026-11-10T15:56:54Z |
| Modified | 2026-11-10T15:56:54Z |
| Reviewed by GitHub | 2026-11-10T15:56:54Z |
| Published by NVD | 2026-11-05T16:17:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/ultravioletrs/cocos | introduced 0, fixed 0.9.0 | \<= 0.8.2 |

## Details

##### Summary
An attacker who can modify the attested workload’s code, memory-backed state, or configuration after the initial attestation — but without necessarily terminating the existing TLS connection — can cause the peer to continue trusting the connection as if the originally attested state were still running.

##### Details
Once attestation is successfully appraised and connection is established, there is a window of vulnerability from the establishment of connection to the termination of connection where an attacker can modify the state of the workload and platform at runtime on the TLS endpoint acting as the Attester. Workload state includes code, data, and configuration. Other examples of state changes at the workload level include cases where a new device (such as a GPU) is connected, or where a connected device is disconnected, since the connection establishment.

In Cocos AI, there is no mechanism for the peer to know that some state has changed in the Attester after the connection establishment. The vulnerability is particularly concerning for long-lived connections.

In short, this vulnerability was possible because Cocos AI performs attestation only once in the lifetime of the connection (at connection establishment time) and the verifying peer continues to believe that the state is the same as in initial Evidence throughout, whereas it could be stale at some point in time.

This vulnerability for Cocos AI was found and demonstrated by Muhammad Usama Sardar via formal analysis. Formal analysis was performed in the state-of-the-art tool, ProVerif.

##### Workarounds
The proposed workaround is to allow re-attestation of the workload after periodic or user-defined intervals using post-handshake attestation.

##### Background and General Technical Details
For background and general (not specific to Cocos AI) technical details on this vulnerability, please see `G-RA2: Freshness of Evidence` in Sec. 5.1.1 of [Identity Crisis in Confidential Computing: Formal Analysis of Attested TLS](https://doi.org/10.1145/3779208.3785387). Also, see the corresponding [formal analysis](https://github.com/CCC-Attestation/formal-spec-id-crisis).

##### Credits
This vulnerability for Cocos AI was found and _responsibly_ disclosed by Muhammad Usama Sardar (TU Dresden, Germany).

## References

- WEB: <https://github.com/ultravioletrs/cocos/security/advisories/GHSA-ghwv-vrp2-2975>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119345>
- WEB: <https://github.com/ultravioletrs/cocos/pull/582>
- WEB: <https://github.com/ultravioletrs/cocos/commit/80bf813c48300f02259b338b91f844c71be582ea>
- WEB: <https://dl.acm.org/doi/10.1145/3779208.3785387>
- WEB: <https://github.com/CCC-Attestation/formal-spec-id-crisis>
- PACKAGE: <https://github.com/ultravioletrs/cocos>
- WEB: <https://github.com/ultravioletrs/cocos/releases/tag/v0.9.0>
