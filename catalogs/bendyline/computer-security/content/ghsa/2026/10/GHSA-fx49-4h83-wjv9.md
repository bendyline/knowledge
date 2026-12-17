---
id: "ghsa-fx49-4h83-wjv9"
title: "GHSA-fx49-4h83-wjv9: Payload didn't enforce field-level password update restrictions"
aliases:
  - "GHSA-fx49-4h83-wjv9"
  - "CVE-2026-105855"
order: 79738993
ghsa:
  id: "GHSA-fx49-4h83-wjv9"
  severity: "HIGH"
  published: "2026-10-06T16:21:52Z"
  modified: "2026-10-06T16:21:52Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-284"
---

# GHSA-fx49-4h83-wjv9: Payload didn't enforce field-level password update restrictions

| Field | Value |
| --- | --- |
| Advisory | GHSA-fx49-4h83-wjv9 |
| Aliases | CVE-2026-105855 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-284](https://cwe.mitre.org/data/definitions/284.html) |
| Published | 2026-10-06T16:21:52Z |
| Modified | 2026-10-06T16:21:52Z |
| Reviewed by GitHub | 2026-10-06T16:21:52Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

When an auth collection defined a field-level access.update restriction on the password field, the restriction was not enforced on the server correctly.

#### Patches

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-fx49-4h83-wjv9>
- WEB: <https://github.com/payloadcms/payload/commit/9de9e7911e29d60870a1d5480412524c63d6411e>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
