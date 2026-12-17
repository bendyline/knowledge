---
id: "ghsa-rh46-vc3j-w2w3"
title: "GHSA-rh46-vc3j-w2w3: OpenBao - Internal Operation Dispatching Leads to Token Creation"
aliases:
  - "GHSA-rh46-vc3j-w2w3"
  - "CVE-2026-104088"
order: 79738792
ghsa:
  id: "GHSA-rh46-vc3j-w2w3"
  severity: "CRITICAL"
  published: "2026-12-07T20:15:04Z"
  modified: "2026-12-07T20:15:05Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/openbao/openbao"
    - "github.com/openbao/openbao/v2"
  cwes:
    - "CWE-863"
---

# GHSA-rh46-vc3j-w2w3: OpenBao - Internal Operation Dispatching Leads to Token Creation

| Field | Value |
| --- | --- |
| Advisory | GHSA-rh46-vc3j-w2w3 |
| Aliases | CVE-2026-104088 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-07T20:15:04Z |
| Modified | 2026-12-07T20:15:05Z |
| Reviewed by GitHub | 2026-12-07T20:15:04Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/openbao/openbao | introduced 0, last_affected 1.1.5 |  |
| Go | github.com/openbao/openbao/v2 | introduced 0, fixed 2.6.2 |  |

## Details

##### Impact

OpenBao's request handling mechanism did not validate operation type when non-HTTP API requests were created, such as with inline authentication and workflows. Certain internal operation types would result in token issues when handled as a login request. While these operations would by default not specify policies, identity entity resolution would still occur, potentially leading to attached policies on this token. All existing community-maintained plugins did not perform policy resolution on any internal operations and thus token scope would be limited.

##### Patches

This has been patched in v2.6.2.

##### Credits

Gia Bui (@yabeow) from Calif.io reported the inline auth problem and expanded impact was disclosed by @cipherboy.

## References

- WEB: <https://github.com/openbao/openbao/security/advisories/GHSA-rh46-vc3j-w2w3>
- WEB: <https://github.com/openbao/openbao/pull/3831>
- WEB: <https://github.com/openbao/openbao/pull/3832>
- WEB: <https://github.com/openbao/openbao/commit/1dd5a82ae1964bb95efc7e22d532d8516d639187>
- WEB: <https://github.com/openbao/openbao/commit/5b2d1a7575183d35a5e2566ad2edd9fec799e5b5>
- PACKAGE: <https://github.com/openbao/openbao>
- WEB: <https://github.com/openbao/openbao/releases/tag/v2.6.2>
