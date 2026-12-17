---
id: "ghsa-34fc-gh42-pj53"
title: "GHSA-34fc-gh42-pj53: OpenBao's Recovery Mode Vulnerable To Token Leakage via Timing Attack"
aliases:
  - "GHSA-34fc-gh42-pj53"
  - "CVE-2026-63132"
order: 79739077
ghsa:
  id: "GHSA-34fc-gh42-pj53"
  severity: "CRITICAL"
  published: "2026-09-22T20:36:51Z"
  modified: "2026-09-22T20:36:51Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/openbao/openbao"
  cwes:
    - "CWE-208"
---

# GHSA-34fc-gh42-pj53: OpenBao's Recovery Mode Vulnerable To Token Leakage via Timing Attack

| Field | Value |
| --- | --- |
| Advisory | GHSA-34fc-gh42-pj53 |
| Aliases | CVE-2026-63132 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-208](https://cwe.mitre.org/data/definitions/208.html) |
| Published | 2026-09-22T20:36:51Z |
| Modified | 2026-09-22T20:36:51Z |
| Reviewed by GitHub | 2026-09-22T20:36:51Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/openbao/openbao | introduced 0, fixed 0.0.0-20260713141742-763625a20721 |  |
| Go | github.com/openbao/openbao | introduced 0.1.0, last_affected 1.1.5 |  |

## Details

##### Impact

When running in the highly privileged recovery mode, OpenBao was vulnerable to a timing attack against the single recovery token. This allowed an attacker to extract the recovery token and use it to perform operations against the OpenBao instance, including reading or modification of data.

##### Patches

This has been patched in OpenBao v2.6.0.

## References

- WEB: <https://github.com/openbao/openbao/security/advisories/GHSA-34fc-gh42-pj53>
- WEB: <https://github.com/openbao/openbao/pull/3388>
- WEB: <https://github.com/openbao/openbao/pull/3472>
- WEB: <https://github.com/openbao/openbao/commit/0f2d90c331f25d1c6cd108638da03f4c7bd949a8>
- WEB: <https://github.com/hashicorp/vault/blob/main/CHANGELOG.md#203>
- PACKAGE: <https://github.com/openbao/openbao>
- WEB: <https://github.com/openbao/openbao/releases/tag/v2.6.0>
