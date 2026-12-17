---
id: "ghsa-jm57-r6vj-mwg9"
title: "GHSA-jm57-r6vj-mwg9: Pion DTLS: Unbounded handshake cache allows remote memory exhaustion"
aliases:
  - "GHSA-jm57-r6vj-mwg9"
  - "CVE-2026-135392"
order: 79738797
ghsa:
  id: "GHSA-jm57-r6vj-mwg9"
  severity: "HIGH"
  published: "2026-12-02T21:41:08Z"
  modified: "2026-12-02T21:41:08Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/pion/dtls/v3"
    - "github.com/pion/dtls/v2"
  cwes:
    - "CWE-770"
---

# GHSA-jm57-r6vj-mwg9: Pion DTLS: Unbounded handshake cache allows remote memory exhaustion

| Field | Value |
| --- | --- |
| Advisory | GHSA-jm57-r6vj-mwg9 |
| Aliases | CVE-2026-135392 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-02T21:41:08Z |
| Modified | 2026-12-02T21:41:08Z |
| Reviewed by GitHub | 2026-12-02T21:41:08Z |
| Published by NVD | 2026-11-24T17:18:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/pion/dtls/v3 | introduced 3.0.0, fixed 3.1.13 |  |
| Go | github.com/pion/dtls/v2 | introduced 2.1.4, last_affected 2.2.12 |  |

## Details

##### Summary

Pion DTLS retained handshake messages in an append-only cache without a limit on entry count or total memory consumption. The cache continued accepting entries after handshake completion.

Discovered by Anthropic's OSS Scanner, tracking ID `AMMUN4CQ`.

##### Details

The handshake cache copied and retained each submitted message without deduplicating entries or enforcing a memory budget. Cached messages remained allocated for the lifetime of the connection.

Memory growth could occur through incoming handshake messages and repeated caching of outgoing handshake retransmissions. Completing the handshake did not stop further cache insertions.
The fragment reassembly buffer's size limit did not prevent this vulnerability: completed messages were moved into a separate cache whose aggregate size was unrestricted.

##### Impact

An attacker able to deliver suitable DTLS traffic to an affected connection could exhaust application memory and cause a denial of service. 

Fixed by https://github.com/pion/dtls/commit/f444d0825ab34fed4b210607fa802dcf1edaf51f

## References

- WEB: <https://github.com/pion/dtls/security/advisories/GHSA-jm57-r6vj-mwg9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135392>
- WEB: <https://github.com/pion/dtls/pull/1229>
- WEB: <https://github.com/pion/dtls/commit/f444d0825ab34fed4b210607fa802dcf1edaf51f>
- PACKAGE: <https://github.com/pion/dtls>
- WEB: <https://github.com/pion/dtls/releases/tag/v3.1.13>
