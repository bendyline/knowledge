---
id: "ghsa-xgv3-crq2-6f69"
title: "GHSA-xgv3-crq2-6f69: Payload: Token refresh and password reset responses may expose restricted user fields"
aliases:
  - "GHSA-xgv3-crq2-6f69"
  - "CVE-2026-105853"
order: 79738993
ghsa:
  id: "GHSA-xgv3-crq2-6f69"
  severity: "HIGH"
  published: "2026-10-06T16:17:28Z"
  modified: "2026-10-06T16:17:28Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-200"
---

# GHSA-xgv3-crq2-6f69: Payload: Token refresh and password reset responses may expose restricted user fields

| Field | Value |
| --- | --- |
| Advisory | GHSA-xgv3-crq2-6f69 |
| Aliases | CVE-2026-105853 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-10-06T16:17:28Z |
| Modified | 2026-10-06T16:17:28Z |
| Reviewed by GitHub | 2026-10-06T16:17:28Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 3.0.0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

Token refresh and password reset responses could return fields that the requesting user did not have access to.

You are affected if:

- An authentication collection contains hidden or read-restricted fields.

#### Patches

Authentication responses now apply field access and hidden-field filtering before returning user documents. Full user documents remain available server-side for access control.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

Custom authentication strategies remain responsible for filtering user documents returned through custom responses.

#### Workarounds

There is no complete workaround. Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-xgv3-crq2-6f69>
- WEB: <https://github.com/payloadcms/payload/commit/f5f1283d275c58b30e2faa6be7cdc4d49451ea91>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
