---
id: "ghsa-f3h5-h6ch-chp2"
title: "GHSA-f3h5-h6ch-chp2: KeyGuard Express has cross-tenant authorization bypass in org-scoped admin tokens"
aliases:
  - "GHSA-f3h5-h6ch-chp2"
  - "CVE-2026-81874"
order: 79738777
ghsa:
  id: "GHSA-f3h5-h6ch-chp2"
  severity: "HIGH"
  published: "2026-12-22T19:37:00Z"
  modified: "2026-12-22T19:37:01Z"
  ecosystems:
    - "npm"
  packages:
    - "keyguard-express"
  cwes:
    - "CWE-863"
---

# GHSA-f3h5-h6ch-chp2: KeyGuard Express has cross-tenant authorization bypass in org-scoped admin tokens

| Field | Value |
| --- | --- |
| Advisory | GHSA-f3h5-h6ch-chp2 |
| Aliases | CVE-2026-81874 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-22T19:37:00Z |
| Modified | 2026-12-22T19:37:01Z |
| Reviewed by GitHub | 2026-12-22T19:37:00Z |
| Published by NVD | 2026-12-11T18:24:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | keyguard-express | introduced 0, fixed 0.4.0 |  |

## Details

keyguard-express supports two admin token roles: owner (full access) and org_admin (intended to be scoped to a single organization). The middleware requireOrgAccess only verified that a calling token had an organization assigned to it — it did not verify that the organization matched the specific resource being acted on. As a result, the following endpoints performed no ownership check against the target resource:

POST /keys/\:keyId/rotate
DELETE /keys/\:keyId
GET /orgs/\:orgId/route-limits
PUT /orgs/\:orgId/route-limits

Any valid org_admin token could revoke, rotate, or view/modify keys and rate limits for any other organization.

## References

- WEB: <https://github.com/tyrmoga/keyguard_express/security/advisories/GHSA-f3h5-h6ch-chp2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81874>
- WEB: <https://github.com/tyrmoga/keyguard_express/pull/6>
- WEB: <https://github.com/tyrmoga/keyguard_express/commit/52c3835c42c4e3885dfbab19d8e9af1965c6e10b>
- PACKAGE: <https://github.com/tyrmoga/keyguard_express>
- WEB: <https://github.com/tyrmoga/keyguard_express/releases/tag/0.4.0>
